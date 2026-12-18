import { render, screen, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import PostcodeMap from "../../src/components/PostcodeMap";
import { lookupPostcode } from "../../src/services/carbonIntensityService";

vi.mock("../../src/services/carbonIntensityService", () => ({ lookupPostcode: vi.fn() }));
vi.mock("../../src/components/LocationMap", () => ({
    LocationMap: () => <div data-testid="location-map" />,
}));

describe("PostcodeMap", () => {
    beforeEach(() => vi.clearAllMocks());

    it("shows the map when the postcode is found", async () => {
        lookupPostcode.mockResolvedValue({ lat: 51.5, lng: -0.14 });
        render(<PostcodeMap postcode="SW1A 1AA" />);
        expect(await screen.findByTestId("location-map")).toBeDefined();
    });

    it("does nothing without a postcode", () => {
        render(<PostcodeMap postcode="" />);
        expect(lookupPostcode).not.toHaveBeenCalled();
        expect(screen.queryByTestId("location-map")).toBeNull();
    });

    it("shows no map when the lookup fails", async () => {
        lookupPostcode.mockRejectedValue(new Error("Postcode not found"));
        render(<PostcodeMap postcode="ZZ1 1ZZ" />);
        await waitFor(() => expect(lookupPostcode).toHaveBeenCalled());
        expect(screen.queryByTestId("location-map")).toBeNull();
    });
});