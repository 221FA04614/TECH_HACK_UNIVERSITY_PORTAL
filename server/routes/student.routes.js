const express = require('express');
const router = express.Router();
const {
  getEnrolledCourses,
  getStudentGrades,
  getStudyMaterials,
} = require('../controllers/student.controller.js');
const { protectRoute, authorize } = require('../middleware/auth.middleware.js');

// Protect all routes and authorize for 'student' role
router.use(protectRoute, authorize('student'));

// Define routes
router.get('/courses', getEnrolledCourses);
router.get('/grades', getStudentGrades);
router.get('/materials', getStudyMaterials);

module.exports = router;