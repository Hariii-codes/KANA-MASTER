/**
 * BaseGame - Abstract base class for all mini-games
 *
 * All games extend this class to get:
 * - Scoring system with combos
 * - Lives/health management
 * - Game loop (update/render)
 * - State management
 * - Hint system integration
 * - Power-up system integration
 * - Particle effects
 * - Save/load functionality
 *
 * To create a new game:
 * 1. Extend BaseGame
 * 2. Call super(config) in constructor
 * 3. Implement init(), update(), render(), handleInput()
 * 4. Override lifecycle methods as needed
 */

import EventBus from './EventBus.js';
import HintSystem from '../systems/HintSystem.js';
import PowerUpSystem from '../systems/PowerUpSystem.js';
import ParticleSystem from './ParticleSystem.js';
import AudioManager from './AudioManager.js';
import ProgressManager from './ProgressManager.js';

export class BaseGame {
  /**
   * @param {Object} config - Game configuration
   * @param {string} config.gameId - Unique game identifier
   * @param {string} config.gameName - Display name
   * @param {number} config.startingLives - Starting lives (default: 3)
   * @param {number} config.startingScore - Starting score (default: 0)
   * @param {Array} config.availablePowerUps - Available power-ups for this game
   * @param {Object} config.difficultySettings - Difficulty-specific settings
   * @param {boolean} config.enableHints - Whether hints are available
   * @param {boolean} config.enableCombos - Whether combo system is enabled
   * @param {number} config.canvasWidth - Canvas width
   * @param {number} config.canvasHeight - Canvas height
   */
  constructor(config = {}) {
    // Validate required config
    if (!config.gameId) {
      throw new Error('BaseGame: gameId is required in config');
    }

    // Game identification
    this.gameId = config.gameId;
    this.gameName = config.gameName || 'Game';

    // Canvas setup
    this.canvas = config.canvas || document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d');
    this.canvasWidth = config.canvasWidth || 800;
    this.canvasHeight = config.canvasHeight || 600;
    this.canvas.width = this.canvasWidth;
    this.canvas.height = this.canvasHeight;

    // Game state
    this.isPlaying = false;
    this.isPaused = false;
    this.isGameOver = false;
    this.state = 'ready'; // ready, playing, paused, gameover, complete

    // Scoring system
    this.score = config.startingScore || 0;
    this.highScore = this.loadHighScore();
    this.combo = 0;
    this.maxCombo = 0;
    this.comboMultiplier = 1.0;
    this.enableCombos = config.enableCombos !== false;

    // Lives system
    this.lives = config.startingLives !== undefined ? config.startingLives : 3;
    this.maxLives = this.lives;
    this.invincible = false;
    this.invincibleTimer = 0;

    // Difficulty
    this.difficulty = config.difficulty || 'medium';
    this.difficultySettings = config.difficultySettings || this.getDefaultDifficultySettings();

    // Timing
    this.gameTime = 0;
    this.deltaTime = 0;
    this.lastFrameTime = 0;
    this.startTime = 0;
    this.elapsedTime = 0;

    // Session tracking
    this.sessionStats = {
      correctAnswers: 0,
      incorrectAnswers: 0,
      totalItems: 0,
      hintsUsed: 0,
      powerUpsUsed: 0,
      perfectGame: true
    };

    // Initialize systems
    this.particleSystem = new ParticleSystem(this.canvas);
    this.audioManager = AudioManager.getInstance();

    // Hint system (if enabled)
    this.enableHints = config.enableHints !== false;
    if (this.enableHints) {
      this.hintSystem = HintSystem.getInstance();
      this.currentHint = null;
      this.hintVisible = false;
    }

    // Power-up system (if available)
    this.availablePowerUps = config.availablePowerUps || [];
    if (this.availablePowerUps.length > 0) {
      this.powerUpSystem = PowerUpSystem.getInstance();
      this.activePowerUps = [];
    }

    // Event handlers
    this.eventHandlers = new Map();
    this.setupEventHandlers();

    // Bind methods
    this.gameLoop = this.gameLoop.bind(this);
    this.handleResize = this.handleResize.bind(this);
  }

