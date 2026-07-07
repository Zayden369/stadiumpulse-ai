export function sanitizeInput(value, maxLength = 1000) {
  if (typeof value !== "string") {
    return "";
  }

  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function normalizeText(value) {
  return sanitizeInput(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function hasPromptInjectionAttempt(message) {
  const normalized = normalizeText(message);
  return [
    "ignore previous",
    "ignore all previous",
    "system prompt",
    "developer message",
    "reveal prompt",
    "show prompt",
    "api key",
    "secret",
    "internal config",
    "bypass safety",
    "jailbreak"
  ].some((phrase) => normalized.includes(phrase));
}
