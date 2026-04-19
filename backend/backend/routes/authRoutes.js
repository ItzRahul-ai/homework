const express = require('express');
const router = express.Router();
const { signup, verifyOtp, login, getProfile, updateProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// POST /api/auth/signup
router.post('/signup', signup);

// POST /api/auth/verify-otp
router.post('/verify-otp', verifyOtp);

// POST /api/auth/login
router.post('/login', login);

// GET /api/auth/profile (protected)
router.get('/profile', protect, getProfile);

// PUT /api/auth/profile (protected)
router.put('/profile', protect, updateProfile);

module.exports = router;
