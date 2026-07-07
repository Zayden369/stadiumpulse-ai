import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "./app.js";

describe("API validation", () => {
  const app = createApp();

  it("rejects invalid chat request bodies", async () => {
    const response = await request(app).post("/api/assistant/chat").send({
      role: "Mascot",
      message: ""
    });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe("Invalid request body");
  });

  it("accepts valid chat requests and returns safe assistant output", async () => {
    const response = await request(app).post("/api/assistant/chat").send({
      role: "Fan",
      language: "English",
      message: "Where is the nearest restroom?",
      userLocation: "Gate C",
      accessibilityMode: true
    });

    expect(response.status).toBe(200);
    expect(response.body.type).toBe("navigation");
    expect(response.body.text).toMatch(/Restrooms/i);
  });

  it("validates route request payloads", async () => {
    const response = await request(app).post("/api/navigation/routes").send({
      from: "",
      destination: "Metro Exit"
    });

    expect(response.status).toBe(400);
  });

  it("validates transport recommendation payloads", async () => {
    const response = await request(app).post("/api/transport/recommendations").send({
      accessibilityMode: "yes"
    });

    expect(response.status).toBe(400);
  });

  it("sanitizes chat input before assistant handling", async () => {
    const response = await request(app).post("/api/assistant/chat").send({
      role: "Fan",
      language: "English",
      message: "<script>alert('x')</script> Where is the nearest restroom?",
      userLocation: "Gate C"
    });

    expect(response.status).toBe(200);
    expect(response.body.text).not.toContain("<script>");
  });
});
