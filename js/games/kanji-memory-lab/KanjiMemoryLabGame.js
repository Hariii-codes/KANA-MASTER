/**
 * Kanji Memory Lab Game
 * Flashcard/review game with spaced repetition for learning kanji
 */

import { kanjiData } from '../../data/kanji.js';

class KanjiMemoryLabGame {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');

    // Game configuration
    this.config = {
      mode: options.mode || 'flashcard', // flashcard, quiz, writing
      difficulty: options.difficulty || 'medium',
      includeStrokeOrder: options.includeStrokeOrder !== false,
      timeLimit: options.timeLimit || null,
      ...options
    };

    // Game state
    this.isPlaying = false;
    this.isPaused = false;
    this.isGameOver = false;
    this.score = 0;
    this.sessionKanji = [];
    this.currentKanjiIndex = 0;
    this.currentKanji = null;
    this.showAnswer = false;
    this.sessionStartTime = 0;
    this.gameTime = 0;

    // Review mode
    this.reviewQueue = [];
    this.masteredKanji = [];
    this.learningKanji = [];
    this.difficultKanji = [];

    // Quiz mode
    this.quizScore = 0;
    this.quizTotal = 0;
    this.currentQuizOptions = [];
    this.selectedAnswer = null;

    // Flashcard mode
    this.flashcardDirection = 'kanji_to_meaning'; // or meaning_to_kanji, reading
    this.ratings = []; // again, hard, good, easy

    // Animation
    this.cardFlip = 0;
    this.isFlipping = false;
    this.feedbackAnimation = null;

    // Timing
    this.lastFrameTime = 0;
    this.cardStartTime = 0;

    // Progress tracking
    this.sessionStats = {
      totalReviewed: 0,
      correctAnswers: 0,
      incorrectAnswers: 0,
      averageRating: 0,
      streaks: 0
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
      easy: { kanjiCount: 5, timePerCard: 30, showHints: true },
      medium: { kanjiCount: 10, timePerCard: 20, showHints: true },
      hard: { kanjiCount: 15, timePerCard: 15, showHints: false },
      expert: { kanjiCount: 20, timePerCard: 10, showHints: false }
    };

    const settings = difficulties[this.config.difficulty] || difficulties.medium;

