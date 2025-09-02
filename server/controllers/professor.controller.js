const Course = require('../models/Course.js');
const Grade = require('../models/Grade.js');
const Material = require('../models/Material.js');

// @desc    Get all courses for the logged-in professor
// @route   GET /api/professor/courses
const getProfessorCourses = async (req, res) => {
  try {
    const courses = await Course.find({ professor: req.user._id })
      .populate('students', 'name email studentId')
      .sort({ createdAt: -1 });
    res.json(courses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Upload or update a grade for a student
// @route   POST /api/professor/grades
const uploadOrUpdateGrade = async (req, res) => {
  try {
    const { studentId, courseId, grade, points, semester } = req.body;
    const professorId = req.user._id;

    const course = await Course.findOne({ _id: courseId, professor: professorId });
    if (!course) {
      return res.status(403).json({ message: 'Access denied. You do not teach this course.' });
    }

    const existingGrade = await Grade.findOne({ student: studentId, course: courseId, semester });

    if (existingGrade) {
      existingGrade.grade = grade;
      existingGrade.points = points;
      const updatedGrade = await existingGrade.save();
      return res.json({ message: 'Grade updated successfully', grade: updatedGrade });
    } else {
      const newGrade = await Grade.create({ student: studentId, course: courseId, professor: professorId, grade, points, semester });
      return res.status(201).json({ message: 'Grade uploaded successfully', grade: newGrade });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get all grades for a specific course
// @route   GET /api/professor/courses/:courseId/grades
const getCourseGrades = async (req, res) => {
  try {
    const { courseId } = req.params;
    const course = await Course.findOne({ _id: courseId, professor: req.user._id });
    if (!course) {
      return res.status(403).json({ message: 'Access denied to this course' });
    }

    const grades = await Grade.find({ course: courseId }).populate('student', 'name email studentId').sort({ createdAt: -1 });
    res.json(grades);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Upload study material for a course
// @route   POST /api/professor/materials
const uploadMaterial = async (req, res) => {
  try {
    const { title, description, courseId, fileUrl, type } = req.body;

    const course = await Course.findOne({ _id: courseId, professor: req.user._id });
    if (!course) {
      return res.status(403).json({ message: 'Access denied to this course' });
    }

    const material = await Material.create({ title, description, course: courseId, professor: req.user._id, fileUrl, type });
    res.status(201).json({ message: 'Material uploaded successfully', material });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getProfessorCourses,
  uploadOrUpdateGrade,
  getCourseGrades,
  uploadMaterial,
};