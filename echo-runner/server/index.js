// Backend Server - Express API
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const scoresRouter = require('./routes/scores');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/api', scoresRouter);

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Echo Runner API Server' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
