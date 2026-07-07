import { accessibilityRoutes } from "../data/accessibilityRoutes.js";
import { announcements } from "../data/announcements.js";
import { crowdMetrics } from "../data/crowdMetrics.js";
import { eventSchedule } from "../data/eventSchedule.js";
import { staffTasks } from "../data/staffTasks.js";
import { stadiumZones } from "../data/stadiumZones.js";
import { transportOptions } from "../data/transportOptions.js";

let cachedData;

export function getStadiumData() {
  if (!cachedData) {
    cachedData = Object.freeze({
      accessibilityRoutes,
      announcements,
      crowdMetrics,
      eventSchedule,
      staffTasks,
      stadiumZones,
      transportOptions
    });
  }

  return cachedData;
}

export function getZoneById(zoneId, data = getStadiumData()) {
  return data.stadiumZones.find((zone) => zone.id === zoneId);
}
