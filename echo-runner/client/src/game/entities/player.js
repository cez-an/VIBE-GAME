// Player Entity
import { Physics, GROUND_Y } from '../engine/physics.js';

class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.width = 48;
    this.height = 48;
    
    // Stats
    this.maxHealth = 100;
    this.health = 100;
    this.speed = 300; // pixels per second
    this.jumpForce = -500;
    
    // State
    this.onGround = false;
    this.facingRight = true;
    this.shooting = false;
    this.charging = false;
    
    // Jumping
    this.jumpCooldown = 0;
    this.jumpCooldownMax = 0.1; // seconds
    
    // Shooting
    this.shootCooldown = 0;
    this.shootCooldownMax = 0.2; // seconds
    
    // Vibe Pulse
    this.chargeTime = 0;
    this.chargeTimeMax = 2.0; // seconds to fully charge
    this.pulseReady = false;
    
    // Score
    this.score = 0;
    this.xp = 0;
  }

  update(deltaTime, input) {
    // Movement
    if (input.isLeft()) {
      this.vx = -this.speed;
      this.facingRight = false;
    } else if (input.isRight()) {
      this.vx = this.speed;
      this.facingRight = true;
    } else {
      this.vx = 0;
    }

    // Jumping (only W and Up Arrow, not Space to avoid conflict with shooting)
    const jumpPressed = input.isKeyDown('w') || input.isKeyDown('arrowup');
    if (jumpPressed && this.onGround && !this.charging && this.jumpCooldown <= 0) {
      this.vy = this.jumpForce;
      this.onGround = false;
      this.jumpCooldown = this.jumpCooldownMax;
    }

    // Shooting / Charging
    this.shooting = false;
    
    if (input.isShoot()) {
      // Holding space - charging
      this.chargeTime += deltaTime;
      
      if (this.chargeTime >= this.chargeTimeMax) {
        this.pulseReady = true;
        this.charging = true;
      } else {
        this.charging = true;
      }
    } else if (input.isKeyReleased(' ')) {
      // Just released space
      if (this.pulseReady) {
        // Pulse was fully charged - it will be released by releasePulse()
        // Don't shoot a normal projectile
      } else if (this.chargeTime > 0) {
        // Quick tap - normal shot
        if (this.shootCooldown <= 0) {
          this.shooting = true;
          this.shootCooldown = this.shootCooldownMax;
        }
      }
      
      this.chargeTime = 0;
      this.charging = false;
    } else {
      // Not holding space and didn't just release
      this.chargeTime = 0;
      this.charging = false;
    }

    // Update cooldowns
    if (this.shootCooldown > 0) {
      this.shootCooldown -= deltaTime;
    }
    if (this.jumpCooldown > 0) {
      this.jumpCooldown -= deltaTime;
    }

    // Physics
    Physics.applyGravity(this, deltaTime);
    Physics.updatePosition(this, deltaTime);
    Physics.clampVelocity(this);

    // Check ground
    if (this.y >= GROUND_Y) {
      this.y = GROUND_Y;
      this.vy = 0;
      this.onGround = true;
    } else {
      this.onGround = false;
    }

    // Bounds
    if (this.x < 0) this.x = 0;
    if (this.x > 1280 - this.width) this.x = 1280 - this.width;
  }

  takeDamage(amount) {
    console.log('Player taking damage:', amount, 'current health:', this.health);
    this.health -= amount;
    if (this.health < 0) this.health = 0;
    if (this.health === 0) {
      console.log('Player health reached 0!');
    }
  }

  heal(amount) {
    this.health += amount;
    if (this.health > this.maxHealth) this.health = this.maxHealth;
  }

  addScore(points) {
    this.score += points;
  }

  addXP(amount) {
    this.xp += amount;
    this.score += amount * 10;
  }

  releasePulse() {
    if (this.pulseReady) {
      this.pulseReady = false;
      this.chargeTime = 0;
      this.charging = false;
      return true;
    }
    return false;
  }

  isDead() {
    return this.health <= 0;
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

export default Player;
