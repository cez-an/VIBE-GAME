// Score Model - JSON file storage
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const SCORES_FILE = path.join(__dirname, '../data/scores.json');

// Ensure data directory and file exist
const initScoresFile = () => {
  const dir = path.dirname(SCORES_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(SCORES_FILE)) {
    fs.writeFileSync(SCORES_FILE, JSON.stringify([], null, 2));
  }
};

// Read scores from file
const readScores = () => {
  initScoresFile();
  const data = fs.readFileSync(SCORES_FILE, 'utf8');
  return JSON.parse(data);
};

// Write scores to file
const writeScores = (scores) => {
  fs.writeFileSync(SCORES_FILE, JSON.stringify(scores, null, 2));
};

// Create a new score
const create = (name, score, wave, date) => {
  const scores = readScores();
  
  const newScore = {
    id: uuidv4(),
    name: name.trim(),
    score: parseInt(score),
    wave: parseInt(wave),
    date: date || new Date().toISOString()
  };
  
  scores.push(newScore);
  writeScores(scores);
  
  return newScore;
};

// Get top scores
const getTopScores = (limit = 10) => {
  const scores = readScores();
  
  // Sort by score descending
  scores.sort((a, b) => b.score - a.score);
  
  return scores.slice(0, limit);
};

module.exports = {
  create,
  getTopScores
};
