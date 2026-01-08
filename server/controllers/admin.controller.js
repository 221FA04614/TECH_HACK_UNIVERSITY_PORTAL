const User = require('../models/User.js');
const Course = require('../models/Course.js');

// @desc    Get all users (students and professors)
// @route   GET /api/admin/users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: { $ne: 'admin' } })
      .select('-password -resetOTP -resetOTPExpiry')
      .sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create a new user (professor or student)
// @route   POST /api/admin/users
const createUser = async (req, res) => {
  try {
    const { name, email, password, role, department, studentId, professorId } = req.body;

    if (await User.findOne({ email })) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }

    // Build the user data object conditionally to avoid saving empty strings
    const userData = { name, email, password, role, department };
    if (role === 'student' && studentId) {
      userData.studentId = studentId;
    }
    if (role === 'professor' && professorId) {
      userData.professorId = professorId;
    }

    const user = new User(userData);
    await user.save();

    res.status(201).json({
      message: 'User created successfully',
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      }
    });
  } catch (error) {
    // This will catch other validation errors, like a duplicate studentId
    if (error.code === 11000) {
        return res.status(400).json({ message: 'A user with that ID already exists.' });
    }
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update a user
// @route   PUT /api/admin/users/:id
const updateUser = async (req, res) => {
  try {
    const { name, email, department, studentId, professorId } = req.body;
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { name, email, department, studentId, professorId },
      { new: true, runValidators: true }
    ).select('-password -resetOTP -resetOTPExpiry');

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'User updated successfully', user: updatedUser });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete a user
// @route   DELETE /api/admin/users/:id
const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    // Note: You might want to also un-enroll the user from courses or delete their grades here.
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get dashboard stats
// @route   GET /api/admin/stats
const getDashboardStats = async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalProfessors = await User.countDocuments({ role: 'professor' });
    const totalCourses = await Course.countDocuments();

    res.json({ totalStudents, totalProfessors, totalCourses });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getAllUsers,
  createUser,
  updateUser,
  deleteUser,
  getDashboardStats,
};