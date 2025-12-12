// Score Routes
const express = require('express');
const router = express.Router();
const scoreController = require('../controllers/scoreController');

// POST /api/score - Submit a new score
router.post('/score', scoreController.submitScore);

// GET /api/scores - Get leaderboard
router.get('/scores', scoreController.getScores);

module.exports = router;
