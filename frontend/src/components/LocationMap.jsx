// This file draws the map
// imports ready made map components and Leaflets styling
import { MapContainer, TileLayer, CircleMarker, } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export function LocationMap({ location }) {       // we pass location as a prop
    const centre = [location.lat, location.lng];  // we give lat and long
    return (
        // The map
        <MapContainer key={centre.join()} center={centre} zoom={11}
        style={{ height: "300px", width: "100%" }}>
        <TileLayer
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
        />
        {/* The circle marks the postcode */}
        <CircleMarker center={centre} radius={10} />
        </MapContainer>
    )
}