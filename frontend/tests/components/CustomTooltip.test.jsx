import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest"; // Remove if using Jest
import CustomTooltip from "../../src/components/CustomTooltip";

const mockPayload = [
  {
    payload: {
      tooltipLabel: "Today, 18:00 | forecast",
      intensity: 112,
      index: "moderate",
      generationmix: [
        { fuel: "gas", perc: 40 },
        { fuel: "wind", perc: 30 },
        { fuel: "nuclear", perc: 15 },
        { fuel: "solar", perc: 10 },
        { fuel: "biomass", perc: 5 },
      ],
    },
  },
];

describe("CustomTooltip", () => {
  it("returns null when inactive or payload is empty", () => {
    const { container } = render(<CustomTooltip active={false} payload={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders intensity, timestamp, index badge, and top 4 fuels", () => {
    render(<CustomTooltip active={true} payload={mockPayload} />);

    expect(screen.getByText("Today, 18:00 | forecast")).toBeTruthy()
    expect(screen.getByText("112")).toBeTruthy()
    expect(screen.getByText("gCO₂/kWh")).toBeTruthy()
    expect(screen.getByText("Moderate")).toBeTruthy()

    // Top 4 fuels should appear
    expect(screen.getByText("gas")).toBeTruthy()
    expect(screen.getByText("wind")).toBeTruthy()
    expect(screen.getByText("nuclear")).toBeTruthy()
    expect(screen.getByText("solar")).toBeTruthy()

    // 5th fuel should be sliced out
    expect(screen.queryByText("biomass")).not.toBeTruthy()
  });
});