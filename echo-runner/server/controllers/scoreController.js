// Score Controller
const Score = require('../models/Score');

const submitScore = async (req, res) => {
  try {
    const { name, score, wave, date } = req.body;
    
    if (!name || score === undefined || wave === undefined) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    const newScore = Score.create(name, score, wave, date);
    
    res.status(201).json({
      message: 'Score submitted successfully',
      score: newScore
    });
  } catch (error) {
    console.error('Error submitting score:', error);
    res.status(500).json({ error: 'Failed to submit score' });
  }
};

const getScores = async (req, res) => {
  try {
    const scores = Score.getTopScores(10);
    res.json(scores);
  } catch (error) {
    console.error('Error getting scores:', error);
    res.status(500).json({ error: 'Failed to get scores' });
  }
};

module.exports = {
  submitScore,
  getScores
};
