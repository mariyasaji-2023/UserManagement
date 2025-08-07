const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
} = require('../controllers/userController');

const {
  createUserValidation,
  updateUserValidation
} = require('../middleware/validation');

// @route   GET /api/users
// @desc    Get all users with optional filtering and pagination
// @access  Public
router.get('/', getAllUsers);

// @route   GET /api/users/:id
// @desc    Get single user by ID
// @access  Public
router.get('/:id', getUserById);

// @route   POST /api/users
// @desc    Create a new user
// @access  Public
router.post('/', createUserValidation, createUser);

// @route   PUT /api/users/:id
// @desc    Update user by ID
// @access  Public
router.put('/:id', updateUserValidation, updateUser);

// @route   DELETE /api/users/:id
// @desc    Delete user by ID
// @access  Public
router.delete('/:id', deleteUser);

module.exports = router;