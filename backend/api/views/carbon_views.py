# View takes an incoming web requests, asks carbon_intensity.py for 
# the data and wraps it into an HTTP JsonResponse to send back
from django.http import JsonResponse
from django.utils import timezone
import requests
from ..lib.carbon_intensity import (
    fetch_postcode_intensity,
    fetch_postcode_forecast_48h,
    fetch_all_regions,
)

# Try and call the fetch_postcode_intensity to return carbon intensity data
def postcode_carbon_view(_request, postcode):
    try:
        data = fetch_postcode_intensity(postcode)
        return JsonResponse(data, safe=False)
    except requests.HTTPError as e:
        return JsonResponse(
            {"error": "Invalid outer postcode or NESO error"},
            status=e.response.status_code,
        )
    except requests.RequestException:
        return JsonResponse({"error": "Unable to reach Carbon Intensity API"}, status=503)

# Try and call the postcode_forecast_view to return forecast data
def postcode_forecast_view(_request, postcode):
    iso_from = _request.GET.get("from") or timezone.now().strftime("%Y-%m-%dT%H:%MZ")
    try:
        data = fetch_postcode_forecast_48h(postcode, iso_from)
        return JsonResponse(data, safe=False)
    except requests.RequestException:
        return JsonResponse({"error": "Unable to fetch 48h forecast"}, status=503)

def all_regions_carbon_view(_request):
    try:
        data = fetch_all_regions()
        return JsonResponse(data, safe=False)
    except requests.RequestException:
        return JsonResponse({"error": "Unable to fetch regional data"}, status=503)