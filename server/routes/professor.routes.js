const express = require('express');
const router = express.Router();
const {
  getProfessorCourses,
  uploadOrUpdateGrade,
  getCourseGrades,
  uploadMaterial,
} = require('../controllers/professor.controller.js');
const { protectRoute, authorize } = require('../middleware/auth.middleware.js');

// Protect all routes and authorize for 'professor' role
router.use(protectRoute, authorize('professor'));

// Define routes
router.get('/courses', getProfessorCourses);
router.post('/grades', uploadOrUpdateGrade);
router.get('/courses/:courseId/grades', getCourseGrades);
router.post('/materials', uploadMaterial);

module.exports = router;