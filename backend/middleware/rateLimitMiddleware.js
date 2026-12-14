import rateLimit from "express-rate-limit";

export const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 20, // limit each IP to 20 auth requests per window
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: "Too many authentication attempts. Please try again in 15 minutes."
    }
});

export const createUrlLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 60, // limit each IP to 60 short URLs per hour
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: "Too many short URLs created. Please try again later."
    }
});