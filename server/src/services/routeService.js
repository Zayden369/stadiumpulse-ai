import { getZoneById } from "./dataService.js";
import { normalizeText } from "../utils/text.js";

function crowdBand(percentage) {
  if (percentage >= 80) return "High";
  if (percentage >= 60) return "Moderate";
  return "Low";
}

function crowdPenalty(percentage) {
  if (percentage >= 80) return 6;
  if (percentage >= 65) return 3;
  if (percentage >= 50) return 1;
  return 0;
}

export function findZone(query, data) {
  const normalized = normalizeText(query);
  if (!normalized) return undefined;

  return data.stadiumZones.find((zone) => {
    const zoneName = normalizeText(zone.name);
    const zoneId = normalizeText(zone.id);
    return zoneName === normalized || zoneId === normalized || zoneName.includes(normalized);
  });
}

function routeFromPredefined(option, origin, destination, data) {
  const direct = option.fromId === origin.id && option.toId === destination.id;
  const reverse = option.fromId === destination.id && option.toId === origin.id;
  if (!direct && !reverse) return null;

  const pathIds = direct ? option.pathIds : [...option.pathIds].reverse();
  return buildRouteCard(option.id, pathIds, option.baseMinutes, option, data);
}

function buildRouteCard(id, pathIds, baseMinutes, option, data) {
  const zones = pathIds.map((zoneId) => getZoneById(zoneId, data)).filter(Boolean);
  const averageCrowd = Math.round(
    zones.reduce((sum, zone) => sum + zone.crowdPercentage, 0) / Math.max(zones.length, 1)
  );
  const highCrowdZones = zones.filter((zone) => zone.crowdPercentage >= 80);
  const wheelchairFriendly = zones.every((zone) => zone.accessible) && option.wheelchairFriendly !== false;
  const estimatedTime = baseMinutes + Math.ceil(averageCrowd / 35) + highCrowdZones.length * 2;

  return {
    id,
    title: `${zones[0]?.name ?? "Start"} to ${zones.at(-1)?.name ?? "Destination"}`,
    path: zones.map((zone) => zone.name),
    estimatedTimeMinutes: estimatedTime,
    crowdLevel: crowdBand(averageCrowd),
    averageCrowd,
    accessibilityStatus: wheelchairFriendly
      ? option.elevatorRequired
        ? "Wheelchair-friendly; elevator available"
        : "Wheelchair-friendly"
      : "Not recommended for wheelchair users",
    safetyNotes:
      highCrowdZones.length > 0
        ? `Avoid stopping near ${highCrowdZones.map((zone) => zone.name).join(", ")}; follow staff flow.`
        : option.notes,
    recommendedFor: option.lowCrowd ? "Low-crowd and accessibility preference" : "Fastest practical route",
    score:
      estimatedTime +
      crowdPenalty(averageCrowd) +
      (wheelchairFriendly ? 0 : 20) +
      (option.lowCrowd ? -2 : 0)
  };
}

function buildGraph(data) {
  return new Map(
    data.stadiumZones.map((zone) => [
      zone.id,
      zone.connectedTo.map((targetId) => {
        const target = getZoneById(targetId, data);
        return {
          targetId,
          cost: 3 + crowdPenalty(target?.crowdPercentage ?? 50)
        };
      })
    ])
  );
}

function findGraphRoute(origin, destination, data) {
  const graph = buildGraph(data);
  const queue = [{ zoneId: origin.id, path: [origin.id], cost: 0 }];
  const visited = new Set();

  while (queue.length > 0) {
    queue.sort((a, b) => a.cost - b.cost);
    const current = queue.shift();
    if (!current || visited.has(current.zoneId)) continue;
    visited.add(current.zoneId);

    if (current.zoneId === destination.id) {
      return buildRouteCard(
        `dynamic-${origin.id}-${destination.id}`,
        current.path,
        Math.max(4, current.path.length * 3),
        {
          wheelchairFriendly: current.path.every((zoneId) => getZoneById(zoneId, data)?.accessible),
          elevatorRequired: current.path.some((zoneId) => getZoneById(zoneId, data)?.hasElevator),
          lowCrowd: false,
          notes: "Dynamic route generated from connected mock stadium zones."
        },
        data
      );
    }

    for (const edge of graph.get(current.zoneId) ?? []) {
      if (!visited.has(edge.targetId)) {
        queue.push({
          zoneId: edge.targetId,
          path: [...current.path, edge.targetId],
          cost: current.cost + edge.cost
        });
      }
    }
  }

  return null;
}

export function recommendRoutes({ from, destination, accessibilityMode = false, lowCrowdPreference = false }, data) {
  const origin = findZone(from, data);
  const target = findZone(destination, data);

  if (!origin || !target) {
    return {
      available: false,
      reason: "I do not have that start or destination in the current mock stadium map.",
      routes: []
    };
  }

  const predefined = data.accessibilityRoutes
    .map((option) => routeFromPredefined(option, origin, target, data))
    .filter(Boolean);

  const dynamic = findGraphRoute(origin, target, data);
  const routes = [...predefined, dynamic].filter(Boolean);

  const ranked = routes
    .map((route) => ({
      ...route,
      score:
        route.score +
        (accessibilityMode && !route.accessibilityStatus.includes("Wheelchair-friendly") ? 25 : 0) +
        (lowCrowdPreference && route.crowdLevel === "High" ? 10 : 0) +
        (lowCrowdPreference && route.crowdLevel === "Low" ? -5 : 0)
    }))
    .sort((a, b) => a.score - b.score);

  return {
    available: ranked.length > 0,
    origin: origin.name,
    destination: target.name,
    routes: ranked.slice(0, 3),
    reason: ranked.length > 0 ? undefined : "No safe mock route is available between those zones."
  };
}

export function nearestFacility(type, from, data) {
  const origin = findZone(from, data) ?? data.stadiumZones.find((zone) => zone.id === "gate-a");
  const candidates = data.stadiumZones.filter((zone) => zone.type === type || zone.facilities.some((item) => normalizeText(item).includes(type)));

  return candidates
    .map((candidate) => ({
      zone: candidate,
      route: recommendRoutes({ from: origin.name, destination: candidate.name }, data).routes[0]
    }))
    .filter((item) => item.route)
    .sort((a, b) => a.route.estimatedTimeMinutes - b.route.estimatedTimeMinutes)[0];
}
