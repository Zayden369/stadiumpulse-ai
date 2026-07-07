export function recommendTransport({ accessibilityMode = false, sustainabilityPreference = true }, data) {
  return data.transportOptions
    .map((option) => {
      const crowdScore = option.crowdPercentage >= 75 ? 20 : option.crowdPercentage >= 60 ? 10 : 0;
      const accessibilityPenalty = accessibilityMode && !option.accessible ? 50 : 0;
      const sustainabilityBonus = sustainabilityPreference ? Math.round((100 - option.emissionsScore) / 10) : 0;
      const statusPenalty = option.status === "Open" ? 0 : option.status === "Limited" ? 12 : 25;

      return {
        ...option,
        fitScore: crowdScore + accessibilityPenalty + sustainabilityBonus + statusPenalty,
        reason:
          accessibilityMode && option.accessible
            ? `${option.name} supports accessible travel and is ${option.status.toLowerCase()}.`
            : `${option.name} is ${option.status.toLowerCase()} with ${option.crowdPercentage}% crowd.`
      };
    })
    .sort((a, b) => a.fitScore - b.fitScore);
}
