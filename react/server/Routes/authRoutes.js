import { verify } from '../middlewares/verify.js';
import express from 'express';

import {
    register,
    login,
    logout
} from '../Controller/authController.js';

const router = express.Router();

// Registration API
router.post('/register', register);

// Login API
router.post('/login', login);

// Logout API
router.post('/logout', logout);
// Get currently logged-in user
router.get('/me', verify, (req, res) => {
    res.status(200).json({
        message: 'User authenticated successfully',
        user: req.user
    });
});

export default router;
