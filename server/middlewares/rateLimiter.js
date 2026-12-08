import rateLimit from 'express-rate-limit';

export const aiRateLimiter = rateLimit({

    windowMs: 1 * 60 * 1000,

    max: 5,

    message: {
        success: false,
        message: "Too many requests. Please try again later."
    },

    standardHeaders: true,

    legacyHeaders: false

});