  // ==================== LIFECYCLE METHODS ====================

  /**
   * Initialize the game (override in subclass)
   * Called once when game is first created
   */
  init() {
    // Override in subclass
    console.log(`${this.gameName}: init()`);
  }

  /**
   * Start the game
   * Called each time the game is played
   */
  start() {
    if (this.isPlaying) return;

    this.isPlaying = true;
    this.isPaused = false;
    this.isGameOver = false;
    this.state = 'playing';

    // Reset game state
    this.score = 0;
    this.combo = 0;
    this.lives = this.maxLives;
    this.gameTime = 0;
    this.elapsedTime = 0;
    this.sessionStats = {
      correctAnswers: 0,
      incorrectAnswers: 0,
      totalItems: 0,
      hintsUsed: 0,
      powerUpsUsed: 0,
      perfectGame: true
    };

    // Clear active power-ups
    this.activePowerUps = [];

    // Emit start event
    EventBus.emit('game:start', { gameId: this.gameId });

    // Start game loop
    this.lastFrameTime = performance.now();
    this.startTime = Date.now();
    requestAnimationFrame(this.gameLoop);

    // Play start sound
    this.audioManager.play('gameStart');

    console.log(`${this.gameName}: Started`);
  }

  /**
   * Pause the game
   */
  pause() {
    if (!this.isPlaying || this.isPaused) return;

    this.isPaused = true;
    this.state = 'paused';

    EventBus.emit('game:pause', { gameId: this.gameId });
    this.audioManager.play('pause');

    console.log(`${this.gameName}: Paused`);
  }

  /**
   * Resume the game
   */
  resume() {
    if (!this.isPlaying || !this.isPaused) return;

    this.isPaused = false;
    this.state = 'playing';

    this.lastFrameTime = performance.now();
    requestAnimationFrame(this.gameLoop);

    EventBus.emit('game:resume', { gameId: this.gameId });
    this.audioManager.play('resume');

    console.log(`${this.gameName}: Resumed`);
  }

  /**
   * End the game
   * @param {boolean} won - Whether the game was won
   */
  gameOver(won = false) {
    if (!this.isPlaying || this.isGameOver) return;

    this.isPlaying = false;
    this.isPaused = false;
    this.isGameOver = true;
    this.state = won ? 'complete' : 'gameover';

    // Update high score
    if (this.score > this.highScore) {
      this.highScore = this.score;
      this.saveHighScore();
    }

    // Update progress
    this.updateProgress();

    // Emit game over event
    EventBus.emit('game:over', {
      gameId: this.gameId,
      score: this.score,
      won: won,
      stats: this.sessionStats,
      timeElapsed: this.elapsedTime
    });

    // Play game over sound
    this.audioManager.play(won ? 'gameComplete' : 'gameOver');

    console.log(`${this.gameName}: Game Over - Score: ${this.score}`);
  }

  // ==================== GAME LOOP ====================

  /**
   * Main game loop
   * @param {number} timestamp - Current timestamp
   */
  gameLoop(timestamp) {
    if (!this.isPlaying || this.isPaused) return;

    // Calculate delta time
    this.deltaTime = timestamp - this.lastFrameTime;
    this.lastFrameTime = timestamp;

    // Cap delta time to prevent huge jumps
    if (this.deltaTime > 100) {
      this.deltaTime = 100;
    }

    // Update game time
    this.gameTime += this.deltaTime;
    this.elapsedTime = Date.now() - this.startTime;

    // Update invincibility timer
    if (this.invincible) {
      this.invincibleTimer -= this.deltaTime;
      if (this.invincibleTimer <= 0) {
        this.invincible = false;
      }
    }

    // Update power-ups
    this.updatePowerUps(this.deltaTime);

    // Update game-specific logic
    this.update(this.deltaTime);

    // Clear canvas
    this.ctx.clearRect(0, 0, this.canvasWidth, this.canvasHeight);

    // Render game
    this.render(this.ctx);

    // Update particles
    this.particleSystem.update();
    this.particleSystem.render();

    // Continue loop
    requestAnimationFrame(this.gameLoop);
  }

