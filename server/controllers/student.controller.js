const Course = require('../models/Course.js');
const Grade = require('../models/Grade.js');
const Material = require('../models/Material.js');

// @desc    Get all courses a student is enrolled in
// @route   GET /api/student/courses
const getEnrolledCourses = async (req, res) => {
  try {
    const courses = await Course.find({ students: req.user._id })
      .populate('professor', 'name email')
      .sort({ createdAt: -1 });
    res.json(courses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get all grades for the logged-in student
// @route   GET /api/student/grades
const getStudentGrades = async (req, res) => {
  try {
    const grades = await Grade.find({ student: req.user._id })
      .populate('course', 'name code')
      .populate('professor', 'name')
      .sort({ createdAt: -1 });
    res.json(grades);
  } catch (error) { // <-- The opening brace { was missing here
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get all materials for a student's enrolled courses
// @route   GET /api/student/materials
const getStudyMaterials = async (req, res) => {
  try {
    const studentCourses = await Course.find({ students: req.user._id }).select('_id');
    const courseIds = studentCourses.map(course => course._id);

    const materials = await Material.find({ course: { $in: courseIds } })
      .populate('course', 'name code')
      .populate('professor', 'name')
      .sort({ createdAt: -1 });

    res.json(materials);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getEnrolledCourses,
  getStudentGrades,
  getStudyMaterials,
};