// Level Manager - Handles wave progression and enemy spawning
import { BeatWalker, PulseShooter, TempoCharger } from '../entities/enemies.js';
import { XPOrb, HealthPack } from '../entities/projectiles.js';

class LevelManager {
  constructor() {
    this.currentWave = 0;
    this.waveActive = false;
    this.waveEnemies = [];
    this.spawnQueue = [];
    this.spawnDelay = 0;
  }

  startWave(waveNumber, beatEngine) {
    this.currentWave = waveNumber;
    this.waveActive = true;
    this.waveEnemies = [];
    this.spawnQueue = this.getWaveConfig(waveNumber);
    this.spawnDelay = 0;
  }

  getWaveConfig(waveNumber) {
    const configs = {
      1: [
        { type: 'beatwalker', x: 800, y: 600, delay: 0 },
        { type: 'beatwalker', x: 900, y: 600, delay: 1 },
        { type: 'beatwalker', x: 1000, y: 600, delay: 2 },
        { type: 'beatwalker', x: 700, y: 600, delay: 3 },
        { type: 'beatwalker', x: 1100, y: 600, delay: 4 }
      ],
      2: [
        { type: 'beatwalker', x: 800, y: 600, delay: 0 },
        { type: 'pulseshooter', x: 900, y: 600, delay: 1 },
        { type: 'beatwalker', x: 1000, y: 600, delay: 2 },
        { type: 'pulseshooter', x: 700, y: 600, delay: 3 },
        { type: 'beatwalker', x: 1100, y: 600, delay: 4 }
      ],
      3: [
        { type: 'beatwalker', x: 700, y: 600, delay: 0 },
        { type: 'beatwalker', x: 1100, y: 600, delay: 0.5 },
        { type: 'pulseshooter', x: 800, y: 600, delay: 1 },
        { type: 'pulseshooter', x: 1000, y: 600, delay: 1.5 },
        { type: 'tempocharger', x: 900, y: 600, delay: 3 }
      ]
    };

    return configs[waveNumber] || configs[1];
  }

  update(deltaTime) {
    if (!this.waveActive) return [];

    const newEnemies = [];
    this.spawnDelay += deltaTime;

    // Spawn enemies from queue
    this.spawnQueue = this.spawnQueue.filter(spawn => {
      if (this.spawnDelay >= spawn.delay) {
        const enemy = this.createEnemy(spawn.type, spawn.x, spawn.y);
        newEnemies.push(enemy);
        this.waveEnemies.push(enemy);
        return false;
      }
      return true;
    });

    return newEnemies;
  }

  createEnemy(type, x, y) {
    switch (type) {
      case 'beatwalker':
        return new BeatWalker(x, y);
      case 'pulseshooter':
        return new PulseShooter(x, y);
      case 'tempocharger':
        const charger = new TempoCharger(x, y);
        if (this.currentWave === 3) {
          // Mini-boss version
          charger.health = 200;
          charger.maxHealth = 200;
        }
        return charger;
      default:
        return new BeatWalker(x, y);
    }
  }

  removeEnemy(enemy) {
    this.waveEnemies = this.waveEnemies.filter(e => e !== enemy);
  }

  isWaveComplete() {
    return this.waveActive && this.spawnQueue.length === 0 && this.waveEnemies.length === 0;
  }

  endWave() {
    this.waveActive = false;
  }

  createXPOrbs(x, y, count) {
    const orbs = [];
    for (let i = 0; i < count; i++) {
      const offsetX = (Math.random() - 0.5) * 40;
      const offsetY = (Math.random() - 0.5) * 40;
      orbs.push(new XPOrb(x + offsetX, y + offsetY, 1));
    }
    return orbs;
  }

  createHealthPacks(x, y) {
    const healthPacks = [];
    // 30% chance to drop a health pack
    if (Math.random() < 0.3) {
      const offsetX = (Math.random() - 0.5) * 30;
      const offsetY = (Math.random() - 0.5) * 30;
      healthPacks.push(new HealthPack(x + offsetX, y + offsetY, 25));
    }
    return healthPacks;
  }
}

export default LevelManager;
