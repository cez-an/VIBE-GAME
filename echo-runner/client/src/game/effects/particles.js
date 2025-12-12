// Particle System for visual effects
class Particle {
  constructor(x, y, vx, vy, color, size, lifetime) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.color = color;
    this.size = size;
    this.lifetime = lifetime;
    this.maxLifetime = lifetime;
    this.active = true;
  }

  update(deltaTime) {
    this.x += this.vx * deltaTime;
    this.y += this.vy * deltaTime;
    this.lifetime -= deltaTime;
    
    if (this.lifetime <= 0) {
      this.active = false;
    }
  }

  getAlpha() {
    return this.lifetime / this.maxLifetime;
  }
}

class ParticleSystem {
  constructor() {
    this.particles = [];
  }

  // Explosion effect
  createExplosion(x, y, color = '#ff00ff', count = 20) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count;
      const speed = 100 + Math.random() * 100;
      const vx = Math.cos(angle) * speed;
      const vy = Math.sin(angle) * speed;
      const size = 2 + Math.random() * 4;
      const lifetime = 0.5 + Math.random() * 0.5;
      
      this.particles.push(new Particle(x, y, vx, vy, color, size, lifetime));
    }
  }

  // Trail effect for echo
  createTrail(x, y, color = '#00ffff') {
    const vx = (Math.random() - 0.5) * 20;
    const vy = (Math.random() - 0.5) * 20;
    const size = 2 + Math.random() * 3;
    const lifetime = 0.3 + Math.random() * 0.2;
    
    this.particles.push(new Particle(x, y, vx, vy, color, size, lifetime));
  }

  // Vibe Pulse shockwave particles
  createShockwave(x, y, radius, count = 30) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count;
      const px = x + Math.cos(angle) * radius;
      const py = y + Math.sin(angle) * radius;
      const vx = Math.cos(angle) * 50;
      const vy = Math.sin(angle) * 50;
      const size = 3 + Math.random() * 3;
      const lifetime = 0.4 + Math.random() * 0.3;
      
      this.particles.push(new Particle(px, py, vx, vy, '#ffffff', size, lifetime));
    }
  }

  // XP orb sparkles
  createSparkle(x, y) {
    const vx = (Math.random() - 0.5) * 30;
    const vy = (Math.random() - 0.5) * 30;
    const size = 1 + Math.random() * 2;
    const lifetime = 0.5 + Math.random() * 0.3;
    const color = Math.random() > 0.5 ? '#00ff00' : '#ffff00';
    
    this.particles.push(new Particle(x, y, vx, vy, color, size, lifetime));
  }

  update(deltaTime) {
    this.particles.forEach(p => p.update(deltaTime));
    this.particles = this.particles.filter(p => p.active);
  }

  render(ctx) {
    this.particles.forEach(p => {
      ctx.save();
      ctx.globalAlpha = p.getAlpha();
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  clear() {
    this.particles = [];
  }
}

export default ParticleSystem;
