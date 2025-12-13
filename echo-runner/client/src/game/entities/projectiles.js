// Projectile System
class Projectile {
  constructor(x, y, vx, vy, owner = 'player') {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.owner = owner; // 'player', 'echo', or 'enemy'
    this.damage = owner === 'enemy' ? 15 : 20;
    this.speed = owner === 'enemy' ? 300 : 400;
    this.radius = 8;
    this.active = true;
    this.lifetime = 0;
    this.maxLifetime = 3; // seconds
  }

  update(deltaTime) {
    this.x += this.vx * deltaTime;
    this.y += this.vy * deltaTime;
    
    this.lifetime += deltaTime;
    
    // Deactivate if out of bounds or too old
    if (this.x < -50 || this.x > 1330 || this.y < -50 || this.y > 770 || this.lifetime > this.maxLifetime) {
      this.active = false;
    }
  }

  getBounds() {
    return {
      x: this.x - this.radius,
      y: this.y - this.radius,
      width: this.radius * 2,
      height: this.radius * 2,
      radius: this.radius
    };
  }

  isActive() {
    return this.active;
  }

  deactivate() {
    this.active = false;
  }
}

// Vibe Pulse - Radial blast attack
class VibePulse {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 0;
    this.maxRadius = 200;
    this.expandSpeed = 800; // pixels per second
    this.damage = 50;
    this.active = true;
    this.hitEnemies = new Set(); // Track which enemies have been hit
  }

  update(deltaTime) {
    this.radius += this.expandSpeed * deltaTime;
    
    if (this.radius >= this.maxRadius) {
      this.active = false;
    }
  }

  getBounds() {
    return {
      x: this.x,
      y: this.y,
      radius: this.radius
    };
  }

  isActive() {
    return this.active;
  }

  hasHit(enemyId) {
    return this.hitEnemies.has(enemyId);
  }

  markHit(enemyId) {
    this.hitEnemies.add(enemyId);
  }
}

// XP Orb - Collectible dropped by enemies
class XPOrb {
  constructor(x, y, value = 1) {
    this.x = x;
    this.y = y;
    this.value = value;
    this.radius = 12;
    this.active = true;
    this.lifetime = 0;
    this.maxLifetime = 10; // seconds before despawn
    
    // Floating animation
    this.floatOffset = 0;
    this.floatSpeed = 2;
  }

  update(deltaTime) {
    this.lifetime += deltaTime;
    this.floatOffset = Math.sin(this.lifetime * this.floatSpeed) * 5;
    
    if (this.lifetime > this.maxLifetime) {
      this.active = false;
    }
  }

  getBounds() {
    return {
      x: this.x,
      y: this.y + this.floatOffset,
      radius: this.radius
    };
  }

  isActive() {
    return this.active;
  }

  collect() {
    this.active = false;
    return this.value;
  }
}

// Health Pack - Collectible that restores player health
class HealthPack {
  constructor(x, y, healAmount = 25) {
    this.x = x;
    this.y = y;
    this.healAmount = healAmount;
    this.radius = 12;
    this.active = true;
    this.lifetime = 0;
    this.maxLifetime = 10; // seconds before despawn
    
    // Floating animation
    this.floatOffset = 0;
    this.floatSpeed = 2;
  }

  update(deltaTime) {
    this.lifetime += deltaTime;
    this.floatOffset = Math.sin(this.lifetime * this.floatSpeed) * 5;
    
    if (this.lifetime > this.maxLifetime) {
      this.active = false;
    }
  }

  getBounds() {
    return {
      x: this.x,
      y: this.y + this.floatOffset,
      radius: this.radius
    };
  }

  isActive() {
    return this.active;
  }

  collect() {
    this.active = false;
    return this.healAmount;
  }
}

export { Projectile, VibePulse, XPOrb, HealthPack };
