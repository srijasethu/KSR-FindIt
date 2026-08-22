const express = require('express');
const router = express.Router();
const { getItems, getItemById, createItem } = require('../controllers/itemController');

// @route   GET /api/items
router.get('/', getItems);

// @route   GET /api/items/:id
router.get('/:id', getItemById);

// @route   POST /api/items
router.post('/', createItem);

module.exports = router;
