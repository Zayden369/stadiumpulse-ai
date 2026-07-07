import { Router } from "express";
import { createRouteRecommendation, getNearestRestroom, listZones } from "../controllers/navigationController.js";
import { routeSchema, validateBody } from "../validators/requestValidators.js";

export const navigationRouter = Router();

navigationRouter.get("/zones", listZones);
navigationRouter.get("/nearest-restroom", getNearestRestroom);
navigationRouter.post("/routes", validateBody(routeSchema), createRouteRecommendation);
