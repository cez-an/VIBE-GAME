// Screen Shake Effect
class ScreenShake {
  constructor() {
    this.intensity = 0;
    this.duration = 0;
    this.elapsed = 0;
    this.offsetX = 0;
    this.offsetY = 0;
  }

  shake(intensity = 10, duration = 0.3) {
    this.intensity = intensity;
    this.duration = duration;
    this.elapsed = 0;
  }

  update(deltaTime) {
    if (this.elapsed < this.duration) {
      this.elapsed += deltaTime;
      
      // Calculate shake amount with dampening
      const progress = this.elapsed / this.duration;
      const dampen = 1 - progress;
      const currentIntensity = this.intensity * dampen;
      
      this.offsetX = (Math.random() - 0.5) * currentIntensity * 2;
      this.offsetY = (Math.random() - 0.5) * currentIntensity * 2;
    } else {
      this.offsetX = 0;
      this.offsetY = 0;
    }
  }

  getOffset() {
    return { x: this.offsetX, y: this.offsetY };
  }

  isShaking() {
    return this.elapsed < this.duration;
  }
}

export default ScreenShake;
