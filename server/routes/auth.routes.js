const express = require('express');
const router = express.Router();
const {
  loginUser,
  forgotPassword,
  verifyOTP,
  resetPassword,
  getCurrentUser
} = require('../controllers/auth.controller.js');
const { protectRoute } = require('../middleware/auth.middleware.js');

// Public routes
router.post('/login', loginUser);
router.post('/forgot-password', forgotPassword);
router.post('/verify-otp', verifyOTP);
router.post('/reset-password', resetPassword);

// Protected route
router.get('/me', protectRoute, getCurrentUser);

module.exports = router;