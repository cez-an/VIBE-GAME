// Audio Manager - Handles sound playback
class AudioManager {
  constructor() {
    this.sounds = {};
    this.music = null;
    this.musicVolume = 0.5;
    this.sfxVolume = 0.7;
    this.enabled = true;
  }

  // Preload a sound
  loadSound(name, path) {
    const audio = new Audio(path);
    audio.preload = 'auto';
    this.sounds[name] = audio;
  }

  // Play a sound effect
  playSound(name, volume = 1.0) {
    if (!this.enabled) return;
    
    const sound = this.sounds[name];
    if (sound) {
      // Clone the audio to allow overlapping sounds
      const clone = sound.cloneNode();
      clone.volume = volume * this.sfxVolume;
      clone.play().catch(err => console.warn('Audio play failed:', err));
    }
  }

  // Play background music
  playMusic(name, loop = true) {
    if (!this.enabled) return;
    
    const music = this.sounds[name];
    if (music) {
      this.music = music;
      this.music.loop = loop;
      this.music.volume = this.musicVolume;
      this.music.play().catch(err => console.warn('Music play failed:', err));
    }
  }

  // Stop music
  stopMusic() {
    if (this.music) {
      this.music.pause();
      this.music.currentTime = 0;
    }
  }

  // Set volumes
  setMusicVolume(volume) {
    this.musicVolume = Math.max(0, Math.min(1, volume));
    if (this.music) {
      this.music.volume = this.musicVolume;
    }
  }

  setSFXVolume(volume) {
    this.sfxVolume = Math.max(0, Math.min(1, volume));
  }

  // Toggle audio
  toggleAudio() {
    this.enabled = !this.enabled;
    if (!this.enabled && this.music) {
      this.music.pause();
    } else if (this.enabled && this.music) {
      this.music.play().catch(err => console.warn('Music play failed:', err));
    }
  }
}

// Create singleton instance
const audioManager = new AudioManager();

// Note: Actual sound files will need to be sourced
// For now, we'll create placeholder functions
export default audioManager;