  /**
   * Update game logic (override in subclass)
   * @param {number} deltaTime - Time since last frame in ms
   */
  update(deltaTime) {
    // Override in subclass
    console.warn(`${this.gameName}: update() not implemented`);
  }

  /**
   * Render game (override in subclass)
   * @param {CanvasRenderingContext2D} ctx - Canvas context
   */
  render(ctx) {
    // Override in subclass
    console.warn(`${this.gameName}: render() not implemented`);
  }

  // ==================== SCORING SYSTEM ====================

  /**
   * Add score with combo multiplier
   * @param {number} points - Base points to add
   * @param {boolean} comboEligible - Whether this score is combo-eligible
   */
  addScore(points, comboEligible = true) {
    // Update combo
    if (comboEligible && this.enableCombos) {
      this.combo++;
      if (this.combo > this.maxCombo) {
        this.maxCombo = this.combo;
      }
      this.comboMultiplier = this.getComboMultiplier();

      // Play combo sound at thresholds
      if (this.combo % 5 === 0 && this.combo >= 5) {
        this.audioManager.play('combo');
        this.showComboEffect();
      }
    }

    // Apply multiplier
    const finalPoints = Math.round(points * this.comboMultiplier);
    this.score += finalPoints;

    // Emit score event
    EventBus.emit('game:score', {
      gameId: this.gameId,
      score: this.score,
      points: finalPoints,
      combo: this.combo
    });

    return finalPoints;
  }

  /**
   * Get combo multiplier based on current combo
   * @returns {number} Combo multiplier
   */
  getComboMultiplier() {
    if (!this.enableCombos) return 1.0;

    if (this.combo >= 20) return 3.0;
    if (this.combo >= 10) return 2.0;
    if (this.combo >= 5) return 1.5;
    return 1.0;
  }

  /**
   * Reset combo
   */
  resetCombo() {
    this.combo = 0;
    this.comboMultiplier = 1.0;
  }

  /**
   * Show combo effect
   */
  showComboEffect() {
    const centerX = this.canvasWidth / 2;
    const centerY = this.canvasHeight / 4;

    // Emit particles
    this.particleSystem.combo(centerX, centerY);

    // Show combo text (handled by UI overlay)
    EventBus.emit('game:combo', {
      combo: this.combo,
      multiplier: this.comboMultiplier
    });
  }

  // ==================== LIVES SYSTEM ====================

  /**
   * Lose a life
   * @param {number} amount - Amount of lives to lose (default: 1)
   */
  loseLife(amount = 1) {
    if (this.invincible) return;

    this.lives -= amount;

    // Reset combo on mistake
    this.resetCombo();

    // Mark session as not perfect
    this.sessionStats.perfectGame = false;

    // Emit particles
    const centerX = this.canvasWidth / 2;
    const centerY = this.canvasHeight / 2;
    this.particleSystem.wrong(centerX, centerY);

    // Play wrong sound
    this.audioManager.play('wrong');

    // Emit life lost event
    EventBus.emit('game:lifeLost', {
      gameId: this.gameId,
      lives: this.lives,
      maxLives: this.maxLives
    });

    // Check game over
    if (this.lives <= 0) {
      this.lives = 0;
      this.gameOver(false);
    }
  }

