// Game State Management using Zustand
import { create } from 'zustand';

const useGameStore = create((set, get) => ({
  // Game state
  gameState: 'menu', // 'menu' | 'story' | 'tutorial' | 'playing' | 'paused' | 'gameover' | 'victory'
  
  // Player data
  player: null,
  echo: null,
  
  // Entities
  enemies: [],
  projectiles: [],
  vibePulses: [],
  xpOrbs: [],
  
  // Beat system
  beatCount: 0,
  currentWave: 1,
  waveEnemiesRemaining: 0,
  
  // Score
  playerName: '',
  finalScore: 0,
  
  // Actions
  setGameState: (state) => set({ gameState: state }),
  
  setPlayer: (player) => set({ player }),
  setEcho: (echo) => set({ echo }),
  
  addEnemy: (enemy) => set((state) => ({ 
    enemies: [...state.enemies, enemy],
    waveEnemiesRemaining: state.waveEnemiesRemaining + 1
  })),
  
  removeEnemy: (enemy) => set((state) => ({
    enemies: state.enemies.filter(e => e !== enemy),
    waveEnemiesRemaining: Math.max(0, state.waveEnemiesRemaining - 1)
  })),
  
  setEnemies: (enemies) => set({ 
    enemies,
    waveEnemiesRemaining: enemies.length
  }),
  
  addProjectile: (projectile) => set((state) => ({
    projectiles: [...state.projectiles, projectile]
  })),
  
  removeProjectile: (projectile) => set((state) => ({
    projectiles: state.projectiles.filter(p => p !== projectile)
  })),
  
  setProjectiles: (projectiles) => set({ projectiles }),
  
  addVibePulse: (pulse) => set((state) => ({
    vibePulses: [...state.vibePulses, pulse]
  })),
  
  removeVibePulse: (pulse) => set((state) => ({
    vibePulses: state.vibePulses.filter(p => p !== pulse)
  })),
  
  setVibePulses: (pulses) => set({ vibePulses: pulses }),
  
  addXPOrb: (orb) => set((state) => ({
    xpOrbs: [...state.xpOrbs, orb]
  })),
  
  removeXPOrb: (orb) => set((state) => ({
    xpOrbs: state.xpOrbs.filter(o => o !== orb)
  })),
  
  setXPOrbs: (orbs) => set({ xpOrbs: orbs }),
  
  incrementBeat: () => set((state) => ({ beatCount: state.beatCount + 1 })),
  
  setWave: (wave) => set({ currentWave: wave }),
  
  nextWave: () => set((state) => ({ currentWave: state.currentWave + 1 })),
  
  setPlayerName: (name) => set({ playerName: name }),
  
  setFinalScore: (score) => set({ finalScore: score }),
  
  resetGame: () => set({
    player: null,
    echo: null,
    enemies: [],
    projectiles: [],
    vibePulses: [],
    xpOrbs: [],
    beatCount: 0,
    currentWave: 1,
    waveEnemiesRemaining: 0,
    finalScore: 0
  })
}));

export default useGameStore;
