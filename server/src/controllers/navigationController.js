import { getStadiumData } from "../services/dataService.js";
import { nearestFacility, recommendRoutes } from "../services/routeService.js";

export function listZones(req, res) {
  const data = getStadiumData();
  res.json({ zones: data.stadiumZones });
}

export function createRouteRecommendation(req, res) {
  const data = getStadiumData();
  const result = recommendRoutes(req.body, data);
  res.status(result.available ? 200 : 404).json(result);
}

export function getNearestRestroom(req, res) {
  const data = getStadiumData();
  const result = nearestFacility("restroom", req.query.from ?? "Gate A", data);
  res.json(result ?? { error: "No restroom available in mock data" });
}