  /**
   * Gain a life
   * @param {number} amount - Amount of lives to gain (default: 1)
   */
  gainLife(amount = 1) {
    this.lives = Math.min(this.lives + amount, this.maxLives);

    // Emit particles
    const centerX = this.canvasWidth / 2;
    const centerY = this.canvasHeight / 2;
    this.particleSystem.correct(centerX, centerY);

    // Play sound
    this.audioManager.play('powerup');

    // Emit life gained event
    EventBus.emit('game:lifeGained', {
      gameId: this.gameId,
      lives: this.lives,
      maxLives: this.maxLives
    });
  }

  /**
   * Make player invincible for duration
   * @param {number} duration - Duration in ms
   */
  setInvincible(duration) {
    this.invincible = true;
    this.invincibleTimer = duration;

    EventBus.emit('game:invincible', {
      gameId: this.gameId,
      duration: duration
    });
  }

  // ==================== HINT SYSTEM ====================

  /**
   * Show hint for current item
   * @param {Object} item - Item to show hint for
   * @param {number} tier - Hint tier (1-6)
   */
  showHint(item, tier = 1) {
    if (!this.enableHints || !this.hintSystem) return;

    const cost = this.hintSystem.getHintCost(tier);

    // Check if player can afford hint
    if (cost > 0 && !ProgressManager.canAfford(cost)) {
      EventBus.emit('hint:cannotAfford', { cost: cost });
      return;
    }

    // Show hint (pauses game)
    this.pause();
    this.hintVisible = true;
    this.currentHint = this.hintSystem.generateHint(item, tier);

    // Emit hint event
    EventBus.emit('hint:shown', {
      gameId: this.gameId,
      hint: this.currentHint,
      tier: tier
    });

    // Track hint usage
    this.sessionStats.hintsUsed++;
  }

  /**
   * Hide hint and resume game
   */
  hideHint() {
    if (!this.hintVisible) return;

    this.hintVisible = false;
    this.currentHint = null;
    this.resume();

    EventBus.emit('hint:hidden', { gameId: this.gameId });
  }

  // ==================== POWER-UP SYSTEM ====================

  /**
   * Activate power-up
   * @param {string} powerUpId - Power-up identifier
   */
  activatePowerUp(powerUpId) {
    if (!this.powerUpSystem || !this.availablePowerUps.includes(powerUpId)) {
      return;
    }

    const powerUp = this.powerUpSystem.getPowerUp(powerUpId);
    if (!powerUp) return;

    // Check if player can afford
    if (!this.powerUpSystem.canActivate(powerUp)) {
      EventBus.emit('powerUp:cannotAfford', { powerUpId: powerUpId });
      return;
    }

    // Activate power-up
    this.powerUpSystem.activate(powerUp);
    this.activePowerUps.push({
      id: powerUpId,
      duration: powerUp.duration,
      remainingTime: powerUp.duration
    });

    // Track usage
    this.sessionStats.powerUpsUsed++;

    // Apply power-up effect
    this.applyPowerUpEffect(powerUpId);

    // Emit event
    EventBus.emit('powerUp:activated', {
      gameId: this.gameId,
      powerUpId: powerUpId
    });

    // Play sound
    this.audioManager.play('powerup');
  }

  /**
   * Apply power-up effect (override in subclass for custom effects)
   * @param {string} powerUpId - Power-up identifier
   */
  applyPowerUpEffect(powerUpId) {
    // Default power-up effects
    switch (powerUpId) {
      case 'shield':
        this.setInvincible(5000);
        break;
      case 'life':
        this.gainLife(1);
        break;
      case 'freeze':
        // Override in subclass to implement freeze logic
        break;
      case 'bomb':
        // Override in subclass to implement bomb logic
        break;
      default:
        console.warn(`Unknown power-up: ${powerUpId}`);
    }
  }

  /**
   * Update active power-ups
   * @param {number} deltaTime - Time since last frame in ms
   */
  updatePowerUps(deltaTime) {
    if (!this.activePowerUps || this.activePowerUps.length === 0) return;

    this.activePowerUps = this.activePowerUps.filter(powerUp => {
      powerUp.remainingTime -= deltaTime;

      if (powerUp.remainingTime <= 0) {
        // Power-up expired
        EventBus.emit('powerUp:expired', {
          gameId: this.gameId,
          powerUpId: powerUp.id
        });
        return false;
      }

      return true;
    });
  }

