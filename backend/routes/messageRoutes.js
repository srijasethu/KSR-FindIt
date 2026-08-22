const express = require('express');
const router = express.Router();
const { getMessages, sendMessage } = require('../controllers/messageController');

// @route   GET /api/messages
router.get('/', getMessages);

// @route   POST /api/messages
router.post('/', sendMessage);

module.exports = router;
