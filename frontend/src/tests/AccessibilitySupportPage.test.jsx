import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AccessibilitySupportPage } from "../pages/AccessibilitySupportPage.jsx";

const zones = [
  {
    id: "restrooms-west",
    name: "Restrooms West",
    type: "restroom",
    accessible: true,
    hasElevator: false,
    crowdPercentage: 34
  },
  {
    id: "accessibility-desk",
    name: "Accessibility Desk",
    type: "support",
    accessible: true,
    hasElevator: false,
    crowdPercentage: 24
  },
  {
    id: "stands-west",
    name: "West Stands",
    type: "seating",
    accessible: true,
    hasElevator: true,
    crowdPercentage: 39
  }
];

describe("AccessibilitySupportPage", () => {
  it("renders accessible guidance and restroom information", () => {
    render(<AccessibilitySupportPage zones={zones} />);

    expect(screen.getByRole("heading", { name: /accessibility support/i })).toBeInTheDocument();
    expect(screen.getByText(/wheelchair-friendly routes/i)).toBeInTheDocument();
    expect(screen.getByText(/Restrooms West: 34% crowd/i)).toBeInTheDocument();
    expect(screen.getByText(/West Stands: Elevator available/i)).toBeInTheDocument();
  });
});
