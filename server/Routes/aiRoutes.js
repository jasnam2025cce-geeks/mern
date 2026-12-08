import express from 'express';

import {
    testAI,
    summarizeTask
} from '../Controller/aiController.js';

import { aiRateLimiter } from '../middlewares/rateLimiter.js';

const router = express.Router();

// Test AI API
router.get('/test', testAI);

// Generate AI Summary (Rate Limited)
router.post('/summarize', aiRateLimiter, summarizeTask);

export default router;