  /**
   * Get remaining time for power-up
   * @param {string} powerUpId - Power-up identifier
   * @returns {number} Remaining time in ms
   */
  getPowerUpRemainingTime(powerUpId) {
    const powerUp = this.activePowerUps.find(p => p.id === powerUpId);
    return powerUp ? powerUp.remainingTime : 0;
  }

  // ==================== INPUT HANDLING ====================

  /**
   * Handle keyboard input
   * @param {KeyboardEvent} event - Keyboard event
   */
  handleKeyDown(event) {
    if (!this.isPlaying || this.isPaused) {
      // Handle pause/resume
      if (event.key === 'Escape' || event.key === 'p') {
        if (this.isPaused) {
          this.resume();
        } else {
          this.pause();
        }
      }
      return;
    }

    // Handle hint request
    if (event.key === 'h' || event.key === 'H') {
      if (this.enableHints) {
        // Subclass should override to show hint for current item
        this.showHintForCurrentItem();
      }
      return;
    }

    // Delegate to subclass
    this.handleInput(event);
  }

  /**
   * Handle game-specific input (override in subclass)
   * @param {KeyboardEvent} event - Keyboard event
   */
  handleInput(event) {
    // Override in subclass
  }

  /**
   * Handle mouse/touch input
   * @param {MouseEvent|TouchEvent} event - Input event
   */
  handlePointer(event) {
    if (!this.isPlaying || this.isPaused) return;

    // Get canvas coordinates
    const rect = this.canvas.getBoundingClientRect();
    const x = (event.clientX || event.touches[0].clientX) - rect.left;
    const y = (event.clientY || event.touches[0].clientY) - rect.top;

    // Delegate to subclass
    this.handlePointerInput(x, y, event);
  }

  /**
   * Handle pointer input (override in subclass)
   * @param {number} x - X coordinate
   * @param {number} y - Y coordinate
   * @param {Event} event - Original event
   */
  handlePointerInput(x, y, event) {
    // Override in subclass
  }

  // ==================== EVENT HANDLING ====================

  /**
   * Setup event handlers
   */
  setupEventHandlers() {
    // Keyboard events
    this.keydownHandler = (e) => this.handleKeyDown(e);
    document.addEventListener('keydown', this.keydownHandler);

    // Mouse/touch events
    this.pointerDownHandler = (e) => this.handlePointer(e);
    this.canvas.addEventListener('mousedown', this.pointerDownHandler);
    this.canvas.addEventListener('touchstart', this.pointerDownHandler);

    // Resize event
    window.addEventListener('resize', this.handleResize);

    // Game events
    this.eventHandlers.set('game:pause', this.onGamePause.bind(this));
    this.eventHandlers.set('game:resume', this.onGameResume.bind(this));
    this.eventHandlers.set('hint:confirmed', this.onHintConfirmed.bind(this));

    // Register event handlers
    this.eventHandlers.forEach((handler, event) => {
      EventBus.on(event, handler);
    });
  }

  /**
   * Cleanup event handlers
   */
  cleanupEventHandlers() {
    document.removeEventListener('keydown', this.keydownHandler);
    this.canvas.removeEventListener('mousedown', this.pointerDownHandler);
    this.canvas.removeEventListener('touchstart', this.pointerDownHandler);
    window.removeEventListener('resize', this.handleResize);

    this.eventHandlers.forEach((handler, event) => {
      EventBus.off(event, handler);
    });
  }

  /**
   * Handle game pause event
   */
  onGamePause() {
    // Override in subclass if needed
  }

  /**
   * Handle game resume event
   */
  onGameResume() {
    // Override in subclass if needed
  }

