const express = require('express');
const router = express.Router();
const { getUserProfile, updateUserProfile } = require('../controllers/userController');

// @route   GET /api/users/profile
router.get('/profile', getUserProfile);

// @route   PUT /api/users/profile
router.put('/profile', updateUserProfile);

module.exports = router;
