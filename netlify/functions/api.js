import { generateAssistantResponse, generateAnnouncement, generateOperationalSummary } from "../../server/src/services/aiService.js";
import { generateOperationalRecommendations, getCrowdDashboard, summarizeCrowdIssues } from "../../server/src/services/crowdService.js";
import { getStadiumData } from "../../server/src/services/dataService.js";
import { buildEmergencyGuidance, detectEmergencyIntent } from "../../server/src/services/emergencyService.js";
import { nearestFacility, recommendRoutes } from "../../server/src/services/routeService.js";
import { getSustainabilityRecommendations } from "../../server/src/services/sustainabilityService.js";
import { recommendTransport } from "../../server/src/services/transportService.js";
import {
  announcementSchema,
  chatSchema,
  emergencyAlertSchema,
  routeSchema,
  transportRecommendationSchema
} from "../../server/src/validators/requestValidators.js";

const jsonHeaders = {
  "Content-Type": "application/json",
  "Cache-Control": "no-store"
};

const chatBuckets = new Map();
const CHAT_LIMIT = 30;
const CHAT_WINDOW_MS = 60_000;

function response(statusCode, body) {
  return {
    statusCode,
    headers: jsonHeaders,
    body: JSON.stringify(body)
  };
}

function normalizePath(event) {
  let pathname = event.path ?? "/";

  try {
    if (event.rawUrl) {
      pathname = new URL(event.rawUrl).pathname;
    }
  } catch {
    // Fall back to event.path when Netlify supplies a relative or malformed raw URL.
  }

  pathname = pathname.replace(/^\/\.netlify\/functions\/api/, "");
  pathname = pathname.replace(/^\/api/, "");
  return pathname || "/";
}

function parseBody(event) {
  if (!event.body) return {};
  const raw = event.isBase64Encoded ? Buffer.from(event.body, "base64").toString("utf8") : event.body;
  return JSON.parse(raw);
}

function validateBody(schema, event) {
  let parsed;

  try {
    parsed = parseBody(event);
  } catch {
    return {
      ok: false,
      response: response(400, { error: "Invalid JSON body" })
    };
  }

  const result = schema.safeParse(parsed);
  if (!result.success) {
    return {
      ok: false,
      response: response(400, {
        error: "Invalid request body",
        details: result.error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message
        }))
      })
    };
  }

  return { ok: true, data: result.data };
}

function getClientKey(event) {
  return (
    event.headers?.["x-nf-client-connection-ip"] ??
    event.headers?.["client-ip"] ??
    event.headers?.["x-forwarded-for"] ??
    "anonymous"
  );
}

function isChatRateLimited(event) {
  const now = Date.now();
  const key = getClientKey(event);
  const bucket = chatBuckets.get(key);

  if (!bucket || now - bucket.startedAt > CHAT_WINDOW_MS) {
    chatBuckets.set(key, { count: 1, startedAt: now });
    return false;
  }

  bucket.count += 1;
  return bucket.count > CHAT_LIMIT;
}

function methodNotAllowed() {
  return response(405, { error: "Method not allowed" });
}

export async function handler(event) {
  if (event.httpMethod === "OPTIONS") {
    return response(204, {});
  }

  const data = getStadiumData();
  const path = normalizePath(event);
  const method = event.httpMethod;

  try {
    if (method === "GET" && path === "/health") {
      return response(200, {
        status: "ok",
        app: "StadiumPulse AI",
        aiMode: process.env.AI_MODE ?? "MOCK_AI",
        runtime: "netlify-functions"
      });
    }

    if (method === "GET" && path === "/data/bootstrap") {
      return response(200, {
        zones: data.stadiumZones,
        crowdMetrics: data.crowdMetrics,
        transportOptions: data.transportOptions,
        eventSchedule: data.eventSchedule,
        announcements: data.announcements,
        staffTasks: data.staffTasks
      });
    }

    if (path === "/assistant/chat") {
      if (method !== "POST") return methodNotAllowed();
      if (isChatRateLimited(event)) {
        return response(429, { error: "Too many assistant requests. Please wait briefly before trying again." });
      }

      const validation = validateBody(chatSchema, event);
      if (!validation.ok) return validation.response;

      const result = await generateAssistantResponse({
        ...validation.data,
        userLocation: validation.data.userLocation ?? "Gate A",
        data
      });

      return response(200, {
        ...result,
        mode: process.env.AI_MODE ?? "MOCK_AI",
        role: validation.data.role,
        language: validation.data.language
      });
    }

    if (method === "GET" && path === "/navigation/zones") {
      return response(200, { zones: data.stadiumZones });
    }

    if (method === "GET" && path === "/navigation/nearest-restroom") {
      const from = event.queryStringParameters?.from ?? "Gate A";
      return response(200, nearestFacility("restroom", from, data) ?? { error: "No restroom available in mock data" });
    }

    if (path === "/navigation/routes") {
      if (method !== "POST") return methodNotAllowed();
      const validation = validateBody(routeSchema, event);
      if (!validation.ok) return validation.response;

      const result = recommendRoutes(validation.data, data);
      return response(result.available ? 200 : 404, result);
    }

    if (method === "GET" && path === "/operations/crowd") {
      return response(200, {
        metrics: getCrowdDashboard(data),
        recommendations: generateOperationalRecommendations(data)
      });
    }

    if (method === "GET" && path === "/operations/summary") {
      const text = await generateOperationalSummary({
        data,
        role: "Organizer",
        language: event.queryStringParameters?.language ?? "English"
      });

      return response(200, {
        summary: summarizeCrowdIssues(data),
        text
      });
    }

    if (path === "/operations/announcement") {
      if (method !== "POST") return methodNotAllowed();
      const validation = validateBody(announcementSchema, event);
      if (!validation.ok) return validation.response;

      const announcement = await generateAnnouncement({
        ...validation.data,
        data
      });

      return response(200, { announcement });
    }

    if (method === "GET" && path === "/transport/options") {
      return response(200, { options: data.transportOptions });
    }

    if (path === "/transport/recommendations") {
      if (method !== "POST") return methodNotAllowed();
      const validation = validateBody(transportRecommendationSchema, event);
      if (!validation.ok) return validation.response;

      return response(200, { recommendations: recommendTransport(validation.data, data) });
    }

    if (method === "GET" && path === "/sustainability/recommendations") {
      return response(200, getSustainabilityRecommendations(data));
    }

    if (path === "/emergency/alert") {
      if (method !== "POST") return methodNotAllowed();
      const validation = validateBody(emergencyAlertSchema, event);
      if (!validation.ok) return validation.response;

      const guidance = buildEmergencyGuidance({
        message: validation.data.message,
        userLocation: validation.data.userLocation,
        data
      });

      return response(200, {
        detected: detectEmergencyIntent(validation.data.message),
        alertId: `demo-alert-${Date.now()}`,
        guidance
      });
    }

    return response(404, { error: "Endpoint not found" });
  } catch {
    return response(500, { error: "Unexpected serverless API error" });
  }
}
