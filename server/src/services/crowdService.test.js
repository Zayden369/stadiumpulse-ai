import { describe, expect, it } from "vitest";
import { calculateCrowdRisk, generateOperationalRecommendations } from "./crowdService.js";
import { getStadiumData } from "./dataService.js";

describe("crowdService", () => {
  it("classifies high risk when crowd or wait threshold is exceeded", () => {
    expect(calculateCrowdRisk({ crowdPercentage: 88, waitTimeMinutes: 5 })).toBe("High");
    expect(calculateCrowdRisk({ crowdPercentage: 40, waitTimeMinutes: 21 })).toBe("High");
  });

  it("classifies moderate and low risk with visible thresholds", () => {
    expect(calculateCrowdRisk({ crowdPercentage: 70, waitTimeMinutes: 8 })).toBe("Moderate");
    expect(calculateCrowdRisk({ crowdPercentage: 42, waitTimeMinutes: 5 })).toBe("Low");
  });

  it("recommends operational actions for risky zones", () => {
    const recommendations = generateOperationalRecommendations(getStadiumData());
    expect(recommendations.some((item) => item.action.includes("Open two additional lanes"))).toBe(true);
  });
});
