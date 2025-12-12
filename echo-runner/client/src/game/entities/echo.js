// Echo Entity - Replays player actions from 1 second ago
class Echo {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.vx = 0;
    this.vy = 0;
    this.width = 48;
    this.height = 48;
    
    this.active = false;
    this.shooting = false;
    this.charging = false;
    this.facingRight = true;
    
    this.opacity = 0.4; // 40% opacity
    this.damage = 20; // Same as player projectiles
  }

  update(echoRecorder) {
    const echoFrame = echoRecorder.getEchoFrame();
    
    if (echoFrame) {
      this.active = true;
      this.x = echoFrame.x;
      this.y = echoFrame.y;
      this.vx = echoFrame.vx;
      this.vy = echoFrame.vy;
      this.shooting = echoFrame.shooting;
      this.charging = echoFrame.charging;
      this.facingRight = echoFrame.facingRight;
    } else {
      this.active = false;
    }
  }

  getBounds() {
    return {
      x: this.x,
      y: this.y,
      width: this.width,
      height: this.height
    };
  }

  isActive() {
    return this.active;
  }
}

export default Echo;
