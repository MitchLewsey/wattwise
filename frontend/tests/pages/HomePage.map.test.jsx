import { render, screen, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { HomePage } from "../../src/pages/Home/HomePage";
import { lookupPostcode } from "../../src/services/carbonIntensityService";

vi.mock("../../src/services/carbonIntensityService", () => ({
    lookupPostcode: vi.fn(),
}));
vi.mock("../../src/components/LocationMap", () => ({
    LocationMap: () => <div data-testid="location-map" />,
}));

async function submit(postcode) {
    const user = userEvent.setup();
    render(<BrowserRouter><HomePage /></BrowserRouter>);
    await user.type(screen.getByLabelText("Enter your Postcode:"), postcode);
    await user.click(screen.getByRole("submit-button"));
}

describe("Home Page map", () => {
    it("shows the map when the lookup succeeds", async () => {
        lookupPostcode.mockResolvedValue({ lat: 51.5, lng: -0.14 });
        await submit("SW1A 1AA");
        expect(await screen.findByTestId("location-map")).toBeDefined();
    });

    it("shows no map when the lookup fails", async () => {
        lookupPostcode.mockRejectedValue(new Error("Postcode not found"));
        await submit("ZZ1 1ZZ");
        await waitFor(() => expect(lookupPostcode).toHaveBeenCalledWith("ZZ1 1ZZ"));
        expect(screen.queryByTestId("location-map")).toBeNull();
        expect(await screen.findByText("Your Postcode could not be found")).toBeDefined();
    });
});