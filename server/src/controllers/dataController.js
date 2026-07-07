import { getStadiumData } from "../services/dataService.js";

export function getBootstrapData(req, res) {
  const data = getStadiumData();
  res.json({
    zones: data.stadiumZones,
    crowdMetrics: data.crowdMetrics,
    transportOptions: data.transportOptions,
    eventSchedule: data.eventSchedule,
    announcements: data.announcements,
    staffTasks: data.staffTasks
  });
}
