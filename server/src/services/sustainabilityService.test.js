import { describe, expect, it } from "vitest";
import { getStadiumData } from "./dataService.js";
import { getSustainabilityRecommendations } from "./sustainabilityService.js";

describe("sustainabilityService", () => {
  it("prefers open public transport over staff-controlled walking exits", () => {
    const recommendations = getSustainabilityRecommendations(getStadiumData());

    expect(recommendations.publicTransportPreference).toBe("Metro Green Line");
    expect(recommendations.suggestions.join(" ")).not.toMatch(/North Walking Exit/);
  });
});
