import { Router } from "express";
import { createAnnouncement, getCrowdMetrics, getOperationsSummary } from "../controllers/operationsController.js";
import { announcementSchema, validateBody } from "../validators/requestValidators.js";

export const operationsRouter = Router();

operationsRouter.get("/crowd", getCrowdMetrics);
operationsRouter.get("/summary", getOperationsSummary);
operationsRouter.post("/announcement", validateBody(announcementSchema), createAnnouncement);
