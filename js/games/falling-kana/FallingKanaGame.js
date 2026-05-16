/**
 * Falling Kana Game
 * Type kana as they fall from the sky by typing their romaji readings
 */

import { hiraganaData } from '../../data/hiragana.js';
import { katakanaData } from '../../data/katakana.js';

class FallingKanaGame {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');

    // Game configuration
    this.config = {
      difficulty: options.difficulty || 'medium',
      includeKatakana: options.includeKatakana || false,
      includeKanji: options.includeKanji || false,
      speedMultiplier: options.speedMultiplier || 1.0,
      targetScore: options.targetScore || 1000,
      timeLimit: options.timeLimit || 60,
      ...options
    };

    // Game state
    this.isPlaying = false;
    this.isPaused = false;
    this.isGameOver = false;
    this.score = 0;
    this.lives = 3;
    this.combo = 0;
    this.maxCombo = 0;
    this.gameTime = 0;
    this.spawnTimer = 0;

    // Falling characters
    this.fallingKanas = [];
    this.typedKanas = [];
    this.maxOnScreen = 10;

    // Timing
    this.lastSpawnTime = 0;
    this.lastFrameTime = 0;

    // Progress tracking
    this.correctCount = 0;
    this.incorrectCount = 0;
    this.sessionStats = {
      correctAnswers: 0,
      incorrectAnswers: 0,
      hintsUsed: 0
    };

    // Animation
    this.particles = [];

    // Input
    this.currentInput = '';
    this.inputCallbacks = [];

    // Bind methods
    this.gameLoop = this.gameLoop.bind(this);
    this.handleKeyDown = this.handleKeyDown.bind(this);
    this.handleResize = this.handleResize.bind(this);

