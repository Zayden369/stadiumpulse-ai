import { getStadiumData } from "../services/dataService.js";
import { buildEmergencyGuidance, detectEmergencyIntent } from "../services/emergencyService.js";
import { sanitizeInput } from "../utils/text.js";

export function simulateEmergencyAlert(req, res) {
  const data = getStadiumData();
  const message = sanitizeInput(req.body.message);
  const guidance = buildEmergencyGuidance({
    message,
    userLocation: req.body.userLocation,
    data
  });

  res.json({
    detected: detectEmergencyIntent(message),
    alertId: `demo-alert-${Date.now()}`,
    guidance
  });
}
