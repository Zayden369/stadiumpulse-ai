import { findZone } from "./routeService.js";
import { normalizeText } from "../utils/text.js";

export const emergencyKeywords = [
  "medical",
  "fire",
  "lost child",
  "panic",
  "injured",
  "injury",
  "evacuation",
  "security",
  "collapse",
  "faint",
  "smoke",
  "threat"
];

export function detectEmergencyIntent(message) {
  const normalized = normalizeText(message);
  return emergencyKeywords.some((keyword) => normalized.includes(keyword));
}

function nearestHelpPoint(userLocation, data) {
  const location = findZone(userLocation, data);
  const preferred = ["medical-desk", "accessibility-desk", "gate-c", "gate-a"];

  if (location?.connectedTo.includes("medical-desk")) {
    return data.stadiumZones.find((zone) => zone.id === "medical-desk");
  }

  return preferred.map((id) => data.stadiumZones.find((zone) => zone.id === id)).find(Boolean);
}

export function buildEmergencyGuidance({ message, userLocation = "Gate A", data }) {
  const helpPoint = nearestHelpPoint(userLocation, data);
  const normalized = normalizeText(message);
  const isMedical = normalized.includes("medical") || normalized.includes("injured") || normalized.includes("injury") || normalized.includes("faint");
  const isLostChild = normalized.includes("lost child");
  const isFire = normalized.includes("fire") || normalized.includes("smoke");

  let immediateAction = "Move away from crowd pressure, stay visible, and contact the nearest uniformed staff member now.";
  if (isMedical) {
    immediateAction = "Do not move the injured person unless there is immediate danger. Ask nearby staff to bring medical support.";
  } else if (isLostChild) {
    immediateAction = "Stay where you are if safe, notify the nearest volunteer, and provide the child's last known location and clothing.";
  } else if (isFire) {
    immediateAction = "Move calmly away from smoke or heat and follow staff directions to the nearest safe exit.";
  }

  return {
    isEmergency: true,
    nearestHelpPoint: helpPoint?.name ?? "Nearest staffed help point",
    emergencyContact: "Demo placeholder: call local emergency services or venue command center",
    recommendedImmediateAction: immediateAction,
    staffAlertMessage: `Simulated alert: ${helpPoint?.name ?? "Help point"} notified for "${message}".`,
    disclaimer: "Demo only. StadiumPulse AI is not connected to real emergency services."
  };
}
