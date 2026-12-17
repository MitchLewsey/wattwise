from unittest.mock import patch, MagicMock
from django.test import TestCase
import requests
from api.lib.carbon_intensity import (
    clean_outer_code,
    fetch_postcode_intensity,
    fetch_postcode_forecast_48h,
    fetch_all_regions,
)


class CarbonIntensityServiceTests(TestCase):
    def test_clean_outer_code_normalizes_whitespace_and_case(self):
        self.assertEqual(clean_outer_code(" se1 "), "SE1")
        self.assertEqual(clean_outer_code("sw1a"), "SW1A")

    @patch("api.lib.carbon_intensity.requests.get")
    def test_fetch_postcode_intensity_success(self, mock_get):
        mock_response = MagicMock()
        mock_response.json.return_value = {"data": [{"shortname": "London"}]}
        mock_response.raise_for_status.return_value = None
        mock_get.return_value = mock_response

        result = fetch_postcode_intensity(" se1 ")

        mock_get.assert_called_once_with(
            "https://api.carbonintensity.org.uk/regional/postcode/SE1",
            timeout=10,
        )
        self.assertEqual(result["data"][0]["shortname"], "London")

    @patch("api.lib.carbon_intensity.requests.get")
    def test_fetch_postcode_forecast_48h_success(self, mock_get):
        mock_response = MagicMock()
        mock_response.json.return_value = {"data": {"data": []}}
        mock_response.raise_for_status.return_value = None
        mock_get.return_value = mock_response

        result = fetch_postcode_forecast_48h("nw1", "2026-12-15T12:00Z")

        mock_get.assert_called_once_with(
            "https://api.carbonintensity.org.uk/regional/intensity/"
            "2026-12-15T12:00Z/fw48h/postcode/NW1",
            timeout=10,
        )
        self.assertIn("data", result)

    @patch("api.lib.carbon_intensity.requests.get")
    def test_fetch_all_regions_success(self, mock_get):
        mock_response = MagicMock()
        mock_response.json.return_value = {"data": [{"regions": []}]}
        mock_response.raise_for_status.return_value = None
        mock_get.return_value = mock_response

        result = fetch_all_regions()

        mock_get.assert_called_once_with(
            "https://api.carbonintensity.org.uk/regional",
            timeout=10,
        )
        self.assertIn("data", result)

    @patch("api.lib.carbon_intensity.requests.get")
    def test_fetch_postcode_intensity_raises_on_http_error(self, mock_get):
        mock_response = MagicMock()
        mock_response.raise_for_status.side_effect = requests.HTTPError("400 Bad Request")
        mock_get.return_value = mock_response

        with self.assertRaises(requests.HTTPError):
            fetch_postcode_intensity("INVALID")
