import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { LocationMap } from "../../src/components/LocationMap";

vi.mock("react-leaflet", () => ({
    MapContainer: ({ children, center }) => (
        <div data-testid="map" data-center={center.join()}>{children}</div>
    ),
    TileLayer: () => null,
    CircleMarker: ({ center }) => <div data-testid="pin" data-center={center.join()} />,
}));

describe("LocationMap", () => {
    it("centres the map and pin on the location", () => {
        render(<LocationMap location={{ lat: 51.5, lng: -0.14 }} />);

        expect(screen.getByTestId("map").dataset.center).toBe("51.5,-0.14");
        expect(screen.getByTestId("pin").dataset.center).toBe("51.5,-0.14");
    });
});