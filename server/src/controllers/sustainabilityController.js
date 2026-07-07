import { getStadiumData } from "../services/dataService.js";
import { getSustainabilityRecommendations } from "../services/sustainabilityService.js";

export function getSustainability(req, res) {
  const data = getStadiumData();
  res.json(getSustainabilityRecommendations(data));
}
