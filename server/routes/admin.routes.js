const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  createUser,
  updateUser,
  deleteUser,
  getDashboardStats
} = require('../controllers/admin.controller.js');
const { protectRoute, authorize } = require('../middleware/auth.middleware.js');

// Protect all routes in this file and authorize only for 'admin'
router.use(protectRoute, authorize('admin'));

// Define routes
router.route('/users').get(getAllUsers).post(createUser);
router.route('/users/:id').put(updateUser).delete(deleteUser);
router.get('/stats', getDashboardStats);

module.exports = router;