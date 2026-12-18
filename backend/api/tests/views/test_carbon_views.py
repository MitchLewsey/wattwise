from datetime import datetime, timezone as dt_timezone
from unittest.mock import Mock, patch

import requests
from django.test import SimpleTestCase

# Patch the names *inside carbon_views*, because that's where they're looked up
VIEWS = "api.views.carbon_views"


class PostcodeCarbonViewTests(SimpleTestCase):
    @patch(f"{VIEWS}.fetch_postcode_intensity")
    def test_returns_data_for_a_postcode(self, mock_fetch):
        mock_fetch.return_value = {"data": [{"shortname": "London"}]}

        response = self.client.get("/api/carbon/SE1/")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {"data": [{"shortname": "London"}]})
        mock_fetch.assert_called_once_with("SE1")

    @patch(f"{VIEWS}.fetch_postcode_intensity")
    def test_passes_on_the_api_error_status(self, mock_fetch):
        mock_fetch.side_effect = requests.HTTPError(response=Mock(status_code=404))

        response = self.client.get("/api/carbon/BAD/")

        self.assertEqual(response.status_code, 404)
        self.assertEqual(
            response.json(), {"error": "Invalid outer postcode or NESO error"}
        )

    @patch(f"{VIEWS}.fetch_postcode_intensity")
    def test_returns_503_when_api_unreachable(self, mock_fetch):
        mock_fetch.side_effect = requests.ConnectionError()

        response = self.client.get("/api/carbon/SE1/")

        self.assertEqual(response.status_code, 503)
        self.assertEqual(
            response.json(), {"error": "Unable to reach Carbon Intensity API"}
        )


class PostcodeForecastViewTests(SimpleTestCase):
    @patch(f"{VIEWS}.fetch_postcode_forecast_48h")
    def test_uses_the_from_parameter_when_given(self, mock_fetch):
        mock_fetch.return_value = {"data": []}

        response = self.client.get("/api/carbon/NW1/forecast/?from=2026-12-18T09:00Z")

        self.assertEqual(response.status_code, 200)
        mock_fetch.assert_called_once_with("NW1", "2026-12-18T09:00Z")

    @patch(f"{VIEWS}.timezone.now")
    @patch(f"{VIEWS}.fetch_postcode_forecast_48h")
    def test_defaults_from_to_the_current_time(self, mock_fetch, mock_now):
        mock_now.return_value = datetime(2026, 12, 18, 9, 30, tzinfo=dt_timezone.utc)
        mock_fetch.return_value = {"data": []}

        self.client.get("/api/carbon/NW1/forecast/")

        mock_fetch.assert_called_once_with("NW1", "2026-12-18T09:30Z")

    @patch(f"{VIEWS}.fetch_postcode_forecast_48h")
    def test_returns_503_when_forecast_fails(self, mock_fetch):
        mock_fetch.side_effect = requests.Timeout()

        response = self.client.get("/api/carbon/NW1/forecast/")

        self.assertEqual(response.status_code, 503)
        self.assertEqual(response.json(), {"error": "Unable to fetch 48h forecast"})


class AllRegionsCarbonViewTests(SimpleTestCase):
    @patch(f"{VIEWS}.fetch_postcode_intensity")
    @patch(f"{VIEWS}.fetch_all_regions")
    def test_returns_all_regions(self, mock_regions, mock_postcode):
        mock_regions.return_value = {"data": [{"regions": []}]}

        response = self.client.get("/api/carbon/regions/")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {"data": [{"regions": []}]})
        # "regions" must not be mistaken for a postcode by the URL pattern
        mock_postcode.assert_not_called()

    @patch(f"{VIEWS}.fetch_all_regions")
    def test_returns_503_when_regions_fail(self, mock_regions):
        mock_regions.side_effect = requests.ConnectionError()

        response = self.client.get("/api/carbon/regions/")

        self.assertEqual(response.status_code, 503)
        self.assertEqual(response.json(), {"error": "Unable to fetch regional data"})