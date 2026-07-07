import dotenv from "dotenv";
import express from "express";
import { assistantRouter } from "./routes/assistantRoutes.js";
import { dataRouter } from "./routes/dataRoutes.js";
import { emergencyRouter } from "./routes/emergencyRoutes.js";
import { navigationRouter } from "./routes/navigationRoutes.js";
import { operationsRouter } from "./routes/operationsRoutes.js";
import { sustainabilityRouter } from "./routes/sustainabilityRoutes.js";
import { transportRouter } from "./routes/transportRoutes.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import { applySecurityMiddleware } from "./middleware/security.js";

dotenv.config();

export function createApp() {
  const app = express();

  applySecurityMiddleware(app);

  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      app: "StadiumPulse AI",
      aiMode: process.env.AI_MODE ?? "MOCK_AI"
    });
  });

  app.use("/api/assistant", assistantRouter);
  app.use("/api/navigation", navigationRouter);
  app.use("/api/operations", operationsRouter);
  app.use("/api/transport", transportRouter);
  app.use("/api/sustainability", sustainabilityRouter);
  app.use("/api/emergency", emergencyRouter);
  app.use("/api/data", dataRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
