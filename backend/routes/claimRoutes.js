const express = require('express');
const router = express.Router();
const { createClaim, getClaimsByItem } = require('../controllers/claimController');

// @route   POST /api/claims
router.post('/', createClaim);

// @route   GET /api/claims/item/:itemId
router.get('/item/:itemId', getClaimsByItem);

module.exports = router;
