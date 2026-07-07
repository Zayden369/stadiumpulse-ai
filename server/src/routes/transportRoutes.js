import { Router } from "express";
import { createTransportRecommendation, listTransportOptions } from "../controllers/transportController.js";
import { transportRecommendationSchema, validateBody } from "../validators/requestValidators.js";

export const transportRouter = Router();

transportRouter.get("/options", listTransportOptions);
transportRouter.post("/recommendations", validateBody(transportRecommendationSchema), createTransportRecommendation);
