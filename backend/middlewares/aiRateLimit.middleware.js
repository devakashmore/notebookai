import { rateLimit } from "express-rate-limit";

export const aiRateLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    limit: 5, // Maximum 5 requests

    standardHeaders: "draft-8",
    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many AI requests. You can generate only 5 summaries per minute. Please try again later.",
    },

    statusCode: 429,
});