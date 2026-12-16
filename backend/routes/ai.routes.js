import express from "express";
import { summarizeNote } from "../controller/ai.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { aiRateLimiter } from "../middlewares/aiRateLimit.middleware.js";

const router = express.Router();

router.use(protect);


router.post("/notes/:id/summarize", aiRateLimiter, summarizeNote);

export default router;
