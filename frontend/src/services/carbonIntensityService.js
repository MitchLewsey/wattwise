const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export async function getCurrentCarbonByPostcode(outerCode) {
    const res = await fetch(`${API_BASE}/carbon/${encodeURIComponent(outerCode)}/`);
    if (!res.ok) throw new Error('Failed to fetch postcode carbon intensity');
    return res.json();
}

export async function get48hForecastByPostcode(outerCode) {
    const res = await fetch(`${API_BASE}/carbon/${encodeURIComponent(outerCode)}/forecast/`);
    if (!res.ok) throw new Error('Failed to fetch 48-hour forecast');
    return res.json();
}

export async function getAllRegionsCarbon() {
    const res = await fetch(`${API_BASE}/carbon/regions`);
    if (!res.ok) throw new Error('Failed to fetch UK regional intensity');
    return res.json();
}

export async function getCoordinatesForOutercode(outerCode) {
    const cleaned = outerCode.trim().replace(/\s+/g, '');
    const res = await fetch(`https://postcodes.io{encodeURIComponent(cleaned)}`);
    if (!res.ok) throw new Error('Outer postcode not found');
    const json = await res.json();
    return {
        lat: json.result.latitude,
        lng: json.result.longitude,
        districts: json.result.admin_district,
    };
}