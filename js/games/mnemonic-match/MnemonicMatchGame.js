/**
 * Mnemonic Match Game
 * Match kana characters to their mnemonic hints to reinforce memory associations
 */

import { hiraganaData } from '../../data/hiragana.js';
import { katakanaData } from '../../data/katakana.js';

class MnemonicMatchGame {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');

    // Game configuration
    this.config = {
      difficulty: options.difficulty || 'medium',
      includeKatakana: options.includeKatakana || false,
      timeLimit: options.timeLimit || 180,
      ...options
    };

    // Game state
    this.isPlaying = false;
    this.isPaused = false;
    this.isGameOver = false;
    this.score = 0;
    this.round = 1;
    this.maxRounds = 10;
    this.correctAnswers = 0;
    this.streak = 0;
    this.maxStreak = 0;
    this.gameTime = 0;

    // Current round data
    this.currentKana = null;
    this.currentOptions = [];
    this.selectedAnswer = null;
    this.isAnswerRevealed = false;

    // Animation
    this.feedbackAnimation = null;

    // Timing
    this.lastFrameTime = 0;
    this.roundStartTime = 0;

    // Progress tracking
    this.sessionStats = {
      correctAnswers: 0,
      incorrectAnswers: 0,
      avgResponseTime: 0,
      hintsUsed: 0
    };

    // Response times for calculating average
    this.responseTimes = [];

    // Bind methods
    this.gameLoop = this.gameLoop.bind(this);
    this.handleKeyDown = this.handleKeyDown.bind(this);
    this.handleResize = this.handleResize.bind(this);
    this.handleClick = this.handleClick.bind(this);

