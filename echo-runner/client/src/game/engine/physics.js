// Physics Engine - Handles movement, gravity, and basic physics
const GRAVITY = 1200; // pixels per second squared
const GROUND_Y = 600; // Ground level

class Physics {
  static applyGravity(entity, deltaTime) {
    if (entity.y < GROUND_Y) {
      entity.vy += GRAVITY * deltaTime;
    }
  }

  static updatePosition(entity, deltaTime) {
    entity.x += entity.vx * deltaTime;
    entity.y += entity.vy * deltaTime;
  }

  static applyFriction(entity, friction = 0.85) {
    entity.vx *= friction;
  }

  static clampVelocity(entity, maxVx = 500, maxVy = 1000) {
    entity.vx = Math.max(-maxVx, Math.min(maxVx, entity.vx));
    entity.vy = Math.max(-maxVy, Math.min(maxVy, entity.vy));
  }

  static isGrounded(entity) {
    return entity.y >= GROUND_Y;
  }

  static checkBounds(entity, width, height) {
    // Keep entity within screen bounds
    if (entity.x < 0) entity.x = 0;
    if (entity.x > width) entity.x = width;
    if (entity.y > height) entity.y = height;
  }
}

export { Physics, GRAVITY, GROUND_Y };
