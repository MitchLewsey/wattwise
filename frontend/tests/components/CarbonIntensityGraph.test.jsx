import { render, screen, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest"; // Swap vi -> jest if using Jest
import LineGraph from "../../src/components/CarbonIntensityGraph";

const mockApiResponse = {
  data: {
    shortname: "London",
    data: [
      {
        from: "2026-12-17T12:00Z",
        intensity: { forecast: 120, index: "moderate" },
        generationmix: [
          { fuel: "gas", perc: 50 },
          { fuel: "wind", perc: 50 },
        ],
      },
    ],
  },
};

beforeEach(() => {
   globalThis.fetch = vi.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve(mockApiResponse),
  })
);
});

describe("CarbonIntensityGraph", () => {
  it("renders postcode header, legend, and fetches regional data", async () => {
    render(<LineGraph postcode="n1 5qt" />);

    // Header uppercases the postcode
    expect(screen.getByText("N1 5QT")).toBeTruthy()

    // Legend items render
    expect(screen.getByText("very low")).toBeTruthy()
    expect(screen.getByText("moderate")).toBeTruthy()
    expect(screen.getByText("very high")).toBeTruthy()

    await waitFor(() => {
      expect(screen.getByText(/London/)).toBeTruthy()
    });

    // Confirm it called the API with the outward code in uppercase
    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining("/postcode/N1")
    );    
  });

  it("displays an error message when the API fails to fetch", async () => {
  globalThis.fetch = vi.fn(() =>
    Promise.resolve({
      ok: false,
    })
  );

  render(<LineGraph postcode="ZZ99 9ZZ" />);

  await waitFor(() => {
    expect(screen.getByRole("alert")).toBeTruthy();
    expect(
      screen.getByText('Could not find data for postcode "ZZ99"')
    ).toBeTruthy();
  });
});
});