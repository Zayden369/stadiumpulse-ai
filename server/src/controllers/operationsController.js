import { generateAnnouncement, generateOperationalSummary } from "../services/aiService.js";
import { generateOperationalRecommendations, getCrowdDashboard, summarizeCrowdIssues } from "../services/crowdService.js";
import { getStadiumData } from "../services/dataService.js";
import { sanitizeInput } from "../utils/text.js";

export function getCrowdMetrics(req, res) {
  const data = getStadiumData();
  res.json({
    metrics: getCrowdDashboard(data),
    recommendations: generateOperationalRecommendations(data)
  });
}

export async function getOperationsSummary(req, res, next) {
  try {
    const data = getStadiumData();
    const text = await generateOperationalSummary({
      data,
      role: "Organizer",
      language: req.query.language ?? "English"
    });
    res.json({
      summary: summarizeCrowdIssues(data),
      text
    });
  } catch (error) {
    next(error);
  }
}

export async function createAnnouncement(req, res, next) {
  try {
    const data = getStadiumData();
    const text = await generateAnnouncement({
      ...req.body,
      message: sanitizeInput(req.body.message),
      data
    });
    res.json({ announcement: text });
  } catch (error) {
    next(error);
  }
}