    this.kanjiCount = settings.kanjiCount;
    this.timePerCard = settings.timePerCard;
    this.showHints = settings.showHints;
  }

  /**
   * Initialize the game
   */
  init() {
    console.log('Kanji Memory Lab: Initializing');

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

    console.log('Kanji Memory Lab: Starting');

    this.isPlaying = true;
    this.isPaused = false;
    this.isGameOver = false;

    // Reset state
    this.score = 0;
    this.currentKanjiIndex = 0;
    this.showAnswer = false;
    this.gameTime = 0;
    this.masteredKanji = [];
    this.learningKanji = [];
    this.difficultKanji = [];

    // Reset progress tracking
    this.sessionStats = {
      totalReviewed: 0,
      correctAnswers: 0,
      incorrectAnswers: 0,
      averageRating: 0,
      streaks: 0
    };

    this.ratings = [];

    // Select kanji for session
    this.selectSessionKanji();

    // Start first card
    this.showNextCard();

    // Update UI
    this.updateUI();

    // Start game loop
    this.lastFrameTime = performance.now();
    this.sessionStartTime = performance.now();
    requestAnimationFrame(this.gameLoop);

    // Play start sound
    if (window.audioManager) {
      audioManager.play('gameStart');
    }
  }

  /**
   * Select kanji for this session
   */
  selectSessionKanji() {
    // Shuffle kanji data and select based on difficulty
    const shuffled = [...kanjiData].sort(() => Math.random() - 0.5);
    this.sessionKanji = shuffled.slice(0, this.kanjiCount);
  }

  /**
   * Show next kanji card
   */
  showNextCard() {
    if (this.currentKanjiIndex >= this.sessionKanji.length) {
      this.finishSession();
      return;
    }

    this.currentKanji = this.sessionKanji[this.currentKanjiIndex];
    this.showAnswer = false;
    this.selectedAnswer = null;
    this.cardFlip = 0;
    this.isFlipping = false;
    this.cardStartTime = performance.now();

    // Generate quiz options if in quiz mode
    if (this.config.mode === 'quiz') {
      this.generateQuizOptions();
    }
  }

  /**
   * Generate quiz options
   */
  generateQuizOptions() {
    const options = [this.currentKanji];
    const otherKanji = kanjiData.filter(k => k.id !== this.currentKanji.id);
    const shuffled = otherKanji.sort(() => Math.random() - 0.5);

    // Add 3 wrong answers
    options.push(...shuffled.slice(0, 3));
    this.currentQuizOptions = options.sort(() => Math.random() - 0.5);
  }

  /**
   * Rate the current card (flashcard mode)
   */
  rateCard(rating) {
    if (this.showAnswer) {
      this.ratings.push(rating);

      // Update score based on rating
      const points = { again: 0, hard: 25, good: 50, easy: 100 };
      this.score += points[rating] || 0;

      // Categorize kanji
      if (rating === 'easy') {
        this.masteredKanji.push(this.currentKanji);
      } else if (rating === 'again') {
        this.difficultKanji.push(this.currentKanji);
      } else {
        this.learningKanji.push(this.currentKanji);
      }

      this.sessionStats.totalReviewed++;

      // Move to next card
      this.currentKanjiIndex++;
      this.showNextCard();
    } else {
      // Flip card to show answer
      this.flipCard();
    }
  }

  /**
   * Submit quiz answer
   */
  submitQuizAnswer(answer) {
    this.selectedAnswer = answer;
    this.showAnswer = true;

    const isCorrect = answer.id === this.currentKanji.id;

    if (isCorrect) {
      this.quizScore++;
      this.sessionStats.correctAnswers++;
      this.score += 100;
      this.feedbackAnimation = { type: 'correct', life: 1 };
    } else {
      this.sessionStats.incorrectAnswers++;
      this.feedbackAnimation = { type: 'incorrect', life: 1 };
    }

    this.quizTotal++;
    this.sessionStats.totalReviewed++;

    if (window.audioManager) {
      audioManager.play(isCorrect ? 'correct' : 'wrong');
    }

    this.updateUI();

    // Auto-advance after delay
    setTimeout(() => {
      if (this.isPlaying && !this.isPaused) {
        this.currentKanjiIndex++;
        this.showNextCard();
      }
    }, 2000);
  }

  /**
   * Flip the card to show answer
   */
  flipCard() {
    if (!this.isFlipping) {
      this.isFlipping = true;
      this.showAnswer = true;

      if (window.audioManager) {
        audioManager.play('cardFlip');
      }
    }
  }

  /**
   * Finish the session
   */
  finishSession() {
    this.isPlaying = false;
    this.isPaused = false;
    this.isGameOver = true;

    // Calculate average rating
    if (this.ratings.length > 0) {
      const ratingValues = { again: 1, hard: 2, good: 3, easy: 4 };
      const sum = this.ratings.reduce((acc, r) => acc + ratingValues[r], 0);
      this.sessionStats.averageRating = sum / this.ratings.length;
    }

    // Update game stats in progress manager
    if (window.progressManager) {
      progressManager.recordGamePlayed('kanji-memory-lab', {
        score: this.score,
        won: true,
        stats: this.sessionStats,
        time: this.gameTime,
        mode: this.config.mode
      });
    }

    if (window.audioManager) {
      audioManager.play('gameComplete');
    }

    this.showGameOverScreen(true);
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

    // Update flip animation
    if (this.isFlipping) {
      this.cardFlip += deltaTime / 200; // 200ms flip duration
      if (this.cardFlip >= 1) {
        this.cardFlip = 1;
        this.isFlipping = false;
      }
    }

    // Update feedback animation
    if (this.feedbackAnimation) {
      this.feedbackAnimation.life -= deltaTime / 1000;
      if (this.feedbackAnimation.life <= 0) {
        this.feedbackAnimation = null;
      }
    }

    // Render
    this.render();

    // Continue loop
    if (this.isPlaying) {
      requestAnimationFrame(this.gameLoop);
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

    // Space to flip card
    if (event.key === ' ' && !this.showAnswer && this.config.mode === 'flashcard') {
      this.flipCard();
      return;
    }

    // Number keys for rating (flashcard mode)
    if (this.showAnswer && this.config.mode === 'flashcard') {
      if (event.key === '1') this.rateCard('again');
      else if (event.key === '2') this.rateCard('hard');
      else if (event.key === '3') this.rateCard('good');
      else if (event.key === '4') this.rateCard('easy');
      return;
    }

    // Number keys for quiz answers
    if (!this.showAnswer && this.config.mode === 'quiz') {
      if (event.key >= '1' && event.key <= '4') {
        const index = parseInt(event.key) - 1;
        if (index < this.currentQuizOptions.length) {
          this.submitQuizAnswer(this.currentQuizOptions[index]);
        }
        return;
      }
    }

    // Enter to flip card
    if (event.key === 'Enter' && !this.showAnswer && this.config.mode === 'flashcard') {
      this.flipCard();
    }
  }

  /**
   * Handle canvas click
   */
  handleClick(event) {
    if (!this.isPlaying || this.isPaused) return;

    const rect = this.canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Flashcard mode - click card to flip
    if (this.config.mode === 'flashcard') {
      if (!this.showAnswer) {
        this.flipCard();
      } else {
        // Check rating button clicks
        const buttons = this.getRatingButtonPositions();
        for (const [rating, pos] of Object.entries(buttons)) {
          if (x >= pos.x && x <= pos.x + pos.width &&
              y >= pos.y && y <= pos.y + pos.height) {
            this.rateCard(rating);
            return;
          }
        }
      }
    }

    // Quiz mode - check answer clicks
    if (this.config.mode === 'quiz' && !this.showAnswer) {
      const options = this.getQuizOptionPositions();
      for (let i = 0; i < options.length; i++) {
        const pos = options[i];
        if (x >= pos.x && x <= pos.x + pos.width &&
            y >= pos.y && y <= pos.y + pos.height) {
          this.submitQuizAnswer(this.currentQuizOptions[i]);
          return;
        }
      }
    }
  }

  /**
   * Get rating button positions
   */
  getRatingButtonPositions() {
    const canvas = this.canvas;

    // Ensure canvas has valid dimensions
    if (!canvas.width || !canvas.height || canvas.width < 200) {
      // Return fallback positions
      return {
        again: { x: 20, y: 300, width: 100, height: 40 },
        hard: { x: 130, y: 300, width: 100, height: 40 },
        good: { x: 240, y: 300, width: 100, height: 40 },
        easy: { x: 350, y: 300, width: 100, height: 40 }
      };
    }

    const buttonWidth = Math.min(100, (canvas.width - 60) / 4);
    const buttonHeight = 40;
    const gap = 8;
    const padding = 20;
    const headerSpace = 300; // Space for the card

    const y = Math.max(headerSpace, canvas.height - buttonHeight - padding);
    const totalWidth = 4 * buttonWidth + 3 * gap;
    let x = Math.max(padding, (canvas.width - totalWidth) / 2);

    return {
      again: { x, y, width: buttonWidth, height: buttonHeight },
      hard: { x: x + buttonWidth + gap, y, width: buttonWidth, height: buttonHeight },
      good: { x: x + 2 * (buttonWidth + gap), y, width: buttonWidth, height: buttonHeight },
      easy: { x: x + 3 * (buttonWidth + gap), y, width: buttonWidth, height: buttonHeight }
    };
  }

  /**
   * Get quiz option positions
   */
  getQuizOptionPositions() {
    const canvas = this.canvas;

    // Ensure canvas has valid dimensions
    if (!canvas.width || !canvas.height || canvas.width < 100) {
      // Return fallback positions
      const fallbackPositions = [];
      for (let i = 0; i < this.currentQuizOptions.length; i++) {
        fallbackPositions.push({
          x: 50,
          y: 200 + i * 60,
          width: 200,
          height: 50
        });
      }
      return fallbackPositions;
    }

    const maxOptionWidth = 250;
    const minOptionWidth = 150;
    const optionHeight = 50;
    const gap = 8;
    const padding = 20;
    const headerSpace = 150;

    const availableWidth = canvas.width - padding * 2;
    const optionWidth = Math.max(minOptionWidth, Math.min(maxOptionWidth, availableWidth * 0.7));

    const positions = [];
    const startY = Math.max(headerSpace, canvas.height * 0.35);
    const centerX = canvas.width / 2;

    for (let i = 0; i < this.currentQuizOptions.length; i++) {
      positions.push({
        x: Math.max(padding, centerX - optionWidth / 2),
        y: startY + i * (optionHeight + gap),
        width: Math.min(optionWidth, canvas.width - padding * 2),
        height: optionHeight
      });
    }

    return positions;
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

    // Update progress
    const comboCount = document.getElementById('combo-count');
    if (comboCount) {
      if (this.config.mode === 'quiz') {
        comboCount.textContent = `${this.quizScore}/${this.quizTotal}`;
      } else {
        comboCount.textContent = `${this.currentKanjiIndex + 1}/${this.sessionKanji.length}`;
      }
    }

    // Update multiplier (showing mastery)
    const comboMultiplier = document.getElementById('combo-multiplier');
    if (comboMultiplier) {
      const masteryLevel = this.masteredKanji.length;
      comboMultiplier.textContent = masteryLevel > 0 ? `${masteryLevel} mastered` : '1x';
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

    // Draw progress
    this.drawProgress(ctx, canvas);

    if (this.config.mode === 'flashcard') {
      this.renderFlashcardMode(ctx, canvas);
    } else if (this.config.mode === 'quiz') {
      this.renderQuizMode(ctx, canvas);
    }

    // Draw feedback animation
    if (this.feedbackAnimation) {
      this.drawFeedback(ctx, canvas);
    }
  }

  /**
   * Draw progress indicator
   */
  drawProgress(ctx, canvas) {
    const progress = this.currentKanjiIndex / this.sessionKanji.length;
    const barWidth = canvas.width - 40;
    const barHeight = 4;
    const x = 20;
    const y = canvas.height - 15;

    // Background
    ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.beginPath();
    ctx.roundRect(x, y, barWidth, barHeight, barHeight / 2);
    ctx.fill();

    // Fill
    ctx.fillStyle = '#6366F1';
    ctx.beginPath();
    ctx.roundRect(x, y, barWidth * progress, barHeight, barHeight / 2);
    ctx.fill();
  }

  /**
   * Render flashcard mode
   */
  renderFlashcardMode(ctx, canvas) {
    // Ensure canvas has valid dimensions
    if (!canvas.width || !canvas.height) return;

    const centerX = canvas.width / 2;
    const centerY = Math.min(canvas.height * 0.4, canvas.height / 2 - 50);

    // Card background - scale based on canvas size
    const maxCardWidth = Math.min(300, canvas.width * 0.7);
    const minCardWidth = 150;
    const cardWidth = Math.max(minCardWidth, maxCardWidth);
    const cardHeight = cardWidth * 1.4;

    // Ensure card fits vertically
    if (centerY + cardHeight / 2 > canvas.height - 120) {
      centerY = canvas.height - cardHeight / 2 - 120;
    }

    ctx.save();
    ctx.translate(centerX, centerY);

    // Flip effect
    const scaleX = Math.abs(Math.cos(this.cardFlip * Math.PI));
    ctx.scale(scaleX, 1);

    // Draw card
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.1)';
    ctx.shadowBlur = 20;
    ctx.beginPath();
    ctx.roundRect(-cardWidth / 2, -cardHeight / 2, cardWidth, cardHeight, 16);
    ctx.fill();
    ctx.shadowColor = 'transparent';

    // Card border
    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Card content
    if (this.cardFlip < 0.5) {
      // Front of card (kanji)
      this.drawCardFront(ctx, cardWidth, cardHeight);
    } else {
      // Back of card (details)
      this.drawCardBack(ctx, cardWidth, cardHeight);
    }

    ctx.restore();

    // Draw rating buttons if answer is shown
    if (this.showAnswer && !this.isFlipping) {
      this.drawRatingButtons(ctx, canvas);
    } else if (!this.showAnswer) {
      // Draw tap to flip hint
      ctx.fillStyle = '#9CA3AF';
      ctx.font = '14px "Noto Sans JP", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Click or press Space to flip', centerX, canvas.height * 0.6);
    }

    // Mode indicator
    this.drawModeIndicator(ctx, canvas);
  }

  /**
   * Draw front of card (kanji character)
   */
  drawCardFront(ctx, width, height) {
    // Kanji character
    ctx.fillStyle = '#1F2937';
    ctx.font = 'bold 120px "Noto Sans JP", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.currentKanji.kanji, 0, 0);

    // Stroke count
    ctx.fillStyle = '#6B7280';
    ctx.font = '14px "Noto Sans JP", sans-serif';
    ctx.fillText(`${this.currentKanji.strokeCount} strokes`, 0, height / 2 - 20);
  }

  /**
   * Draw back of card (details)
   */
  drawCardBack(ctx, width, height) {
    // Kanji character (smaller)
    ctx.fillStyle = '#1F2937';
    ctx.font = 'bold 48px "Noto Sans JP", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.currentKanji.kanji, 0, -height / 3);

    // Readings
    const onReading = this.currentKanji.readings.onyomi ? this.currentKanji.readings.onyomi.join(', ') : '';
    const kunReading = this.currentKanji.readings.kunyomi ? this.currentKanji.readings.kunyomi.join(', ') : '';

    ctx.fillStyle = '#6366F1';
    ctx.font = '16px "Roboto Mono", sans-serif';
    ctx.fillText(`On: ${onReading}`, 0, -height / 6);
    ctx.fillText(`Kun: ${kunReading}`, 0, -height / 6 + 20);

    // Meaning
    const meaning = this.currentKanji.meanings ? this.currentKanji.meanings.join(', ') : '';
    ctx.fillStyle = '#1F2937';
    ctx.font = '18px "Noto Sans JP", sans-serif';
    ctx.fillText(meaning, 0, height / 6);

    // Example word
    if (this.currentKanji.compounds && this.currentKanji.compounds.length > 0) {
      const example = this.currentKanji.compounds[0];
      ctx.fillStyle = '#6B7280';
      ctx.font = '14px "Noto Sans JP", sans-serif';
      ctx.fillText(`Example: ${example.word} (${example.reading})`, 0, height / 3);
    }

    // Stroke order hint (if enabled)
    if (this.showHints && this.config.includeStrokeOrder) {
      ctx.fillStyle = '#9CA3AF';
      ctx.font = '12px "Noto Sans JP", sans-serif';
      ctx.fillText(`Stroke order: ${this.currentKanji.strokeOrder}`, 0, height / 2 - 20);
    }
  }

  /**
   * Draw rating buttons
   */
  drawRatingButtons(ctx, canvas) {
    const buttons = this.getRatingButtonPositions();
    const labels = {
      again: { text: 'Again', color: '#EF4444' },
      hard: { text: 'Hard', color: '#F59E0B' },
      good: { text: 'Good', color: '#10B981' },
      easy: { text: 'Easy', color: '#6366F1' }
    };

    for (const [rating, pos] of Object.entries(buttons)) {
      const label = labels[rating];

      // Button background
      ctx.fillStyle = label.color;
      ctx.beginPath();
      ctx.roundRect(pos.x, pos.y, pos.width, pos.height, 8);
      ctx.fill();

      // Button text
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 14px "Noto Sans JP", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${label.text} (${Object.keys(labels).indexOf(rating) + 1})`, pos.x + pos.width / 2, pos.y + pos.height / 2);
    }
  }

  /**
   * Render quiz mode
   */
  renderQuizMode(ctx, canvas) {
    const centerX = canvas.width / 2;

    // Question
    ctx.fillStyle = '#1F2937';
    ctx.font = 'bold 80px "Noto Sans JP", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.currentKanji.kanji, centerX, canvas.height * 0.25);

    // Question text
    ctx.fillStyle = '#6B7280';
    ctx.font = '16px "Noto Sans JP", sans-serif';
    ctx.fillText('What does this kanji mean?', centerX, canvas.height * 0.35);

    // Draw options
    const positions = this.getQuizOptionPositions();
    positions.forEach((pos, index) => {
      const option = this.currentQuizOptions[index];
      const isSelected = this.selectedAnswer === option;
      const isCorrect = this.showAnswer && option.id === this.currentKanji.id;
      const isWrong = this.showAnswer && this.selectedAnswer === option && option.id !== this.currentKanji.id;

      // Option background
      let bgColor = '#FFFFFF';
      if (isCorrect) bgColor = '#10B981';
      else if (isWrong) bgColor = '#EF4444';
      else if (isSelected) bgColor = '#DBEAFE';

      ctx.fillStyle = bgColor;
      ctx.beginPath();
      ctx.roundRect(pos.x, pos.y, pos.width, pos.height, 8);
      ctx.fill();

      // Option border
      ctx.strokeStyle = isSelected ? '#3B82F6' : '#E5E7EB';
      ctx.lineWidth = isSelected ? 3 : 2;
      ctx.stroke();

      // Option text
      const meaning = option.meanings ? option.meanings.join(', ') : '';
      ctx.fillStyle = (isCorrect || isWrong) ? '#FFFFFF' : '#1F2937';
      ctx.font = '18px "Noto Sans JP", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${index + 1}. ${meaning}`, pos.x + pos.width / 2, pos.y + pos.height / 2);
    });

    // Mode indicator
    this.drawModeIndicator(ctx, canvas);
  }

  /**
   * Draw mode indicator
   */
  drawModeIndicator(ctx, canvas) {
    const modeText = this.config.mode === 'flashcard' ? 'Flashcard Mode' : 'Quiz Mode';
    ctx.fillStyle = '#9CA3AF';
    ctx.font = '12px "Noto Sans JP", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(modeText, canvas.width - 20, canvas.height - 20);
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
    } else {
      ctx.fillStyle = '#EF4444';
      ctx.font = 'bold 48px "Noto Sans JP", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('✗ Incorrect!', centerX, centerY);

      ctx.font = '18px "Noto Sans JP", sans-serif';
      ctx.fillText(`Answer: ${this.currentKanji.meaning}`, centerX, centerY + 40);
    }

    ctx.restore();
  }

  /**
   * Show game over screen
   */
  showGameOverScreen(won) {
    const ctx = this.ctx;
    const canvas = this.canvas;

    // Semi-transparent overlay
    ctx.fillStyle = won ? 'rgba(99, 102, 241, 0.9)' : 'rgba(244, 67, 54, 0.9)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Text
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 48px "Dela Gothic One", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    ctx.fillText('Session Complete!', centerX, centerY - 100);

    ctx.font = '24px "Noto Sans JP", sans-serif';
    ctx.fillText(`Score: ${this.score}`, centerX, centerY - 40);
    ctx.fillText(`Kanji Reviewed: ${this.sessionStats.totalReviewed}`, centerX, centerY);

    if (this.config.mode === 'quiz') {
      const accuracy = this.quizTotal > 0 ? Math.round((this.quizScore / this.quizTotal) * 100) : 0;
      ctx.fillText(`Accuracy: ${accuracy}%`, centerX, centerY + 40);
    } else {
      ctx.fillText(`Mastered: ${this.masteredKanji.length}`, centerX, centerY + 40);
      ctx.fillText(`Learning: ${this.learningKanji.length}`, centerX, centerY + 70);
      if (this.difficultKanji.length > 0) {
        ctx.fillText(`Need Review: ${this.difficultKanji.length}`, centerX, centerY + 100);
      }
    }

    // Return to hub instruction
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.font = '16px "Noto Sans JP", sans-serif';
    ctx.fillText('Click or press ESC/Enter to return to hub', centerX, centerY + 140);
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
      currentKanjiIndex: this.currentKanjiIndex,
      totalKanji: this.sessionKanji.length,
      mastered: this.masteredKanji.length,
      learning: this.learningKanji.length,
      difficult: this.difficultKanji.length,
      time: this.gameTime
    };
  }
}

export default KanjiMemoryLabGame;
