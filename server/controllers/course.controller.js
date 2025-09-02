const Course = require('../models/Course.js');
const User = require('../models/User.js');

// @desc    Admin creates a new course
// @route   POST /api/courses
const createCourse = async (req, res) => {
  try {
    const { name, code, professorId, department, credits } = req.body;

    // Check if professor exists
    const professor = await User.findOne({ _id: professorId, role: 'professor' });
    if (!professor) {
      return res.status(404).json({ message: 'Professor not found' });
    }

    const course = await Course.create({
      name,
      code,
      professor: professorId,
      department,
      credits,
    });

    res.status(201).json({ message: 'Course created successfully', course });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Admin gets all courses
// @route   GET /api/courses
const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find({}).populate('professor', 'name').sort({ name: 1 });
    res.json(courses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { createCourse, getAllCourses };