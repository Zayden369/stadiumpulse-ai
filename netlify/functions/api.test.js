import { describe, expect, it } from "vitest";
import { handler } from "./api.js";

function event(path, { method = "GET", body, rawUrl } = {}) {
  return {
    httpMethod: method,
    path,
    rawUrl: rawUrl ?? `https://demo.netlify.app${path}`,
    headers: {
      "x-nf-client-connection-ip": "test-client"
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    isBase64Encoded: false,
    queryStringParameters: {}
  };
}

async function jsonResponse(path, options) {
  const result = await handler(event(path, options));
  return {
    ...result,
    json: result.body ? JSON.parse(result.body) : undefined
  };
}

describe("Netlify API function", () => {
  it("serves bootstrap data through the deployed /api path", async () => {
    const result = await jsonResponse("/api/data/bootstrap");

    expect(result.statusCode).toBe(200);
    expect(result.json.zones.length).toBeGreaterThan(0);
    expect(result.json.transportOptions.length).toBeGreaterThan(0);
  });

  it("serves health checks through the direct function path", async () => {
    const result = await jsonResponse("/.netlify/functions/api/health");

    expect(result.statusCode).toBe(200);
    expect(result.json.runtime).toBe("netlify-functions");
  });

  it("handles assistant chat without the Express server", async () => {
    const result = await jsonResponse("/api/assistant/chat", {
      method: "POST",
      body: {
        role: "Fan",
        language: "English",
        message: "How do I get to Gate B?",
        userLocation: "Gate A"
      }
    });

    expect(result.statusCode).toBe(200);
    expect(result.json.type).toBe("navigation");
    expect(result.json.text).toMatch(/Gate B/);
  });

  it("validates serverless request bodies", async () => {
    const result = await jsonResponse("/api/transport/recommendations", {
      method: "POST",
      body: {
        accessibilityMode: "yes"
      }
    });

    expect(result.statusCode).toBe(400);
    expect(result.json.error).toBe("Invalid request body");
  });
});
