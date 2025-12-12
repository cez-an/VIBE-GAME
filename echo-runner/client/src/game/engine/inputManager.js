// Input Manager - Handles keyboard input for the game
class InputManager {
  constructor() {
    this.keys = {};
    this.keyPressed = {};
    this.keyReleased = {};
    
    this.init();
  }

  init() {
    window.addEventListener('keydown', (e) => this.handleKeyDown(e));
    window.addEventListener('keyup', (e) => this.handleKeyUp(e));
  }

  handleKeyDown(e) {
    const key = e.key.toLowerCase();
    
    if (!this.keys[key]) {
      this.keyPressed[key] = true;
    }
    
    this.keys[key] = true;
  }

  handleKeyUp(e) {
    const key = e.key.toLowerCase();
    this.keys[key] = false;
    this.keyReleased[key] = true;
  }

  isKeyDown(key) {
    return this.keys[key.toLowerCase()] || false;
  }

  isKeyPressed(key) {
    return this.keyPressed[key.toLowerCase()] || false;
  }

  isKeyReleased(key) {
    return this.keyReleased[key.toLowerCase()] || false;
  }

  // Check for movement keys (WASD or Arrow keys)
  isLeft() {
    return this.isKeyDown('a') || this.isKeyDown('arrowleft');
  }

  isRight() {
    return this.isKeyDown('d') || this.isKeyDown('arrowright');
  }

  isJump() {
    return this.isKeyPressed('w') || this.isKeyPressed('arrowup') || this.isKeyPressed(' ');
  }

  isShoot() {
    return this.isKeyDown(' ');
  }

  // Clear pressed/released states (call at end of frame)
  update() {
    this.keyPressed = {};
    this.keyReleased = {};
  }

  cleanup() {
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
  }
}

export default InputManager;