    // Get difficulty settings
    this.applyDifficulty();
  }

  /**
   * Apply difficulty settings
   */
  applyDifficulty() {
    const difficulties = {
      easy: { rounds: 8, options: 3, timeLimit: 240, includeKatakana: false },
      medium: { rounds: 10, options: 4, timeLimit: 180, includeKatakana: false },
      hard: { rounds: 12, options: 4, timeLimit: 120, includeKatakana: true },
      expert: { rounds: 15, options: 5, timeLimit: 90, includeKatakana: true }
    };

    const settings = difficulties[this.config.difficulty] || difficulties.medium;

    this.maxRounds = settings.rounds;
    this.optionCount = settings.options;
    this.config.timeLimit = settings.timeLimit;
    this.includeKatakana = settings.includeKatakana;
  }

  /**
   * Initialize the game
   */
  init() {
    console.log('Mnemonic Match: Initializing');

    // Set up event listeners
    document.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('resize', this.handleResize);
    this.canvas.addEventListener('click', this.handleClick);

    // Set canvas size (with a small delay to ensure container is ready)
    setTimeout(() => {
      this.resizeCanvas();
    }, 50);
  }

  /**
   * Start the game
   */
  start() {
    if (this.isPlaying) return;

    console.log('Mnemonic Match: Starting');

    this.isPlaying = true;
    this.isPaused = false;
    this.isGameOver = false;

    // Reset state
    this.score = 0;
    this.round = 1;
    this.correctAnswers = 0;
    this.streak = 0;
    this.maxStreak = 0;
    this.gameTime = 0;
    this.responseTimes = [];

    // Reset progress tracking
    this.sessionStats = {
      correctAnswers: 0,
      incorrectAnswers: 0,
      avgResponseTime: 0,
      hintsUsed: 0
    };

    // Start first round
    this.startRound();

    // Update UI
    this.updateUI();

    // Start game loop
    this.lastFrameTime = performance.now();
    this.roundStartTime = performance.now();
    requestAnimationFrame(this.gameLoop);

    // Play start sound
    if (window.audioManager) {
      audioManager.play('gameStart');
    }
  }

  /**
   * Start a new round
   */
  startRound() {
    this.selectedAnswer = null;
    this.isAnswerRevealed = false;
    this.feedbackAnimation = null;

    // Get kana pool
    let kanaPool = hiraganaData;
    if (this.includeKatakana && Math.random() > 0.7) {
      kanaPool = katakanaData;
    }

    // Select correct kana
    const shuffled = [...kanaPool].sort(() => Math.random() - 0.5);
    this.currentKana = shuffled[0];

    // Create options (correct + wrong answers)
    this.currentOptions = [this.currentKana];

    // Add wrong options
    const wrongOptions = shuffled.slice(1, this.optionCount);
    this.currentOptions.push(...wrongOptions);

    // Shuffle options
    this.currentOptions.sort(() => Math.random() - 0.5);

    // Start timer for this round
    this.roundStartTime = performance.now();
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
    this.roundStartTime = performance.now();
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

    // Calculate average response time
    if (this.responseTimes.length > 0) {
      this.sessionStats.avgResponseTime =
        this.responseTimes.reduce((a, b) => a + b, 0) / this.responseTimes.length;
    }

    // Update game stats in progress manager
    if (window.progressManager) {
      progressManager.recordGamePlayed('mnemonic-match', {
        score: this.score,
        won: won,
        stats: this.sessionStats,
        time: this.gameTime,
        accuracy: this.correctAnswers / this.maxRounds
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

    // Update animations
    this.updateAnimations(deltaTime);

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
   * Update animations
   */
  updateAnimations(deltaTime) {
    if (this.feedbackAnimation) {
      this.feedbackAnimation.life -= deltaTime / 1000;

      if (this.feedbackAnimation.life <= 0) {
        this.feedbackAnimation = null;
      }
    }
  }

  /**
   * Check game over conditions
   */
  checkGameOverConditions() {
    // All rounds completed
    if (this.round > this.maxRounds) {
      const won = this.correctAnswers >= this.maxRounds * 0.7; // 70% to win
      this.gameOver(won);
      return;
    }

    // Time up
    if (this.config.timeLimit && this.gameTime >= this.config.timeLimit * 1000) {
      this.gameOver(false);
      return;
    }
  }

  /**
   * Handle keyboard input
   */
  handleKeyDown(event) {
    if (!this.isPlaying) {
      if (this.isGameOver && (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ')) {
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

    // Number keys for quick answer
    if (!this.isAnswerRevealed && event.key >= '1' && event.key <= '5') {
      const index = parseInt(event.key) - 1;
      if (index < this.currentOptions.length) {
        this.selectAnswer(this.currentOptions[index]);
      }
      return;
    }

    // Check for hint
    if (event.key === 'h' || event.key === 'H') {
      this.showHint();
      return;
    }

    // Enter to continue after answer
    if (this.isAnswerRevealed && event.key === 'Enter') {
      this.nextRound();
      return;
    }
  }

  /**
   * Handle canvas click
   */
  handleClick(event) {
    if (!this.isPlaying || this.isPaused) return;

    if (this.isAnswerRevealed) {
      // Click anywhere to continue
      this.nextRound();
      return;
    }

    const rect = this.canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Check if any option was clicked
    const optionPositions = this.getOptionPositions();
    for (let i = 0; i < optionPositions.length; i++) {
      const pos = optionPositions[i];
      if (x >= pos.x && x <= pos.x + pos.width &&
          y >= pos.y && y <= pos.y + pos.height) {
        this.selectAnswer(this.currentOptions[i]);
        break;
      }
    }
  }

  /**
   * Get positions for option buttons
   */
  getOptionPositions() {
    const canvas = this.canvas;

    // Ensure canvas has valid dimensions
    if (!canvas.width || !canvas.height || canvas.width < 100 || canvas.height < 100) {
      // Return fallback positions
      const fallbackPositions = [];
      const fallbackY = 250;
      for (let i = 0; i < this.currentOptions.length; i++) {
        fallbackPositions.push({
          x: 50,
          y: fallbackY + i * 100,
          width: 200,
          height: 80
        });
      }
      return fallbackPositions;
    }

    const buttonCount = this.currentOptions.length;
    const maxButtonWidth = 300;
    const minButtonWidth = 200;
    const buttonHeight = 70;
    const gap = 12;
    const padding = 20;
    const headerHeight = 200; // Increased to accommodate question and mnemonic

    // Calculate available space
    const availableWidth = canvas.width - padding * 2;
    const availableHeight = canvas.height - padding - headerHeight;

    // Calculate button width based on canvas size
    const buttonWidth = Math.max(minButtonWidth, Math.min(maxButtonWidth, availableWidth * 0.7));

    // Calculate total height needed for all buttons
    const totalHeight = buttonCount * buttonHeight + (buttonCount - 1) * gap;

    // Check if buttons fit in available height
    if (totalHeight > availableHeight) {
      // Reduce button height to fit
      const newButtonHeight = Math.max(50, (availableHeight - (buttonCount - 1) * gap) / buttonCount);
      // Recalculate with new height
      return this.calculateButtonPositions(canvas, buttonCount, buttonWidth, newButtonHeight, gap, padding, headerHeight);
    }

    return this.calculateButtonPositions(canvas, buttonCount, buttonWidth, buttonHeight, gap, padding, headerHeight);
  }

  calculateButtonPositions(canvas, buttonCount, buttonWidth, buttonHeight, gap, padding, headerHeight) {
    const positions = [];
    const totalHeight = buttonCount * buttonHeight + (buttonCount - 1) * gap;
    const startX = (canvas.width - buttonWidth) / 2;
    const startY = headerHeight + (canvas.height - headerHeight - padding - totalHeight) / 2;

    for (let i = 0; i < buttonCount; i++) {
      positions.push({
        x: Math.max(padding, startX),
        y: Math.max(headerHeight, startY + i * (buttonHeight + gap)),
        width: Math.min(buttonWidth, canvas.width - padding * 2),
        height: buttonHeight
      });
    }

    return positions;
  }

  /**
   * Select an answer
   */
  selectAnswer(kana) {
    if (this.isAnswerRevealed) return;

    this.selectedAnswer = kana;
    this.isAnswerRevealed = true;

    const responseTime = performance.now() - this.roundStartTime;
    this.responseTimes.push(responseTime);

    const isCorrect = kana === this.currentKana;

    if (isCorrect) {
      this.correctAnswers++;
      this.streak++;
      if (this.streak > this.maxStreak) {
        this.maxStreak = this.streak;
      }

      // Calculate score with streak bonus
      const basePoints = 100;
      const streakBonus = Math.min(this.streak * 10, 50);
      const timeBonus = Math.max(0, Math.floor((5000 - responseTime) / 100));
      this.score += basePoints + streakBonus + timeBonus;

      this.sessionStats.correctAnswers++;

      // Play correct sound
      if (window.audioManager) {
        audioManager.play('correct');
      }

      this.feedbackAnimation = {
        type: 'correct',
        life: 1
      };
    } else {
      this.streak = 0;
      this.sessionStats.incorrectAnswers++;

      // Play wrong sound
      if (window.audioManager) {
        audioManager.play('wrong');
      }

      this.feedbackAnimation = {
        type: 'incorrect',
        life: 1
      };
    }

    this.updateUI();

    // Auto-advance after delay
    setTimeout(() => {
      if (this.isPlaying && !this.isPaused) {
        this.nextRound();
      }
    }, 2000);
  }

  /**
   * Move to next round
   */
  nextRound() {
    this.round++;
    if (this.round <= this.maxRounds) {
      this.startRound();
    }
  }

  /**
   * Show hint
   */
  showHint() {
    if (this.isAnswerRevealed || this.sessionStats.hintsUsed >= 5) {
      return;
    }

    this.sessionStats.hintsUsed++;

    // Create hint content
    const hintContent = document.getElementById('hint-content');
    const hintCost = document.getElementById('hint-cost');

    if (hintContent) {
      hintContent.innerHTML = `
        <div style="text-align: center;">
          <div style="font-size: 16px; color: var(--color-text-secondary); margin-bottom: 12px;">
            💡 The correct answer is:
          </div>
          <div style="font-size: 48px; font-weight: bold; color: var(--color-primary); margin-bottom: 16px;">
            ${this.currentKana.character}
          </div>
          <div style="font-size: 24px; font-weight: bold; color: var(--color-accent); margin-bottom: 12px;">
            ${this.currentKana.romaji}
          </div>
          <div style="font-size: 14px; color: var(--color-text-secondary); padding: 12px; background: var(--color-background-alt); border-radius: 8px;">
            ${this.currentKana.mnemonic}
          </div>
        </div>
      `;
    }

    if (hintCost) {
      hintCost.textContent = `Hint ${this.sessionStats.hintsUsed}/5 used`;
    }

    // Show modal
    const modal = document.getElementById('hint-modal');
    if (modal) {
      modal.classList.remove('hidden');
    }

    // Pause game
    this.pause();

    // Score penalty
    this.score = Math.max(0, this.score - 30);
    this.updateUI();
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

    ctx.fillText(won ? '完 成! Complete!' : 'Game Over', centerX, centerY - 80);

    ctx.font = '24px "Noto Sans JP", sans-serif';
    ctx.fillText(`Score: ${this.score}`, centerX, centerY - 20);
    ctx.fillText(`Correct: ${this.correctAnswers}/${this.maxRounds}`, centerX, centerY + 10);
    ctx.fillText(`Max Streak: ${this.maxStreak}`, centerX, centerY + 40);

    if (this.sessionStats.avgResponseTime > 0) {
      const avgTime = Math.round(this.sessionStats.avgResponseTime / 1000);
      ctx.fillText(`Avg Time: ${avgTime}s`, centerX, centerY + 70);
    }

    // Return to hub instruction
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.font = '16px "Noto Sans JP", sans-serif';
    ctx.fillText('Click or press ESC/Enter to return to hub', centerX, centerY + 110);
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
   * Update UI elements
   */
  updateUI() {
    // Update score
    const scoreEl = document.getElementById('score-value');
    if (scoreEl) scoreEl.textContent = this.score.toLocaleString();

    // Update combo (showing round progress)
    const comboCount = document.getElementById('combo-count');
    if (comboCount) comboCount.textContent = `${this.round}/${this.maxRounds}`;

    // Update combo multiplier (showing streak)
    const comboMultiplier = document.getElementById('combo-multiplier');
    if (comboMultiplier) comboMultiplier.textContent = `${this.streak}🔥`;

    // Update combo tier based on streak
    const comboEl = document.getElementById('combo-display');
    if (comboEl && this.streak > 0) {
      comboEl.classList.remove('combo--1x', 'combo--2x', 'combo--3x', 'combo--4x', 'combo--5x');
      const tier = Math.min(Math.floor(this.streak / 3) + 1, 5);
      comboEl.classList.add(`combo--${tier}x`);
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

    // Draw round counter
    this.drawRoundCounter(ctx, canvas);

    // Draw question (kana character)
    this.drawQuestion(ctx, canvas);

    // Draw mnemonic hint
    this.drawMnemonic(ctx, canvas);

    // Draw options
    this.drawOptions(ctx, canvas);

    // Draw feedback animation
    if (this.feedbackAnimation) {
      this.drawFeedback(ctx, canvas);
    }

    // Draw timer (if time limit)
    if (this.config.timeLimit) {
      this.drawTimer(ctx, canvas);
    }
  }

  /**
   * Draw round counter
   */
  drawRoundCounter(ctx, canvas) {
    ctx.fillStyle = '#8A8A8A';
    ctx.font = '16px "Noto Sans JP", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`Round ${this.round} of ${this.maxRounds}`, canvas.width / 2, 25);
  }

  /**
   * Draw question (kana character)
   */
  drawQuestion(ctx, canvas) {
    // Ensure canvas has valid dimensions
    if (!canvas.width || !canvas.height) return;

    const centerY = Math.min(90, canvas.height * 0.12);

    // Kana character
    const fontSize = Math.min(80, canvas.width * 0.15);
    ctx.fillStyle = '#1F2937';
    ctx.font = `bold ${fontSize}px "Noto Sans JP", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.currentKana.character, canvas.width / 2, centerY);

    // Label
    ctx.fillStyle = '#6B7280';
    ctx.font = '13px "Noto Sans JP", sans-serif';
    ctx.fillText('Which mnemonic matches this kana?', canvas.width / 2, centerY + fontSize / 2 + 20);
  }

  /**
   * Draw mnemonic hint
   */
  drawMnemonic(ctx, canvas) {
    // Ensure canvas has valid dimensions
    if (!canvas.width || !canvas.height) return;

    const centerY = Math.min(160, canvas.height * 0.2);

    ctx.fillStyle = '#6366F1';
    ctx.font = '14px "Noto Sans JP", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Truncate mnemonic if too long
    const mnemonic = this.currentKana.mnemonic;
    const displayMnemonic = mnemonic.length > 50 ? mnemonic.substring(0, 47) + '...' : mnemonic;

    ctx.fillText(`💭 "${displayMnemonic}"`, canvas.width / 2, centerY);
  }

  /**
   * Draw option buttons
   */
  drawOptions(ctx, canvas) {
    const positions = this.getOptionPositions();

    positions.forEach((pos, index) => {
      const kana = this.currentOptions[index];
      const isSelected = this.selectedAnswer === kana;
      const isCorrect = kana === this.currentKana;

      // Button background
      let bgColor = '#FFFFFF';
      if (this.isAnswerRevealed) {
        if (isCorrect) {
          bgColor = '#10B981';
        } else if (isSelected && !isCorrect) {
          bgColor = '#EF4444';
        }
      }

      ctx.fillStyle = bgColor;
      ctx.beginPath();
      ctx.roundRect(pos.x, pos.y, pos.width, pos.height, 12);
      ctx.fill();

      // Border
      ctx.strokeStyle = this.isAnswerRevealed ? bgColor : '#E5E7EB';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Number indicator
      ctx.fillStyle = this.isAnswerRevealed && isSelected ? '#FFFFFF' : '#6B7280';
      ctx.font = '14px "Noto Sans JP", sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(`${index + 1}.`, pos.x + 16, pos.y + 16);

      // Kana character
      ctx.fillStyle = this.isAnswerRevealed ? '#FFFFFF' : '#1F2937';
      ctx.font = 'bold 36px "Noto Sans JP", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(kana.character, pos.x + pos.width / 2, pos.y + pos.height / 2);

      // Romaji (show on correct answer or hint)
      if (this.isAnswerRevealed && isCorrect) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = '16px "Roboto Mono", sans-serif';
        ctx.fillText(kana.romaji, pos.x + pos.width / 2, pos.y + pos.height / 2 + 30);
      }

      // Checkmark for correct answer
      if (this.isAnswerRevealed && isCorrect) {
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '24px "Noto Sans JP", sans-serif';
        ctx.fillText('✓', pos.x + pos.width - 20, pos.y + 20);
      }
    });
  }

  /**
   * Draw feedback animation
   */
  drawFeedback(ctx, canvas) {
    const { type, life } = this.feedbackAnimation;

    ctx.save();
    ctx.globalAlpha = life;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    if (type === 'correct') {
      ctx.fillStyle = '#10B981';
      ctx.font = 'bold 48px "Noto Sans JP", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('✓ Correct!', centerX, centerY);

      // Streak indicator
      if (this.streak > 1) {
        ctx.font = '24px "Noto Sans JP", sans-serif';
        ctx.fillText(`${this.streak} in a row!`, centerX, centerY + 40);
      }
    } else {
      ctx.fillStyle = '#EF4444';
      ctx.font = 'bold 48px "Noto Sans JP", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('✗ Not quite!', centerX, centerY);

      ctx.font = '18px "Noto Sans JP", sans-serif';
      ctx.fillText(`The answer was: ${this.currentKana.character} (${this.currentKana.romaji})`, centerX, centerY + 40);
    }

    ctx.restore();
  }

  /**
   * Draw timer bar
   */
  drawTimer(ctx, canvas) {
    const timeRemaining = Math.max(0, this.config.timeLimit - this.gameTime / 1000);
    const timePercentage = timeRemaining / this.config.timeLimit;

    const barWidth = canvas.width - 40;
    const barHeight = 8;
    const x = 20;
    const y = canvas.height - 20;

    // Background
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.beginPath();
    ctx.roundRect(x, y - barHeight, barWidth, barHeight, barHeight / 2);
    ctx.fill();

    // Fill
    let color = '#4CAF50';
    if (timePercentage < 0.3) color = '#F44336';
    else if (timePercentage < 0.6) color = '#FF9800';

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y - barHeight, barWidth * timePercentage, barHeight, barHeight / 2);
    ctx.fill();

    // Time text
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '14px "Noto Sans JP", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${Math.ceil(timeRemaining)}s`, canvas.width / 2, y - 20);
  }

  /**
   * Clean up
   */
  destroy() {
    document.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('resize', this.handleResize);
    this.canvas.removeEventListener('click', this.handleClick);
    this.isPlaying = false;
    this.isGameOver = false;
  }

  /**
   * Get game statistics
   */
  getStats() {
    return {
      score: this.score,
      round: this.round,
      maxRounds: this.maxRounds,
      correctAnswers: this.correctAnswers,
      streak: this.streak,
      maxStreak: this.maxStreak,
      time: this.gameTime,
      accuracy: this.correctAnswers / this.round || 0
    };
  }
}

export default MnemonicMatchGame;
