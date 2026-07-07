export function getSustainabilityRecommendations(data) {
  const waterZones = data.stadiumZones.filter((zone) => zone.facilities.includes("Water refill"));
  const wasteZones = data.stadiumZones.filter((zone) => zone.facilities.includes("Waste sorting"));
  const publicTransportOptions = data.transportOptions
    .filter((option) => option.status === "Open" && ["metro", "bus"].includes(option.type));
  const transport = publicTransportOptions
    .sort((a, b) => b.emissionsScore - a.emissionsScore)[0];
  const lowCrowdTransport = publicTransportOptions
    .filter((option) => option.crowdPercentage < 60)
    .sort((a, b) => b.emissionsScore - a.emissionsScore)[0];
  const calmFallback = data.transportOptions
    .filter((option) => option.status === "Open" && option.accessible)
    .sort((a, b) => a.crowdPercentage - b.crowdPercentage)[0];
  const lowEmissionLowCrowd = lowCrowdTransport ?? calmFallback ?? transport;

  const score = Math.round(((transport?.emissionsScore ?? 70) + (lowEmissionLowCrowd?.emissionsScore ?? 70)) / 2);

  return {
    score,
    nearestWaterRefill: waterZones.sort((a, b) => a.crowdPercentage - b.crowdPercentage)[0]?.name,
    wasteSortingPoint: wasteZones.sort((a, b) => a.crowdPercentage - b.crowdPercentage)[0]?.name,
    publicTransportPreference: transport?.name,
    lowEmissionLowCrowdRoute: lowEmissionLowCrowd?.name,
    suggestions: [
      `Use ${transport?.name ?? "open public transport"} when possible to lower emissions.`,
      `Refill water at ${waterZones[0]?.name ?? "marked refill points"} instead of buying single-use bottles.`,
      `Sort waste at ${wasteZones[0]?.name ?? "marked waste points"}; staff can help if bins are busy.`,
      `For a calmer low-emission exit, consider ${lowEmissionLowCrowd?.name ?? "the lowest-crowd open public route"}.`
    ]
  };
}
