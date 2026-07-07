import { describe, expect, it } from "vitest";
import { buildEmergencyGuidance, detectEmergencyIntent } from "./emergencyService.js";
import { getStadiumData } from "./dataService.js";

describe("emergencyService", () => {
  it("detects emergency keywords", () => {
    expect(detectEmergencyIntent("There is an injured fan near the food court")).toBe(true);
    expect(detectEmergencyIntent("Where is the nearest restroom?")).toBe(false);
  });

  it("returns structured safety guidance", () => {
    const guidance = buildEmergencyGuidance({
      message: "medical help needed",
      userLocation: "Food Court",
      data: getStadiumData()
    });

    expect(guidance.isEmergency).toBe(true);
    expect(guidance.nearestHelpPoint).toBe("Medical Desk");
    expect(guidance.disclaimer).toMatch(/Demo only/i);
  });
});
