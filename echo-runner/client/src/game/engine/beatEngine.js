// Beat Engine - Rhythm synchronization system (120 BPM)
class BeatEngine {
  constructor(bpm = 120) {
    this.bpm = bpm;
    this.beatInterval = (60 / bpm) * 1000; // milliseconds per beat
    this.halfBeatInterval = this.beatInterval / 2;
    this.measureInterval = this.beatInterval * 4; // 4 beats per measure
    
    this.startTime = 0;
    this.currentTime = 0;
    this.beatCount = 0;
    this.measureCount = 0;
    
    this.listeners = {
      beat: [],
      halfBeat: [],
      measure: []
    };
    
    this.lastBeatTime = 0;
    this.lastHalfBeatTime = 0;
    this.lastMeasureTime = 0;
    
    this.isRunning = false;
  }

  start() {
    this.startTime = performance.now();
    this.currentTime = 0;
    this.beatCount = 0;
    this.measureCount = 0;
    this.lastBeatTime = 0;
    this.lastHalfBeatTime = 0;
    this.lastMeasureTime = 0;
    this.isRunning = true;
  }

  stop() {
    this.isRunning = false;
  }

  update() {
    if (!this.isRunning) return;
    
    this.currentTime = performance.now() - this.startTime;
    
    // Check for half-beat
    const halfBeatsPassed = Math.floor(this.currentTime / this.halfBeatInterval);
    const lastHalfBeatsPassed = Math.floor(this.lastHalfBeatTime / this.halfBeatInterval);
    
    if (halfBeatsPassed > lastHalfBeatsPassed) {
      this.emit('halfBeat', { time: this.currentTime, count: halfBeatsPassed });
      this.lastHalfBeatTime = this.currentTime;
    }
    
    // Check for beat
    const beatsPassed = Math.floor(this.currentTime / this.beatInterval);
    const lastBeatsPassed = Math.floor(this.lastBeatTime / this.beatInterval);
    
    if (beatsPassed > lastBeatsPassed) {
      this.beatCount = beatsPassed;
      this.emit('beat', { time: this.currentTime, count: this.beatCount });
      this.lastBeatTime = this.currentTime;
    }
    
    // Check for measure
    const measuresPassed = Math.floor(this.currentTime / this.measureInterval);
    const lastMeasuresPassed = Math.floor(this.lastMeasureTime / this.measureInterval);
    
    if (measuresPassed > lastMeasuresPassed) {
      this.measureCount = measuresPassed;
      this.emit('measure', { time: this.currentTime, count: this.measureCount });
      this.lastMeasureTime = this.currentTime;
    }
  }

  on(event, callback) {
    if (this.listeners[event]) {
      this.listeners[event].push(callback);
    }
  }

  off(event, callback) {
    if (this.listeners[event]) {
      this.listeners[event] = this.listeners[event].filter(cb => cb !== callback);
    }
  }

  emit(event, data) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(callback => callback(data));
    }
  }

  getBeatProgress() {
    // Returns 0-1 progress through current beat
    const timeSinceLastBeat = this.currentTime - (this.beatCount * this.beatInterval);
    return timeSinceLastBeat / this.beatInterval;
  }

  isOnBeat(tolerance = 0.1) {
    const progress = this.getBeatProgress();
    return progress < tolerance || progress > (1 - tolerance);
  }
}

export default BeatEngine;
