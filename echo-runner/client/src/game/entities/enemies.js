// Enemy Classes - Beat-synchronized AI
import { Physics, GROUND_Y } from '../engine/physics.js';

// Base Enemy Class
class Enemy {
  constructor(x, y, type) {
    this.x = x;
    this.y = y;
    this.type = type;
    this.vx = 0;
    this.vy = 0;
    this.width = 48;
    this.height = 48;
    
    this.health = 50;
    this.maxHealth = 50;
    this.damage = 10;
    this.xpDrop = 1;
    
    this.active = true;
    this.onGround = false;
  }

  update(deltaTime) {
    // Apply physics
    Physics.applyGravity(this, deltaTime);
    Physics.updatePosition(this, deltaTime);
    
    if (this.y >= GROUND_Y) {
      this.y = GROUND_Y;
      this.vy = 0;
      this.onGround = true;
    }
  }

  takeDamage(amount) {
    this.health -= amount;
    if (this.health <= 0) {
      this.active = false;
    }
  }

  isDead() {
    return !this.active || this.health <= 0;
  }

  getBounds() {
    return {
      x: this.x,
      y: this.y,
      width: this.width,
      height: this.height
    };
  }
}

// Beat Walker - Moves toward player on each beat
class BeatWalker extends Enemy {
  constructor(x, y) {
    super(x, y, 'beatwalker');
    this.health = 50;
    this.maxHealth = 50;
    this.damage = 10;
    this.xpDrop = 1;
    this.moveDistance = 50;
  }

  onBeat(playerX, playerY) {
    // Move toward player
    const dx = playerX - this.x;
    
    if (Math.abs(dx) > 10) {
      this.x += dx > 0 ? this.moveDistance : -this.moveDistance;
    }
  }
}

// Pulse Shooter - Shoots projectiles every 2 beats
class PulseShooter extends Enemy {
  constructor(x, y) {
    super(x, y, 'pulseshooter');
    this.health = 40;
    this.maxHealth = 40;
    this.damage = 15;
    this.xpDrop = 2;
    this.beatCounter = 0;
    this.shootInterval = 2; // Shoot every 2 beats
  }

  onBeat(playerX, playerY) {
    this.beatCounter++;
    
    if (this.beatCounter >= this.shootInterval) {
      this.beatCounter = 0;
      return { shoot: true, targetX: playerX, targetY: playerY };
    }
    
    return { shoot: false };
  }
}

// Tempo Charger - Charges toward player every 4 beats
class TempoCharger extends Enemy {
  constructor(x, y) {
    super(x, y, 'tempocharger');
    this.health = 80;
    this.maxHealth = 80;
    this.damage = 25;
    this.xpDrop = 3;
    this.width = 64;
    this.height = 64;
    this.beatCounter = 0;
    this.chargeInterval = 4;
    this.charging = false;
    this.chargeSpeed = 600;
    this.chargeDuration = 0;
    this.chargeMaxDuration = 0.5; // seconds
  }

  update(deltaTime) {
    super.update(deltaTime);
    
    if (this.charging) {
      this.chargeDuration += deltaTime;
      
      if (this.chargeDuration >= this.chargeMaxDuration) {
        this.charging = false;
        this.vx = 0;
        this.chargeDuration = 0;
      }
    }
  }

  onBeat(playerX, playerY) {
    this.beatCounter++;
    
    if (this.beatCounter >= this.chargeInterval) {
      this.beatCounter = 0;
      this.charging = true;
      this.chargeDuration = 0;
      
      // Charge toward player
      const dx = playerX - this.x;
      this.vx = dx > 0 ? this.chargeSpeed : -this.chargeSpeed;
    }
  }
}

export { Enemy, BeatWalker, PulseShooter, TempoCharger };