    // Get difficulty settings
    this.applyDifficulty();
  }

  /**
   * Apply difficulty settings
   */
  applyDifficulty() {
    const difficulties = {
      easy: { spawnRate: 3000, fallSpeed: 60, lives: 5, includeKatakana: false, includeKanji: false },
      medium: { spawnRate: 2000, fallSpeed: 100, lives: 3, includeKatakana: false, includeKanji: false },
      hard: { spawnRate: 1500, fallSpeed: 150, lives: 3, includeKatakana: true, includeKanji: false },
      expert: { spawnRate: 1000, fallSpeed: 200, lives: 2, includeKatakana: true, includeKanji: true }
    };

    const settings = difficulties[this.config.difficulty] || difficulties.medium;

    this.spawnRate = settings.spawnRate;
    this.fallSpeed = settings.fallSpeed * this.config.speedMultiplier;
    this.includeKatakana = settings.includeKatakana;
    this.includeKanji = settings.includeKanji;
    this.lives = settings.lives;
    this.maxLives = settings.lives;
  }

  /**
   * Initialize the game
   */
  init() {
    console.log('Falling Kana: Initializing');

    // Set up event listeners
    document.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('resize', this.handleResize);

    // Add click handler for game over screen
    this.canvas.addEventListener('click', this.handleCanvasClick.bind(this));

    // Set canvas size
    this.resizeCanvas();
  }

  /**
   * Handle canvas clicks (for game over screen)
   */
  handleCanvasClick(event) {
    if (this.isGameOver) {
      // Return to hub when clicking on game over screen
      if (window.kanaMaster) {
        window.kanaMaster.exitToHub();
      }
    }
  }

  /**
   * Start the game
   */
  start() {
    if (this.isPlaying) return;

    console.log('Falling Kana: Starting');

    this.isPlaying = true;
    this.isPaused = false;
    this.isGameOver = false;

    // Reset state
    this.score = 0;
    this.lives = this.maxLives;
    this.combo = 0;
    this.maxCombo = 0;
    this.gameTime = 0;
    this.fallingKanas = [];
    this.typedKanas = [];
    this.particles = [];
    this.currentInput = '';
    this.spawnTimer = 0;

    // Reset progress tracking
    this.correctCount = 0;
    this.incorrectCount = 0;
    this.sessionStats = {
      correctAnswers: 0,
      incorrectAnswers: 0,
      hintsUsed: 0
    };

    // Update UI
    this.updateUI();

    // Start game loop
    this.lastFrameTime = performance.now();
    requestAnimationFrame(this.gameLoop);

    // Play start sound
    if (window.audioManager) {
      audioManager.play('gameStart');
    }
  }

  /**
   * Pause the game
   */
  pause() {
    if (!this.isPlaying || this.isPaused) return;

    this.isPaused = true;

    if (window.audioManager) {
      audioManager.play('pause');
    }
  }

  /**
   * Resume the game
   */
  resume() {
    if (!this.isPlaying || !this.isPaused) return;

    this.isPaused = false;
    this.lastFrameTime = performance.now();
    requestAnimationFrame(this.gameLoop);

    if (window.audioManager) {
      audioManager.play('resume');
    }
  }

  /**
   * Game over
   */
  gameOver(won = false) {
    this.isPlaying = false;
    this.isPaused = false;
    this.isGameOver = true;

    // Update game stats in progress manager
    if (window.progressManager) {
      progressManager.recordGamePlayed('falling-kana', {
        score: this.score,
        won: won,
        stats: this.sessionStats,
        time: this.gameTime
      });
    }

    if (window.audioManager) {
      audioManager.play(won ? 'gameComplete' : 'gameOver');
    }

    this.showGameOverScreen(won);
  }

  /**
   * Main game loop
   */
  gameLoop(timestamp) {
    if (!this.isPlaying || this.isPaused) return;

    // Calculate delta time
    const deltaTime = timestamp - this.lastFrameTime;
    this.lastFrameTime = timestamp;

    // Cap delta time
    if (deltaTime > 100) {
      requestAnimationFrame(this.gameLoop);
      return;
    }

    // Update game time
    this.gameTime += deltaTime;

    // Spawn new kana
    this.spawnKana(deltaTime);

    // Update falling kana positions
    this.updateFallingKana(deltaTime);

    // Update particles
    this.updateParticles(deltaTime);

    // Check for game over conditions
    this.checkGameOverConditions();

    // Render
    this.render();

    // Continue loop
    if (this.isPlaying) {
      requestAnimationFrame(this.gameLoop);
    }
  }

  /**
   * Spawn new kana
   */
  spawnKana(deltaTime) {
    this.spawnTimer += deltaTime;

    if (this.spawnTimer >= this.spawnRate) {
      this.spawnTimer = 0;

      // Don't spawn if too many on screen
      if (this.fallingKanas.length >= this.maxOnScreen) {
        return;
      }

      // Get random kana based on configuration
      let kanaPool = hiraganaData;
      if (this.includeKatakana && Math.random() > 0.5) {
        kanaPool = katakanaData;
      }

      const kana = kanaPool[Math.floor(Math.random() * kanaPool.length)];

      // Create falling kana
      const canvasWidth = this.canvas.width;
      const padding = 50;

      const fallingKana = {
        id: Date.now() + Math.random(),
        kana: kana,
        x: padding + Math.random() * (canvasWidth - padding * 2),
        y: -50,
        speed: this.fallSpeed + (Math.random() * 20 - 10), // Add some speed variation
        speedTier: Math.floor((this.fallSpeed - 50) / 50) + 1, // 1-3 based on speed
        typed: false,
        matched: false,
        missed: false
      };

      // Adjust speed tier
      if (fallingKana.speedTier < 1) fallingKana.speedTier = 1;
      if (fallingKana.speedTier > 3) fallingKana.speedTier = 3;

      this.fallingKanas.push(fallingKana);
    }
  }

  /**
   * Update falling kana positions
   */
  updateFallingKana(deltaTime) {
    const canvasHeight = this.canvas.height;

    this.fallingKanas.forEach((kana, index) => {
      if (kana.typed || kana.missed) return;

      // Move kana down
      const moveAmount = (kana.speed * deltaTime) / 1000;
      kana.y += moveAmount;

      // Check if kana reached bottom
      if (kana.y > canvasHeight + 50) {
        kana.missed = true;

        // Lose life
        this.loseLife();

        // Create miss effect
        this.createMissEffect(kana.x, canvasHeight - 50);
      }
    });

    // Remove missed kana
    this.fallingKanas = this.fallingKanas.filter(k => !k.missed);
  }

  /**
   * Update particles
   */
  updateParticles(deltaTime) {
    this.particles = this.particles.filter(particle => {
      particle.life -= particle.decay;
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += 0.1; // gravity

      return particle.life > 0;
    });
  }

  /**
   * Check game over conditions
   */
  checkGameOverConditions() {
    // Time up (optional mode)
    if (this.config.timeLimit && this.gameTime >= this.config.timeLimit * 1000) {
      this.gameOver(true);
      return;
    }

    // Target score reached
    if (this.config.targetScore && this.score >= this.config.targetScore) {
      this.gameOver(true);
      return;
    }
  }

  /**
   * Handle keyboard input
   */
  handleKeyDown(event) {
    // Game over state - allow ESC to return to hub
    if (this.isGameOver) {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
        if (window.kanaMaster) {
          window.kanaMaster.exitToHub();
        }
        return;
      }
    }

    if (!this.isPlaying || this.isPaused) {
      if (event.key === 'Escape' || event.key === 'p') {
        this.togglePause();
      }
      return;
    }

    // Check for pause
    if (event.key === 'Escape' || event.key === 'p') {
      this.togglePause();
      return;
    }

    // Check for hint
    if (event.key === 'h' || event.key === 'H') {
      this.showHint();
      return;
    }

    // Ignore non-character keys
    if (event.key.length !== 1) return;

    // Process character input
    this.processInput(event.key);
  }

  /**
   * Process character input
   */
  processInput(char) {
    // Add to current input
    this.currentInput += char.toLowerCase();

    // Check if any kana matches
    this.checkInput(this.currentInput);
  }

  /**
   * Check if input matches any kana
   */
  checkInput(input) {
    // Find matching kana
    const matchedKana = this.fallingKanas.find(kana =>
      !kana.typed && !kana.missed && kana.kana.romaji.startsWith(input)
    );

    if (matchedKana) {
      // Full match
      if (matchedKana.kana.romaji === input) {
        this.onKanaTyped(matchedKana);
        this.currentInput = '';
      }
    } else {
      // No match, clear input after delay
      setTimeout(() => {
        if (this.currentInput === input) {
          this.currentInput = '';
        }
      }, 1000);
    }
  }

  /**
   * Called when a kana is correctly typed
   */
  onKanaTyped(kana) {
    kana.typed = true;
    kana.matched = true;

    // Add to typed list for animation
    this.typedKanas.push(kana);

    // Update score
    this.addScore(100);

    // Update combo
    this.combo++;
    if (this.combo > this.maxCombo) {
      this.maxCombo = this.combo;
    }

    // Update stats
    this.correctCount++;
    this.sessionStats.correctAnswers++;

    // Play correct sound
    if (window.audioManager) {
      audioManager.play('correct');
      if (this.combo % 5 === 0 && this.combo >= 5) {
        audioManager.play('combo');
      }
    }

    // Create correct effect
    this.createCorrectEffect(kana.x, kana.y, kana.kana.character);

    // Update UI
    this.updateUI();
  }

  /**
   * Add score with combo multiplier
   */
  addScore(basePoints) {
    let multiplier = 1;
    if (this.combo >= 20) multiplier = 3.0;
    else if (this.combo >= 10) multiplier = 2.0;
    else if (this.combo >= 5) multiplier = 1.5;

    const points = Math.round(basePoints * multiplier);
    this.score += points;

    // Show score change
    this.showScoreChange(points, true);
  }

  /**
   * Lose a life
   */
  loseLife() {
    this.lives--;

    // Reset combo
    this.combo = 0;

    // Update stats
    this.sessionStats.incorrectAnswers++;

    // Play wrong sound
    if (window.audioManager) {
      audioManager.play('wrong');
    }

    // Update lives display
    this.updateLivesDisplay();

    // Check game over
    if (this.lives <= 0) {
      this.gameOver(false);
    }
  }

  /**
   * Create correct effect particles
   */
  createCorrectEffect(x, y, character) {
    const colors = ['#4CAF50', '#8BC34A', '#CDDC39', '#FFD700'];

    for (let i = 0; i < 15; i++) {
      this.particles.push({
        x: x,
        y: y,
        vx: (Math.random() - 0.5) * 10,
        vy: (Math.random() - 0.5) * 10 - 3,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        decay: 0.03,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.2,
        life: 1,
        character: character
      });
    }
  }

  /**
   * Create miss effect
   */
  createMissEffect(x, y) {
    const colors = ['#F44336', '#FF5722', '#FF9800'];

    for (let i = 0; i < 8; i++) {
      this.particles.push({
        x: x,
        y: y,
        vx: (Math.random() - 0.5) * 6,
        vy: Math.random() * 3,
        size: Math.random() * 6 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        decay: 0.05,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.3,
        life: 1,
        character: 'miss'
      });
    }
  }

  /**
   * Show score change floating text
   */
  showScoreChange(points, positive) {
    // This would create a floating +100 or -50 text
    // For now, just log it
    console.log(`Score change: ${positive ? '+' : ''}${points}`);
  }

  /**
   * Update UI elements
   */
  updateUI() {
    // Update score
    const scoreEl = document.getElementById('score-value');
    if (scoreEl) scoreEl.textContent = this.score.toLocaleString();

    // Update combo
    const comboCount = document.getElementById('combo-count');
    const comboMultiplier = document.getElementById('combo-multiplier');
    if (comboCount) comboCount.textContent = this.combo.toString();
    if (comboMultiplier) comboMultiplier.textContent = `${this.getComboMultiplier()}x`;

    // Update combo tier
    const comboEl = document.getElementById('combo-display');
    if (comboEl) {
      comboEl.classList.remove('combo--1x', 'combo--2x', 'combo--3x', 'combo--4x', 'combo--5x');
      const multiplier = this.getComboMultiplier();
      comboEl.classList.add(`combo--${Math.floor(multiplier)}x`);
    }
  }

  /**
   * Get combo multiplier
   */
  getComboMultiplier() {
    if (this.combo >= 20) return 3;
    if (this.combo >= 10) return 2;
    if (this.combo >= 5) return 1.5;
    return 1;
  }

  /**
   * Update lives display
   */
  updateLivesDisplay() {
    const livesContainer = document.getElementById('lives-display');
    if (!livesContainer) return;

    let html = '';
    for (let i = 0; i < this.maxLives; i++) {
      if (i < this.lives) {
        html += '<span class="lives__heart lives__heart--full">❤️</span>';
      } else {
        html += '<span class="lives__heart lives__heart--empty">🤍</span>';
      }
    }

    livesContainer.innerHTML = html;
  }

  /**
   * Show hint for current kana
   */
  showHint() {
    // Find the lowest untyped kana
    const targetKana = this.fallingKanas.find(k => !k.typed && !k.missed);

    if (!targetKana) {
      // No kana on screen
      return;
    }

    // Create hint content
    const hintContent = document.getElementById('hint-content');
    const hintCost = document.getElementById('hint-cost');

    if (hintContent) {
      hintContent.innerHTML = `
        <div style="text-align: center;">
          <div style="font-size: 64px; font-weight: bold; color: var(--color-primary); margin-bottom: 16px;">
            ${targetKana.kana.character}
          </div>
          <div style="font-size: 24px; font-weight: bold; color: var(--color-text-primary); margin-bottom: 8px;">
            ${targetKana.kana.romaji}
          </div>
          <div style="font-size: 14px; color: var(--color-text-secondary); margin-bottom: 16px;">
            ${targetKana.kana.mnemonic}
          </div>
        </div>
      `;
    }

    if (hintCost) {
      hintCost.textContent = 'Cost: Free (during development)';
    }

    // Show modal
    const modal = document.getElementById('hint-modal');
    if (modal) {
      modal.classList.remove('hidden');
    }

    // Pause game
    this.pause();

    // Track hint usage
    this.sessionStats.hintsUsed++;
  }

  /**
   * Show game over screen
   */
  showGameOverScreen(won) {
    const ctx = this.ctx;
    const canvas = this.canvas;

    // Semi-transparent overlay
    ctx.fillStyle = won ? 'rgba(76, 175, 80, 0.9)' : 'rgba(244, 67, 54, 0.9)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Text
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 48px "Dela Gothic One", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    ctx.fillText(won ? '完 成! Complete!' : 'Game Over', centerX, centerY - 50);

    ctx.font = '24px "Noto Sans JP", sans-serif';
    ctx.fillText(`Score: ${this.score}`, centerX, centerY + 10);
    ctx.fillText(`Combo: ${this.maxCombo}`, centerX, centerY + 40);

    if (!won && this.sessionStats.incorrectAnswers > 0) {
      ctx.fillText(`Accuracy: ${((this.correctCount / (this.correctCount + this.incorrectAnswers)) * 100).toFixed(0)}%`,
        centerX, centerY + 70);
    }

    // Return to hub instruction
    ctx.font = '16px "Noto Sans JP", sans-serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.fillText('Press ESC or click Back to return to hub', centerX, centerY + 110);
  }

  /**
   * Toggle pause
   */
  togglePause() {
    if (this.isPaused) {
      this.resume();
    } else {
      this.pause();
    }
  }

  /**
   * Handle window resize
   */
  handleResize() {
    this.resizeCanvas();
  }

  /**
   * Resize canvas to fit container
   */
  resizeCanvas() {
    const container = this.canvas.parentElement;
    if (container) {
      this.canvas.width = container.clientWidth;
      this.canvas.height = container.clientHeight;
    }
  }

  /**
   * Render the game
   */
  render() {
    const ctx = this.ctx;
    const canvas = this.canvas;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw falling kana
    this.fallingKanas.forEach(kana => {
      if (kana.typed) return; // Don't draw typed kana

      this.drawKana(ctx, kana);
    });

    // Draw particles
    this.particles.forEach(particle => {
      this.drawParticle(ctx, particle);
    });

    // Draw speed bar (if expert mode)
    if (this.config.difficulty === 'expert') {
      this.drawSpeedBar(ctx);
    }
  }

  /**
   * Draw a falling kana
   */
  drawKana(ctx, kana) {
    const colors = {
      1: '#4A4A4A',
      2: '#FF9800',
      3: '#F44336'
    };

    // Text shadow for glow effect
    if (kana.speedTier === 3) {
      ctx.shadowColor = colors[3];
      ctx.shadowBlur = 15;
    } else if (kana.speedTier === 2) {
      ctx.shadowColor = colors[2];
      ctx.shadowBlur = 10;
    } else {
      ctx.shadowBlur = 0;
    }

    // Main character
    ctx.font = `bold ${this.getFontSize()}px "Noto Sans JP", sans-serif`;
    ctx.fillStyle = colors[kana.speedTier] || colors[1];
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(kana.kana.character, kana.x, kana.y);

    // Romaji below
    ctx.font = `500 ${this.getFontSize() * 0.4}px "Noto Sans JP", sans-serif`;
    ctx.fillStyle = '#8A8A8A';
    ctx.fillText(kana.kana.romaji, kana.x, kana.y + this.getFontSize() * 0.6);

    // Reset shadow
    ctx.shadowBlur = 0;
  }

  /**
   * Get font size based on canvas size
   */
  getFontSize() {
    return Math.max(36, this.canvas.width / 25);
  }

  /**
   * Draw a particle
   */
  drawParticle(ctx, particle) {
    ctx.save();
    ctx.translate(particle.x, particle.y);
    ctx.rotate(particle.rotation);
    ctx.globalAlpha = particle.life;

    if (particle.character) {
      ctx.font = `bold ${particle.size}px "Noto Sans JP", sans-serif`;
      ctx.fillStyle = particle.color;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(particle.character, 0, 0);
    } else {
      ctx.fillStyle = particle.color;
      ctx.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size);
    }

    ctx.restore();
  }

  /**
   * Draw speed bar (expert mode)
   */
  drawSpeedBar(ctx) {
    const canvas = this.canvas;
    const speedPips = Math.ceil(this.fallSpeed / 50);
    const activePips = Math.min(speedPips, 5);

    const barWidth = 150;
    const barHeight = 30;
    const pipSize = 10;
    const gap = 4;

    const x = (canvas.width - barWidth) / 2;
    const y = canvas.height - 50;

    // Background
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.beginPath();
    ctx.roundRect(x, y, barWidth, barHeight, barHeight / 2);
    ctx.fill();

    // Pips
    for (let i = 0; i < 5; i++) {
      const pipX = x + 10 + i * (pipSize + gap);
      const pipY = y + barHeight / 2;

      ctx.beginPath();
      ctx.arc(pipX, pipY, pipSize / 2, 0, Math.PI * 2);
      ctx.fillStyle = i < activePips ? '#FF69B4' : 'rgba(255, 255, 255, 0.3)';
      ctx.fill();
    }

    // Label
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '12px "Noto Sans JP", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SPEED', canvas.width / 2, y - 8);
  }

  /**
   * Clean up
   */
  destroy() {
    document.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('resize', this.handleResize);
    this.isPlaying = false;
    this.isGameOver = false;
  }

  /**
   * Get game statistics
   */
  getStats() {
    return {
      score: this.score,
      lives: this.lives,
      combo: this.combo,
      maxCombo: this.maxCombo,
      time: this.gameTime,
      correct: this.correctCount,
      incorrect: this.incorrectCount,
      accuracy: this.correctCount / (this.correctCount + this.incorrectCount) || 0
    };
  }
}

export default FallingKanaGame;
