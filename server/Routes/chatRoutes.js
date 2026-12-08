
import express from "express";

import { getMessages } from "../Controller/chatController.js";

const router = express.Router();

// Get previous chat messages
router.get("/messages", getMessages);

export default router;
