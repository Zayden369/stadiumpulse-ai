import { Router } from "express";
import { chat } from "../controllers/assistantController.js";
import { chatRateLimiter } from "../middleware/rateLimit.js";
import { chatSchema, validateBody } from "../validators/requestValidators.js";

export const assistantRouter = Router();

assistantRouter.post("/chat", chatRateLimiter, validateBody(chatSchema), chat);
