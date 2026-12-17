const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export async function getCurrentCarbonByPostcode(outerCode) {
    const res = await fetch(`${API_BASE}/carbon/${encodeURIComponent(outerCode)}/`);
    if (!res.ok) throw new Error('Failed to fetch postcode carbon intensity');
    return res.json();
}

// Get the 48h forecast for said postcode
export async function get48hForecastByPostcode(outerCode) {
    const res = await fetch(`${API_BASE}/carbon/${encodeURIComponent(outerCode)}/forecast/`);
    if (!res.ok) throw new Error('Failed to fetch 48-hour forecast');
    return res.json();
}

// Get all regions. For future features e.g mapping get all regions
export async function getAllRegionsCarbon() {
    const res = await fetch(`${API_BASE}/carbon/regions/`);
    if (!res.ok) throw new Error('Failed to fetch UK regional intensity');
    return res.json();
}

export async function getCoordinatesForOutercode(outerCode) {
    const cleaned = outerCode.trim().replace(/\s+/g, '').toUpperCase();
    const res = await fetch(`https://api.postcodes.io/outcodes/${encodeURIComponent(cleaned)}`);
    if (!res.ok) throw new Error('Outer postcode not found');
    const json = await res.json();
    return {
        lat: json.result.latitude,
        lng: json.result.longitude,
        districts: json.result.admin_district,
    };
}

// We need to get the location coordinates from postcodes
// postcodes.io lets us do that
const BASE = "https://api.postcodes.io/postcodes";

export async function lookupPostcode(postcode) {
    const res = await fetch(`${BASE}/${encodeURIComponent(postcode)}`);
    if (!res.ok) throw new Error("Postcode not found");
    const { result } = await res.json(); // Take the data 
    // Only return what we need
    return { lat: result.latitude, lng: result.longitude, outcode: result.outcode };
}