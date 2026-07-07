import { Router } from "express";
import { getBootstrapData } from "../controllers/dataController.js";

export const dataRouter = Router();

dataRouter.get("/bootstrap", getBootstrapData);
