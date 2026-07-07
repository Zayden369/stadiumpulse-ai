import { Router } from "express";
import { getSustainability } from "../controllers/sustainabilityController.js";

export const sustainabilityRouter = Router();

sustainabilityRouter.get("/recommendations", getSustainability);
