import { Router } from "express";
import { simulateEmergencyAlert } from "../controllers/emergencyController.js";
import { emergencyAlertSchema, validateBody } from "../validators/requestValidators.js";

export const emergencyRouter = Router();

emergencyRouter.post("/alert", validateBody(emergencyAlertSchema), simulateEmergencyAlert);
