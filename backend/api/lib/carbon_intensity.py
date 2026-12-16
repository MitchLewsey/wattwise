import requests

NESO_BASE_URL = "https://api.carbonintensity.org.uk"

# Clean up and get the first part of the postcode
def clean_outer_code(outer_code: str) -> str:
    return outer_code.strip().upper().replace(" ", "")

# Get the intensity for said postcode
def fetch_postcode_intensity(outer_code: str) -> dict:
    code = clean_outer_code(outer_code)
    response = requests.get(f"{NESO_BASE_URL}/regional/postcode/{code}", timeout=10)
    response.raise_for_status()
    return response.json()

# Get the 48h forecast for said postcode
def fetch_postcode_forecast_48h(outer_code: str, iso_from: str) -> dict:
    code = clean_outer_code(outer_code)
    url = f"{NESO_BASE_URL}/regional/intensity/{iso_from}/fw48h/postcode/{code}"
    response = requests.get(url, timeout=10)
    response.raise_for_status()
    return response.json()

# Get all regions. For future features e.g mapping get all regions
def fetch_all_regions() -> dict:
    response = requests.get(f"{NESO_BASE_URL}/regional", timeout=10)
    response.raise_for_status()
    return response.json()