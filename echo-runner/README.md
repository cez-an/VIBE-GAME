# Echo Runner: The Rhythm of Time

A fully playable 2D rhythm-based shooting game with time-echo mechanics, built with React + Node.js.

## 🎮 Game Features

- **Echo Mechanic**: Your actions are replayed by a ghost clone after 1 second
- **Beat-Synchronized Gameplay**: Enemies move and attack in rhythm (120 BPM)
- **Three Enemy Types**:
  - Beat Walker: Moves toward you on each beat
  - Pulse Shooter: Fires projectiles every 2 beats
  - Tempo Charger: Charges at you every 4 beats
- **Vibe Pulse Ultimate**: Hold space for 2 seconds to unleash a devastating radial blast
- **Neon Synthwave Aesthetic**: Vibrant purple, cyan, and pink visuals with glow effects
- **Progressive Waves**: 3 waves of increasing difficulty
- **Score System**: Collect XP orbs and submit your high score

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm

### Installation

1. **Install Frontend Dependencies**
```bash
cd client
npm install
```

2. **Install Backend Dependencies**
```bash
cd ../server
npm install
```

### Running the Game

1. **Start the Backend Server** (in one terminal)
```bash
cd server
npm start
```
Server will run on http://localhost:3001

2. **Start the Frontend** (in another terminal)
```bash
cd client
npm run dev
```
Game will open at http://localhost:5173

## 🎯 How to Play

### Controls
- **Move**: Arrow Keys (Left/Right) or A/D
- **Jump**: W or Up Arrow
- **Shoot**: Tap Space
- **Vibe Pulse**: Hold Space for 2 seconds, then release

### Objective
- Survive 3 waves of beat-synchronized enemies
- Use your echo clone strategically to double your firepower
- Collect XP orbs dropped by defeated enemies
- Achieve the highest score possible

### Tips
- Your echo appears 1 second after you, copying all your movements
- Enemies move in rhythm - learn the beat to predict their actions
- Save your Vibe Pulse for when you're overwhelmed
- The Vibe Pulse destroys enemy projectiles too!

## 🛠 Tech Stack

### Frontend
- React 18
- Vite
- Zustand (State Management)
- Framer Motion (UI Animations)
- Canvas API (Game Rendering)

### Backend
- Node.js
- Express
- JSON File Storage

## 📁 Project Structure

```
echo-runner/
├── client/                 # Frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── UI/        # Menu, HUD, screens
│   │   │   └── CanvasRenderer.jsx
│   │   ├── game/          # Game engine
│   │   │   ├── engine/    # Core systems
│   │   │   ├── entities/  # Player, enemies, etc.
│   │   │   ├── effects/   # Particles, screen shake
│   │   │   └── audio/     # Audio manager
│   │   ├── assets/        # Sprites, sounds, backgrounds
│   │   ├── store/         # Zustand state
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── server/                # Backend
    ├── routes/            # API routes
    ├── controllers/       # Business logic
    ├── models/            # Data models
    ├── data/              # JSON storage
    ├── index.js
    └── package.json
```

## 🎨 Game Systems

### Echo Recorder
- Circular buffer storing 60 frames (1 second at 60 FPS)
- Records player position, velocity, and actions
- Echo entity replays these actions with 1-second delay

### Beat Engine
- 120 BPM metronome using high-precision timing
- Emits events: `beat`, `half-beat`, `measure`
- Enemy AI subscribes to beat events

### Collision System
- AABB collision for entities
- Circle collision for projectiles
- Spatial optimization for performance

### Wave System
- Wave 1: 5 Beat Walkers
- Wave 2: 3 Beat Walkers + 2 Pulse Shooters
- Wave 3: Mixed enemies + Mini-boss Tempo Charger (200 HP)

## 🎵 Audio Notes

Audio files are placeholders. To add sound:
1. Place audio files in `client/src/assets/sounds/`
2. Update `audioManager.js` to load them
3. Recommended: 120 BPM background music loop

## 🏆 Leaderboard

Scores are stored in `server/data/scores.json` and persist between sessions.

## 🐛 Troubleshooting

**Game won't start?**
- Make sure both frontend and backend servers are running
- Check that ports 3001 (backend) and 5173 (frontend) are available

**No sound?**
- Audio files need to be sourced separately (see Audio Notes)

**Performance issues?**
- Close other browser tabs
- Reduce particle effects in `particles.js`

## 📝 License

This project was created as a demonstration of game development with React and Node.js.

## 🎮 Enjoy the Game!

Find the First Beat and restore the timeline!
