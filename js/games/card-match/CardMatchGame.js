/**
 * Card Match Game
 * Match kana characters to their romaji readings in a memory card game
 */

import { hiraganaData } from '../../data/hiragana.js';
import { katakanaData } from '../../data/katakana.js';

class CardMatchGame {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');

    // Game configuration
    this.config = {
      difficulty: options.difficulty || 'medium',
      includeKatakana: options.includeKatakana || false,
      timeLimit: options.timeLimit || 120,
      ...options
    };

    // Game state
    this.isPlaying = false;
    this.isPaused = false;
    this.isGameOver = false;
    this.score = 0;
    this.moves = 0;
    this.matches = 0;
    this.totalPairs = 0;
    this.gameTime = 0;

    // Cards
    this.cards = [];
    this.flippedCards = [];
    this.matchedPairs = [];

    // Animation
    this.flipAnimations = [];
    this.matchAnimations = [];

    // Timing
    this.lastFrameTime = 0;
    this.canFlip = true;

    // Grid settings
    this.gridCols = 4;
    this.gridRows = 4;

    // Progress tracking
    this.sessionStats = {
      correctMatches: 0,
      incorrectFlips: 0,
      hintsUsed: 0,
      perfectGames: 0
    };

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
      easy: { pairs: 6, timeLimit: 180, includeKatakana: false, gridCols: 3, gridRows: 4 },
      medium: { pairs: 8, timeLimit: 120, includeKatakana: false, gridCols: 4, gridRows: 4 },
      hard: { pairs: 12, timeLimit: 90, includeKatakana: true, gridCols: 4, gridRows: 6 },
      expert: { pairs: 16, timeLimit: 60, includeKatakana: true, gridCols: 4, gridRows: 8 }
    };

    const settings = difficulties[this.config.difficulty] || difficulties.medium;

    this.totalPairs = settings.pairs;
    this.config.timeLimit = settings.timeLimit;
    this.includeKatakana = settings.includeKatakana;
    this.gridCols = settings.gridCols;
    this.gridRows = settings.gridRows;
  }

  /**
   * Initialize the game
   */
  init() {
    console.log('Card Match: Initializing');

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

    console.log('Card Match: Starting');

    this.isPlaying = true;
    this.isPaused = false;
    this.isGameOver = false;

    // Reset state
    this.score = 0;
    this.moves = 0;
    this.matches = 0;
    this.gameTime = 0;
    this.flippedCards = [];
    this.matchedPairs = [];
    this.flipAnimations = [];
    this.matchAnimations = [];
    this.canFlip = true;

    // Reset progress tracking
    this.sessionStats = {
      correctMatches: 0,
      incorrectFlips: 0,
      hintsUsed: 0,
      perfectGames: 0
    };

    // Generate cards
    this.generateCards();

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
   * Generate card pairs
   */
  generateCards() {
    // Get kana pool
    let kanaPool = hiraganaData;
    if (this.includeKatakana && Math.random() > 0.5) {
      kanaPool = katakanaData;
    }

    // Shuffle and select pairs
    const shuffled = [...kanaPool].sort(() => Math.random() - 0.5);
    const selectedKana = shuffled.slice(0, this.totalPairs);

    // Create card pairs (kana + romaji)
    this.cards = [];
    selectedKana.forEach((kana, index) => {
      // Kana card
      this.cards.push({
        id: index * 2,
        pairId: index,
        type: 'kana',
        content: kana.character,
        kana: kana,
        isFlipped: false,
        isMatched: false,
        x: 0,
        y: 0,
        width: 0,
        height: 0,
        flipProgress: 0
      });

      // Romaji card
      this.cards.push({
        id: index * 2 + 1,
        pairId: index,
        type: 'romaji',
        content: kana.romaji,
        kana: kana,
        isFlipped: false,
        isMatched: false,
        x: 0,
        y: 0,
        width: 0,
        height: 0,
        flipProgress: 0
      });
    });

    // Shuffle cards
    this.cards.sort(() => Math.random() - 0.5);

    // Calculate card positions
    this.calculateCardPositions();
  }

  /**
   * Calculate card positions for grid layout
   */
  calculateCardPositions() {
    const canvas = this.canvas;

    // Ensure canvas has valid dimensions
    if (!canvas.width || !canvas.height || canvas.width < 100 || canvas.height < 100) {
      console.warn('Canvas dimensions not valid yet, skipping card position calculation');
      return;
    }

    const padding = 20;
    const gap = 12;

    const availableWidth = canvas.width - padding * 2;
    const availableHeight = canvas.height - padding * 2;

    // Calculate card size based on available space
    const maxCardWidth = (availableWidth - (this.gridCols - 1) * gap) / this.gridCols;
    const maxCardHeight = (availableHeight - (this.gridRows - 1) * gap) / this.gridRows;

    // Use the smaller dimension to ensure cards fit, with additional padding for UI elements
    const headerHeight = 60; // Space for timer and progress
    const availableHeightForCards = availableHeight - headerHeight;
    const maxCardHeightWithHeader = (availableHeightForCards - (this.gridRows - 1) * gap) / this.gridRows;

    const cardSize = Math.min(maxCardWidth, maxCardHeightWithHeader * 0.7);
    const cardWidth = Math.max(60, Math.min(cardSize, 150)); // Clamp width between 60 and 150
    const cardHeight = cardWidth * 1.4;

    // Center the grid in the available space
    const totalGridWidth = this.gridCols * cardWidth + (this.gridCols - 1) * gap;
    const totalGridHeight = this.gridRows * cardHeight + (this.gridRows - 1) * gap;
    const startX = Math.max(padding, padding + (availableWidth - totalGridWidth) / 2);
    const startY = Math.max(padding + headerHeight, padding + headerHeight + (availableHeightForCards - totalGridHeight) / 2);

    this.cards.forEach((card, index) => {
      const col = index % this.gridCols;
      const row = Math.floor(index / this.gridCols);

      card.x = startX + col * (cardWidth + gap);
      card.y = startY + row * (cardHeight + gap);
      card.width = cardWidth;
      card.height = cardHeight;
    });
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
      progressManager.recordGamePlayed('card-match', {
        score: this.score,
        won: won,
        stats: this.sessionStats,
        time: this.gameTime,
        moves: this.moves
      });

      // Track perfect games
      if (won && this.moves === this.totalPairs) {
        this.sessionStats.perfectGames++;
      }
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
   * Update flip and match animations
   */
  updateAnimations(deltaTime) {
    // Update flip animations
    this.flipAnimations = this.flipAnimations.filter(anim => {
      anim.progress += deltaTime / 150; // 150ms flip duration

      if (anim.progress >= 1) {
        anim.progress = 1;
        anim.card.flipProgress = anim.isFlipping ? 1 : 0;
        anim.card.isFlipped = anim.isFlipping;
        return false; // Remove completed animation
      }

      anim.card.flipProgress = anim.progress;
      return true;
    });

    // Update match animations
    this.matchAnimations = this.matchAnimations.filter(anim => {
      anim.life -= deltaTime / 1000; // Fade out over 1 second
      return anim.life > 0;
    });
  }

  /**
   * Check game over conditions
   */
  checkGameOverConditions() {
    // All pairs matched
    if (this.matches >= this.totalPairs) {
      this.gameOver(true);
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

    // Check for hint
    if (event.key === 'h' || event.key === 'H') {
      this.showHint();
      return;
    }
  }

  /**
   * Handle canvas click
   */
  handleClick(event) {
    if (!this.isPlaying || this.isPaused || !this.canFlip) return;

    const rect = this.canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Check if any card was clicked
    for (const card of this.cards) {
      if (this.isCardClicked(card, x, y) && !card.isFlipped && !card.isMatched) {
        this.flipCard(card);
        break;
      }
    }
  }

  /**
   * Check if point is inside card
   */
  isCardClicked(card, x, y) {
    return x >= card.x && x <= card.x + card.width &&
           y >= card.y && y <= card.y + card.height;
  }

  /**
   * Flip a card
   */
  flipCard(card) {
    this.flippedCards.push(card);

    // Add flip animation
    this.flipAnimations.push({
      card: card,
      progress: 0,
      isFlipping: true
    });

    // Check for match when 2 cards are flipped
    if (this.flippedCards.length === 2) {
      this.canFlip = false;
      this.moves++;
      this.updateUI();

      setTimeout(() => this.checkMatch(), 600);
    }
  }

  /**
   * Check if flipped cards match
   */
  checkMatch() {
    const [card1, card2] = this.flippedCards;

    if (card1.pairId === card2.pairId) {
      // Match!
      card1.isMatched = true;
      card2.isMatched = true;
      this.matches++;

      // Update score
      const basePoints = 100;
      const timeBonus = Math.max(0, 50 - Math.floor(this.moves - this.matches));
      this.score += basePoints + timeBonus;

      // Add match animation
      this.matchAnimations.push({
        x: (card1.x + card2.x) / 2 + card1.width / 2,
        y: (card1.y + card2.y) / 2 + card1.height / 2,
        life: 1
      });

      // Update stats
      this.sessionStats.correctMatches++;

      // Play correct sound
      if (window.audioManager) {
        audioManager.play('correct');
      }

      this.updateUI();
    } else {
      // No match - flip back
      this.flipAnimations.push({
        card: card1,
        progress: 0,
        isFlipping: false
      });
      this.flipAnimations.push({
        card: card2,
        progress: 0,
        isFlipping: false
      });

      card1.isFlipped = false;
      card2.isFlipped = false;

      // Update stats
      this.sessionStats.incorrectFlips++;

      // Play wrong sound
      if (window.audioManager) {
        audioManager.play('wrong');
      }

      // Penalty
      this.score = Math.max(0, this.score - 10);
      this.updateUI();
    }

    this.flippedCards = [];
    this.canFlip = true;
  }

  /**
   * Show hint
   */
  showHint() {
    if (this.sessionStats.hintsUsed >= 3) {
      // Max hints reached
      return;
    }

    // Find a random unmatched pair
    const unmatchedCards = this.cards.filter(c => !c.isMatched);
    if (unmatchedCards.length < 2) return;

    const randomCard = unmatchedCards[Math.floor(Math.random() * unmatchedCards.length)];
    const pairCard = this.cards.find(c => c.pairId === randomCard.pairId && c.id !== randomCard.id);

    if (!pairCard) return;

    // Create hint content
    const hintContent = document.getElementById('hint-content');
    const hintCost = document.getElementById('hint-cost');

    if (hintContent) {
      hintContent.innerHTML = `
        <div style="text-align: center;">
          <div style="font-size: 16px; color: var(--color-text-secondary); margin-bottom: 12px;">
            💡 Match these:
          </div>
          <div style="display: flex; justify-content: center; gap: 32px; align-items: center;">
            <div style="font-size: 48px; font-weight: bold; color: var(--color-primary);">
              ${randomCard.type === 'kana' ? randomCard.content : pairCard.content}
            </div>
            <div style="font-size: 24px; color: var(--color-text-secondary);">
              ↔
            </div>
            <div style="font-size: 32px; font-weight: bold; color: var(--color-accent);">
              ${randomCard.type === 'romaji' ? randomCard.content : pairCard.content}
            </div>
          </div>
          <div style="margin-top: 16px; padding: 12px; background: var(--color-background-alt); border-radius: 8px;">
            <div style="font-size: 14px; color: var(--color-text-secondary); margin-bottom: 4px;">Mnemonic:</div>
            <div style="font-size: 14px; color: var(--color-text-primary);">${randomCard.kana.mnemonic}</div>
          </div>
        </div>
      `;
    }

    if (hintCost) {
      this.sessionStats.hintsUsed++;
      hintCost.textContent = `Hint ${this.sessionStats.hintsUsed}/3 used`;
    }

    // Show modal
    const modal = document.getElementById('hint-modal');
    if (modal) {
      modal.classList.remove('hidden');
    }

    // Pause game
    this.pause();

    // Score penalty
    this.score = Math.max(0, this.score - 50);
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
    ctx.fillText(`Moves: ${this.moves}`, centerX, centerY + 10);
    ctx.fillText(`Matches: ${this.matches}/${this.totalPairs}`, centerX, centerY + 40);

    if (won && this.moves === this.totalPairs) {
      ctx.fillStyle = '#FFD700';
      ctx.fillText('🏆 Perfect Game!', centerX, centerY + 70);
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
    this.calculateCardPositions();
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

    // Update combo (disabled for this game, but keep element)
    const comboCount = document.getElementById('combo-count');
    if (comboCount) comboCount.textContent = this.moves.toString();
  }

  /**
   * Render the game
   */
  render() {
    const ctx = this.ctx;
    const canvas = this.canvas;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw timer (if time limit)
    if (this.config.timeLimit) {
      this.drawTimer(ctx, canvas);
    }

    // Draw cards
    this.cards.forEach(card => {
      this.drawCard(ctx, card);
    });

    // Draw match animations
    this.matchAnimations.forEach(anim => {
      this.drawMatchEffect(ctx, anim);
    });

    // Draw game over overlay
    if (this.isGameOver) {
      // Game over is drawn separately
    }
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
    const y = 20;

    // Background
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.beginPath();
    ctx.roundRect(x, y, barWidth, barHeight, barHeight / 2);
    ctx.fill();

    // Fill
    let color = '#4CAF50';
    if (timePercentage < 0.3) color = '#F44336';
    else if (timePercentage < 0.6) color = '#FF9800';

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, barWidth * timePercentage, barHeight, barHeight / 2);
    ctx.fill();

    // Time text
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '14px "Noto Sans JP", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${Math.ceil(timeRemaining)}s`, canvas.width / 2, y + 22);
  }

  /**
   * Draw a single card
   */
  drawCard(ctx, card) {
    const { x, y, width, height, flipProgress, isFlipped, isMatched } = card;

    ctx.save();

    // Card shadow
    if (flipProgress < 0.5) {
      ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 4;
    }

    // Card background
    const scaleX = Math.abs(Math.cos(flipProgress * Math.PI));
    ctx.translate(x + width / 2, y + height / 2);
    ctx.scale(scaleX, 1);

    // Draw card back (if not flipped)
    if (flipProgress < 0.5) {
      ctx.fillStyle = '#6366F1';
      ctx.beginPath();
      ctx.roundRect(-width / 2, -height / 2, width, height, 12);
      ctx.fill();

      // Pattern
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.font = `${width / 3}px "Noto Sans JP"`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('あ', 0, 0);
    }
    // Draw card front
    else {
      // Background
      let bgColor = isMatched ? '#10B981' : '#FFFFFF';
      ctx.fillStyle = bgColor;
      ctx.beginPath();
      ctx.roundRect(-width / 2, -height / 2, width, height, 12);
      ctx.fill();

      // Border
      ctx.strokeStyle = isMatched ? '#059669' : '#E5E7EB';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Content
      if (card.type === 'kana') {
        ctx.fillStyle = '#1F2937';
        ctx.font = `bold ${height * 0.5}px "Noto Sans JP"`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(card.content, 0, 0);
      } else {
        ctx.fillStyle = '#6366F1';
        ctx.font = `${height * 0.4}px "Roboto Mono"`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(card.content, 0, 0);
      }

      // Matched indicator
      if (isMatched) {
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `${height * 0.3}px "Noto Sans JP"`;
        ctx.fillText('✓', width / 2 - 10, height / 2 - 10);
      }
    }

    ctx.restore();
  }

  /**
   * Draw match effect
   */
  drawMatchEffect(ctx, anim) {
    const { x, y, life } = anim;

    ctx.save();
    ctx.globalAlpha = life;
    ctx.fillStyle = '#10B981';

    // Draw expanding ring
    const radius = (1 - life) * 50 + 20;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Draw checkmark
    ctx.font = 'bold 32px "Noto Sans JP"';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✓', x, y);

    ctx.restore();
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
      moves: this.moves,
      matches: this.matches,
      totalPairs: this.totalPairs,
      time: this.gameTime,
      accuracy: this.sessionStats.correctMatches / (this.sessionStats.correctMatches + this.sessionStats.incorrectFlips) || 0
    };
  }
}

export default CardMatchGame;
