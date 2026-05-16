/**
 * AudioManager - Handles sound effects and music
 * Uses Web Audio API for generated sounds
 */

import eventBus from './EventBus.js';

class AudioManager {
  constructor() {
    this.audioContext = null;
    this.masterGain = null;
    this.isInitialized = false;
    this.soundEnabled = true;
    this.musicEnabled = true;
    this.masterVolume = 0.3;
    this.musicVolume = 0.2;

    // Sound configurations
    this.sounds = {
      // UI sounds
      click: { frequency: 800, duration: 100, type: 'sine', volume: 0.3 },
      hover: { frequency: 600, duration: 50, type: 'sine', volume: 0.2 },
      unlock: { frequencies: [523, 659, 784], duration: 500, type: 'triangle', volume: 0.4 },
      achievement: { frequencies: [523, 659, 784, 1047], duration: 1000, type: 'triangle', volume: 0.4 },

      // Game sounds
      correct: { frequencies: [523, 659], duration: 200, type: 'sine', volume: 0.3 },
      wrong: { frequencies: [200, 150], duration: 300, type: 'sawtooth', volume: 0.2 },
      combo: { frequencies: [659, 784, 1047], duration: 150, type: 'triangle', volume: 0.4 },
      gameStart: { frequencies: [523, 659, 784], duration: 400, type: 'triangle', volume: 0.4 },
      gameOver: { frequencies: [400, 300, 200, 100], duration: 800, type: 'sine', volume: 0.3 },
      gameComplete: { frequencies: [523, 659, 784, 1047], duration: 600, type: 'triangle', volume: 0.4 },

      // Power-up sounds
      powerup: { frequencies: [400, 600, 800], duration: 400, type: 'sine', volume: 0.3 },
      freeze: { frequencies: [800, 600, 400], duration: 400, type: 'sine', volume: 0.3 },
      bomb: { frequencies: [100, 200, 100], duration: 300, type: 'square', volume: 0.2 },
      pause: { frequency: 400, duration: 200, type: 'sine', volume: 0.3 },
      resume: { frequency: 600, duration: 200, type: 'sine', volume: 0.3 },

      // Card/Drag sounds for sentence builder
      cardSelect: { frequency: 700, duration: 80, type: 'sine', volume: 0.25 },
      cardPlace: { frequency: 900, duration: 100, type: 'sine', volume: 0.3 },
      cardPickup: { frequency: 800, duration: 80, type: 'triangle', volume: 0.25 },

      // Level up
      levelUp: { frequencies: [523, 659, 784, 1047, 1319], duration: 800, type: 'triangle', volume: 0.4 }
    };

    // Load settings from localStorage
    this.loadSettings();
  }

  /**
   * Initialize audio context (must be called after user interaction)
   */
  async init() {
    if (this.isInitialized) return;

    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      this.masterGain = this.audioContext.createGain();
      this.masterGain.connect(this.audioContext.destination);
      this.masterGain.gain.value = this.masterVolume;

      this.isInitialized = true;
      console.log('AudioManager initialized');
    } catch (error) {
      console.error('Failed to initialize audio:', error);
    }
  }

  /**
   * Ensure audio context is initialized and running
   */
  async ensureInitialized() {
    if (!this.isInitialized) {
      await this.init();
    }

    if (this.audioContext && this.audioContext.state === 'suspended') {
      await this.audioContext.resume();
    }
  }

  /**
   * Play a sound by name
   * @param {string} soundName - Name of sound to play
   */
  async play(soundName) {
    if (!this.soundEnabled) return;
    if (!this.sounds[soundName]) {
      console.warn(`Sound not found: ${soundName}`);
      return;
    }

    await this.ensureInitialized();

    const sound = this.sounds[soundName];

    if (sound.frequencies) {
      this.playSequence(sound.frequencies, sound.duration, sound.type, sound.volume);
    } else {
      this.playTone(sound.frequency, sound.duration, sound.type, sound.volume);
    }
  }

  /**
   * Play a single tone
   * @param {number} frequency - Frequency in Hz
   * @param {number} duration - Duration in ms
   * @param {string} type - Wave type
   * @param {number} volume - Volume (0-1)
   * @param {number} startTime - Start time offset
   */
  playTone(frequency, duration, type = 'sine', volume = 0.3, startTime = 0) {
    if (!this.audioContext) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.type = type;
    oscillator.frequency.value = frequency;

    gainNode.gain.setValueAtTime(volume, this.audioContext.currentTime + startTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      this.audioContext.currentTime + startTime + (duration / 1000)
    );

    oscillator.connect(gainNode);
    gainNode.connect(this.masterGain);

    oscillator.start(this.audioContext.currentTime + startTime);
    oscillator.stop(this.audioContext.currentTime + startTime + (duration / 1000));
  }

  /**
   * Play a sequence of tones
   * @param {Array} frequencies - Array of frequencies
   * @param {number} duration - Total duration in ms
   * @param {string} type - Wave type
   * @param {number} volume - Volume (0-1)
   */
  playSequence(frequencies, duration, type = 'sine', volume = 0.3) {
    frequencies.forEach((freq, index) => {
      this.playTone(freq, duration, type, volume, index * (duration / frequencies.length * 1000));
    });
  }

  /**
   * Play sound effect (shorthand for common sounds)
   */
  playCorrect() {
    this.play('correct');
  }

  playWrong() {
    this.play('wrong');
  }

  playCombo() {
    this.play('combo');
  }

  playUnlock() {
    this.play('unlock');
  }

  playPowerUp() {
    this.play('powerup');
  }

  /**
   * Set master volume
   * @param {number} volume - Volume (0-1)
   */
  setMasterVolume(volume) {
    this.masterVolume = Math.max(0, Math.min(1, volume));
    if (this.masterGain) {
      this.masterGain.gain.value = this.masterVolume;
    }
    this.saveSettings();
  }

  /**
   * Toggle sound
   */
  toggleSound() {
    this.soundEnabled = !this.soundEnabled;
    this.saveSettings();
    return this.soundEnabled;
  }

  /**
   * Toggle music
   */
  toggleMusic() {
    this.musicEnabled = !this.musicEnabled;
    this.saveSettings();
    return this.musicEnabled;
  }

  /**
   * Save settings to localStorage
   */
  saveSettings() {
    localStorage.setItem('kana-master-audio', JSON.stringify({
      soundEnabled: this.soundEnabled,
      musicEnabled: this.musicEnabled,
      masterVolume: this.masterVolume
    }));
  }

  /**
   * Load settings from localStorage
   */
  loadSettings() {
    try {
      const saved = localStorage.getItem('kana-master-audio');
      if (saved) {
        const settings = JSON.parse(saved);
        this.soundEnabled = settings.soundEnabled !== false;
        this.musicEnabled = settings.musicEnabled !== false;
        this.masterVolume = settings.masterVolume || 0.3;
      }
    } catch (error) {
      console.error('Failed to load audio settings:', error);
    }
  }
}

// Create singleton instance
const audioManager = new AudioManager();

// Auto-initialize on first user interaction
const initAudio = () => {
  audioManager.init();
  document.removeEventListener('click', initAudio);
  document.removeEventListener('keydown', initAudio);
  document.removeEventListener('touchstart', initAudio);
};

document.addEventListener('click', initAudio, { once: true });
document.addEventListener('keydown', initAudio, { once: true });
document.addEventListener('touchstart', initAudio, { once: true });

export default audioManager;
