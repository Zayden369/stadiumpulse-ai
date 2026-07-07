export const crowdMetrics = [
  {
    zoneId: "gate-a",
    zoneName: "Gate A",
    crowdPercentage: 58,
    waitTimeMinutes: 8,
    lanesOpen: 6,
    trend: "stable",
    incidents: [],
    recommendedAction: "Maintain current lane plan and keep one volunteer at ticket scan overflow."
  },
  {
    zoneId: "gate-b",
    zoneName: "Gate B",
    crowdPercentage: 88,
    waitTimeMinutes: 22,
    lanesOpen: 4,
    trend: "rising",
    incidents: ["Queue spillover toward Food Court"],
    recommendedAction: "Open two additional lanes and redirect late arrivals to Gate C."
  },
  {
    zoneId: "gate-c",
    zoneName: "Gate C",
    crowdPercentage: 42,
    waitTimeMinutes: 5,
    lanesOpen: 5,
    trend: "falling",
    incidents: [],
    recommendedAction: "Accept redirected fans from Gate B and keep multilingual signage visible."
  },
  {
    zoneId: "food-court",
    zoneName: "Food Court",
    crowdPercentage: 79,
    waitTimeMinutes: 14,
    lanesOpen: 3,
    trend: "rising",
    incidents: ["Waste sorting point partially blocked"],
    recommendedAction: "Deploy two volunteers and open the west-side queue rail."
  },
  {
    zoneId: "metro-exit",
    zoneName: "Metro Exit",
    crowdPercentage: 73,
    waitTimeMinutes: 11,
    lanesOpen: 2,
    trend: "stable",
    incidents: ["Post-match platform hold expected"],
    recommendedAction: "Prepare staggered exit announcements in English, Spanish, and Arabic."
  },
  {
    zoneId: "restrooms-north",
    zoneName: "Restrooms North",
    crowdPercentage: 82,
    waitTimeMinutes: 16,
    lanesOpen: 2,
    trend: "rising",
    incidents: [],
    recommendedAction: "Redirect guests to Restrooms West when practical."
  }
];