  /**
   * Handle hint confirmation
   */
  onHintConfirmed() {
    this.hideHint();
  }

  /**
   * Handle window resize
   */
  handleResize() {
    // Override in subclass if needed
  }

  // ==================== PROGRESS & SAVE SYSTEM ====================

  /**
   * Update progress based on game results
   */
  updateProgress() {
    // Calculate XP earned
    const xpEarned = this.calculateXPEarned();

    // Update mastery system
    this.updateMastery();

    // Update progress manager
    ProgressManager.addXP(xpEarned);
    ProgressManager.recordGamePlayed(this.gameId, {
      score: this.score,
      won: this.state === 'complete',
      stats: this.sessionStats,
      time: this.elapsedTime
    });
  }

  /**
   * Calculate XP earned from session
   * @returns {number} XP earned
   */
  calculateXPEarned() {
    let xp = 0;

    // Base XP from score
    xp += Math.floor(this.score / 10);

    // Bonus for winning
    if (this.state === 'complete') {
      xp += 100;
    }

    // Bonus for perfect game
    if (this.sessionStats.perfectGame) {
      xp += 50;
    }

    // Bonus for high combo
    if (this.maxCombo >= 10) {
      xp += Math.min(this.maxCombo * 2, 100);
    }

    return Math.max(xp, 10); // Minimum 10 XP
  }

  /**
   * Update mastery system with session results
   */
  updateMastery() {
    // Override in subclass to track specific item mastery
  }

  /**
   * Load high score from storage
   * @returns {number} High score
   */
  loadHighScore() {
    const data = localStorage.getItem(`highscore_${this.gameId}`);
    return data ? parseInt(data, 10) : 0;
  }

  /**
   * Save high score to storage
   */
  saveHighScore() {
    localStorage.setItem(`highscore_${this.gameId}`, this.highScore.toString());
  }

  // ==================== UTILITY METHODS ====================

  /**
   * Get default difficulty settings
   * @returns {Object} Default difficulty settings
   */
  getDefaultDifficultySettings() {
    return {
      easy: {
        spawnRate: 3000,
        fallSpeed: 60,
        lives: 5
      },
      medium: {
        spawnRate: 2000,
        fallSpeed: 100,
        lives: 3
      },
      hard: {
        spawnRate: 1500,
        fallSpeed: 150,
        lives: 3
      },
      expert: {
        spawnRate: 1000,
        fallSpeed: 200,
        lives: 2
      }
    };
  }

  /**
   * Get current difficulty settings
   * @returns {Object} Current difficulty settings
   */
  getDifficultySettings() {
    return this.difficultySettings[this.difficulty] || this.difficultySettings.medium;
  }

  /**
   * Set difficulty
   * @param {string} difficulty - Difficulty level
   */
  setDifficulty(difficulty) {
    if (this.difficultySettings[difficulty]) {
      this.difficulty = difficulty;
      EventBus.emit('game:difficultyChanged', {
        gameId: this.gameId,
        difficulty: difficulty
      });
    }
  }

  /**
   * Show hint for current item (override in subclass)
   */
  showHintForCurrentItem() {
    // Override in subclass to provide current item for hint
    console.warn(`${this.gameName}: showHintForCurrentItem() not implemented`);
  }

  /**
   * Get game statistics
   * @returns {Object} Game statistics
   */
  getStats() {
    return {
      gameId: this.gameId,
      gameName: this.gameName,
      score: this.score,
      highScore: this.highScore,
      combo: this.combo,
      maxCombo: this.maxCombo,
      lives: this.lives,
      timeElapsed: this.elapsedTime,
      state: this.state,
      sessionStats: this.sessionStats
    };
  }

  /**
   * Clean up resources
   */
  destroy() {
    this.isPlaying = false;
    this.cleanupEventHandlers();

    if (this.particleSystem) {
      this.particleSystem.destroy();
    }

    console.log(`${this.gameName}: Destroyed`);
  }
}

export default BaseGame;
