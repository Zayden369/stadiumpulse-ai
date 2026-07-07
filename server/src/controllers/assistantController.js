import { getStadiumData } from "../services/dataService.js";
import { generateAssistantResponse } from "../services/aiService.js";
import { sanitizeInput } from "../utils/text.js";

export async function chat(req, res, next) {
  try {
    const data = getStadiumData();
    const payload = {
      ...req.body,
      message: sanitizeInput(req.body.message),
      userLocation: sanitizeInput(req.body.userLocation ?? "Gate A"),
      data
    };
    const result = await generateAssistantResponse(payload);

    res.json({
      ...result,
      mode: process.env.AI_MODE ?? "MOCK_AI",
      role: payload.role,
      language: payload.language
    });
  } catch (error) {
    next(error);
  }
}
