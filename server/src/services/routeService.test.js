import { describe, expect, it } from "vitest";
import { getStadiumData } from "./dataService.js";
import { recommendRoutes } from "./routeService.js";

describe("routeService", () => {
  it("returns accessible route cards with time, crowd, and safety notes", () => {
    const result = recommendRoutes(
      {
        from: "Gate C",
        destination: "Metro Exit",
        accessibilityMode: true,
        lowCrowdPreference: true
      },
      getStadiumData()
    );

    expect(result.available).toBe(true);
    expect(result.routes[0].accessibilityStatus).toMatch(/Wheelchair-friendly/i);
    expect(result.routes[0].path).toContain("Accessibility Desk");
  });

  it("does not invent unknown destinations", () => {
    const result = recommendRoutes(
      {
        from: "Gate A",
        destination: "Moon Tunnel"
      },
      getStadiumData()
    );

    expect(result.available).toBe(false);
    expect(result.reason).toMatch(/mock stadium map/i);
  });
});
