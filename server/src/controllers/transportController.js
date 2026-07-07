import { getStadiumData } from "../services/dataService.js";
import { recommendTransport } from "../services/transportService.js";

export function listTransportOptions(req, res) {
  const data = getStadiumData();
  res.json({ options: data.transportOptions });
}

export function createTransportRecommendation(req, res) {
  const data = getStadiumData();
  const recommendations = recommendTransport(req.body ?? {}, data);
  res.json({ recommendations });
}
