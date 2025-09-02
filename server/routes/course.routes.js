const express = require('express');
const router = express.Router();
const { createCourse, getAllCourses } = require('../controllers/course.controller.js');
const { protectRoute, authorize } = require('../middleware/auth.middleware.js');

// All course management routes are protected and for admins only
router.use(protectRoute, authorize('admin'));

router.route('/').post(createCourse).get(getAllCourses);

module.exports = router;