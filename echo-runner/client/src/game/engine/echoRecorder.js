// Echo Recorder - Records and replays player actions with 1-second delay
class EchoRecorder {
  constructor(bufferDuration = 1000, fps = 60) {
    this.bufferDuration = bufferDuration; // milliseconds
    this.fps = fps;
    this.frameInterval = 1000 / fps;
    this.maxFrames = Math.ceil(bufferDuration / this.frameInterval);
    
    this.buffer = [];
    this.currentFrame = 0;
    this.recording = false;
  }

  start() {
    this.buffer = [];
    this.currentFrame = 0;
    this.recording = true;
  }

  stop() {
    this.recording = false;
  }

  // Record a frame of player data
  recordFrame(playerData) {
    if (!this.recording) return;
    
    const frame = {
      timestamp: performance.now(),
      x: playerData.x,
      y: playerData.y,
      vx: playerData.vx || 0,
      vy: playerData.vy || 0,
      shooting: playerData.shooting || false,
      charging: playerData.charging || false,
      facingRight: playerData.facingRight !== undefined ? playerData.facingRight : true
    };
    
    this.buffer.push(frame);
    
    // Keep buffer size limited
    if (this.buffer.length > this.maxFrames) {
      this.buffer.shift();
    }
    
    this.currentFrame++;
  }

  // Get echo data (1 second ago)
  getEchoFrame() {
    if (this.buffer.length === 0) return null;
    
    // Get the oldest frame in buffer (approximately 1 second ago)
    return this.buffer[0] || null;
  }

  // Get all frames for debugging
  getAllFrames() {
    return [...this.buffer];
  }

  // Check if echo should be shooting
  isEchoShooting() {
    const echoFrame = this.getEchoFrame();
    return echoFrame ? echoFrame.shooting : false;
  }

  // Check if echo should be charging
  isEchoCharging() {
    const echoFrame = this.getEchoFrame();
    return echoFrame ? echoFrame.charging : false;
  }

  clear() {
    this.buffer = [];
    this.currentFrame = 0;
  }
}

export default EchoRecorder;
