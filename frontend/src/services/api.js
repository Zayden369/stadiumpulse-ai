function getApiBaseUrl() {
  const configured = import.meta.env.VITE_API_BASE_URL?.trim() ?? "";

  if (import.meta.env.PROD && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i.test(configured)) {
    return "";
  }

  return configured;
}

const API_BASE = getApiBaseUrl();

async function request(path, options = {}) {
  let response;

  try {
    response = await fetch(`${API_BASE}${path}`, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers
      },
      ...options
    });
  } catch {
    throw new Error(
      "Network request failed. Locally, check that the StadiumPulse API server is running. On Netlify, verify the /api redirects and functions deployment."
    );
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.error ?? "Request failed");
    error.details = data.details;
    throw error;
  }

  return data;
}

export const api = {
  bootstrap: () => request("/api/data/bootstrap"),
  chat: (payload) =>
    request("/api/assistant/chat", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
  route: (payload) =>
    request("/api/navigation/routes", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
  crowd: () => request("/api/operations/crowd"),
  operationsSummary: () => request("/api/operations/summary"),
  transportOptions: () => request("/api/transport/options"),
  transportRecommendations: (payload) =>
    request("/api/transport/recommendations", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
  sustainability: () => request("/api/sustainability/recommendations"),
  emergencyAlert: (payload) =>
    request("/api/emergency/alert", {
      method: "POST",
      body: JSON.stringify(payload)
    })
};
