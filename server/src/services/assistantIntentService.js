import { normalizeText } from "../utils/text.js";

export const operationalRoles = ["Organizer", "Venue Staff", "Volunteer"];

const routeTerms = ["how do i get", "route", "nearest", "where is", "navigate", "reach", "go to", "exit"];
const transportTerms = ["metro", "bus", "parking", "ride share", "rideshare", "transport", "after the match"];
const sustainabilityTerms = ["water", "refill", "waste", "recycle", "sustainable", "low emission", "emissions"];
const announcementTerms = ["announcement", "announce", "public message", "multilingual announcement"];
const operationsTerms = [
  "crowd risk",
  "staff allocation",
  "current stadium issues",
  "summarize",
  "deploy",
  "focus",
  "which gate",
  "recommended action",
  "open lane",
  "task priority",
  "volunteer",
  "volunteers"
];
const accessibilityRouteTerms = ["wheelchair", "accessible", "low crowd route", "low-crowd route", "elevator", "step free"];

export function classifyAssistantRequest(message, role) {
  const normalized = normalizeText(message);
  const hasAny = (terms) => terms.some((term) => normalized.includes(term));
  const announcementRequested = hasAny(announcementTerms);
  const operationsRequested = hasAny(operationsTerms) || announcementRequested;

  return {
    normalized,
    accessibilityRouteRequested: hasAny(accessibilityRouteTerms),
    announcementRequested,
    afterMatchTransportRequested: normalized.includes("after the match"),
    leastCrowdedExitRequested: normalized.includes("least crowded exit"),
    nearestRestroomRequested: normalized.includes("nearest restroom") || normalized.includes("nearest toilet"),
    operationsAllowed: operationsRequested && operationalRoles.includes(role),
    operationsRequested,
    routeRequested: hasAny(routeTerms),
    sustainabilityRequested: hasAny(sustainabilityTerms),
    transportRequested: hasAny(transportTerms),
    unauthorizedOperationsRequested: operationsRequested && !operationalRoles.includes(role)
  };
}

export function extractDestination(message, data) {
  const normalized = normalizeText(message);
  const aliases = [
    ["toilet", "Restrooms West"],
    ["restroom", "Restrooms West"],
    ["metro", "Metro Exit"],
    ["bus", "Bus Pickup"],
    ["parking", "Parking P1"],
    ["food", "Food Court"],
    ["medical", "Medical Desk"],
    ["accessibility", "Accessibility Desk"],
    ["gate b", "Gate B"],
    ["gate c", "Gate C"],
    ["gate a", "Gate A"],
    ["stands", "West Stands"]
  ];

  for (const [needle, destination] of aliases) {
    if (normalized.includes(needle)) return destination;
  }

  return data.stadiumZones.find((zone) => normalized.includes(normalizeText(zone.name)))?.name;
}

export function buildGrounding(sources, notes = []) {
  return {
    sources,
    notes: [
      "Uses demo mock stadium data only.",
      "Not connected to live FIFA, venue, transport, or emergency systems.",
      ...notes
    ]
  };
}
