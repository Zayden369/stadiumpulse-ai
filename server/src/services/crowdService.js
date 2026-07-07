const HIGH_CROWD = 85;
const MEDIUM_CROWD = 65;
const HIGH_WAIT = 20;
const MEDIUM_WAIT = 12;

export function calculateCrowdRisk(metric) {
  if (metric.crowdPercentage >= HIGH_CROWD || metric.waitTimeMinutes >= HIGH_WAIT) {
    return "High";
  }

  if (metric.crowdPercentage >= MEDIUM_CROWD || metric.waitTimeMinutes >= MEDIUM_WAIT) {
    return "Moderate";
  }

  return "Low";
}

export function getCrowdDashboard(data) {
  return data.crowdMetrics.map((metric) => ({
    ...metric,
    riskLevel: calculateCrowdRisk(metric),
    decisionBasis: [
      `Crowd ${metric.crowdPercentage}%`,
      `Wait ${metric.waitTimeMinutes} min`,
      `Trend ${metric.trend}`
    ]
  }));
}

export function getLeastCrowdedExit(data) {
  return data.stadiumZones
    .filter((zone) => zone.type === "emergency_exit" || zone.type === "transport" || zone.id.startsWith("gate"))
    .filter((zone) => zone.type !== "emergency_exit")
    .sort((a, b) => a.crowdPercentage - b.crowdPercentage)[0];
}

export function generateOperationalRecommendations(data) {
  const metrics = getCrowdDashboard(data);
  const recommendations = [];

  for (const metric of metrics) {
    if (metric.riskLevel === "High") {
      recommendations.push({
        priority: "High",
        zoneName: metric.zoneName,
        action: metric.recommendedAction,
        reason: `${metric.zoneName} is at ${metric.crowdPercentage}% crowd with ${metric.waitTimeMinutes} minute wait.`
      });
    } else if (metric.riskLevel === "Moderate" && metric.trend === "rising") {
      recommendations.push({
        priority: "Medium",
        zoneName: metric.zoneName,
        action: `Monitor ${metric.zoneName} and pre-position one volunteer.`,
        reason: `${metric.zoneName} is rising with moderate crowd pressure.`
      });
    }
  }

  const activeStaffTasks = data.staffTasks
    .filter((task) => task.priority === "High")
    .map((task) => ({
      priority: task.priority,
      zoneName: task.location,
      action: task.task,
      reason: `Staff task due in ${task.dueInMinutes} minutes.`
    }));

  return [...recommendations, ...activeStaffTasks].slice(0, 8);
}

export function summarizeCrowdIssues(data) {
  const metrics = getCrowdDashboard(data);
  const highRisk = metrics.filter((metric) => metric.riskLevel === "High");
  const moderateRisk = metrics.filter((metric) => metric.riskLevel === "Moderate");
  const incidents = metrics.flatMap((metric) =>
    metric.incidents.map((incident) => `${metric.zoneName}: ${incident}`)
  );

  return {
    highRiskCount: highRisk.length,
    moderateRiskCount: moderateRisk.length,
    highRiskZones: highRisk.map((metric) => metric.zoneName),
    moderateRiskZones: moderateRisk.map((metric) => metric.zoneName),
    incidents,
    topActions: generateOperationalRecommendations(data).slice(0, 4)
  };
}
