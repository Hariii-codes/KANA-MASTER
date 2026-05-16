/**
 * Sentence Builder Game
 * Arrange scrambled Japanese words to form correct sentences
 */

class SentenceBuilderGame {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');

    // Game configuration
    this.config = {
      difficulty: options.difficulty || 'medium',
      timeLimit: options.timeLimit || 300,
      ...options
    };

    // Game state
    this.isPlaying = false;
    this.isPaused = false;
    this.isGameOver = false;
    this.score = 0;
    this.round = 1;
    this.maxRounds = 8;
    this.correctSentences = 0;
    this.gameTime = 0;

    // Current sentence data
    this.currentSentence = null;
    this.wordCards = [];
    this.answerSlots = [];
    this.selectedCard = null;
    this.isAnswerChecked = false;
    this.isCorrect = false;

    // Animation
    this.draggedCard = null;
    this.dragOffset = { x: 0, y: 0 };
    this.feedbackAnimation = null;

    // Timing
    this.lastFrameTime = 0;
    this.roundStartTime = 0;

    // Progress tracking
    this.sessionStats = {
      correctSentences: 0,
      incorrectAttempts: 0,
      hintsUsed: 0,
      perfectRounds: 0
    };

    // Sentence data
    this.sentences = this.getSentenceData();

    // Bind methods
    this.gameLoop = this.gameLoop.bind(this);
    this.handleKeyDown = this.handleKeyDown.bind(this);
    this.handleResize = this.handleResize.bind(this);
    this.handleMouseDown = this.handleMouseDown.bind(this);
    this.handleMouseMove = this.handleMouseMove.bind(this);
    this.handleMouseUp = this.handleMouseUp.bind(this);
    this.handleClick = this.handleClick.bind(this);

    // Get difficulty settings
    this.applyDifficulty();
  }

  /**
   * Apply difficulty settings
   */
  applyDifficulty() {
    const difficulties = {
      easy: { rounds: 6, wordCount: 3, timeLimit: 360, showRomaji: true },
      medium: { rounds: 8, wordCount: 4, timeLimit: 300, showRomaji: true },
      hard: { rounds: 10, wordCount: 5, timeLimit: 240, showRomaji: false },
      expert: { rounds: 12, wordCount: 6, timeLimit: 180, showRomaji: false }
    };

    const settings = difficulties[this.config.difficulty] || difficulties.medium;

    this.maxRounds = settings.rounds;
    this.maxWordCount = settings.wordCount;
    this.config.timeLimit = settings.timeLimit;
    this.showRomaji = settings.showRomaji;
  }

  /**
   * Get sentence data based on difficulty
   */
  getSentenceData() {
    return [
      {
        japanese: ['私', 'は', '学生', 'です'],
        romaji: ['watashi', 'wa', 'gakusei', 'desu'],
        english: 'I am a student',
        wordCount: 4
      },
      {
        japanese: ['猫', 'が', '好き', 'です'],
        romaji: ['neko', 'ga', 'suki', 'desu'],
        english: 'I like cats',
        wordCount: 4
      },
      {
        japanese: ['今日', 'は', '月曜日', 'です'],
        romaji: ['kyou', 'wa', 'getsuyoubi', 'desu'],
        english: 'Today is Monday',
        wordCount: 4
      },
      {
        japanese: ['私', 'は', '日本', 'に', '行きます'],
        romaji: ['watashi', 'wa', 'nihon', 'ni', 'ikimasu'],
        english: 'I am going to Japan',
        wordCount: 5
      },
      {
        japanese: ['彼', 'は', '何', 'を', 'します', 'か'],
        romaji: ['kare', 'wa', 'nani', 'o', 'shimasu', 'ka'],
        english: 'What will he do?',
        wordCount: 6
      },
      {
        japanese: ['私', 'は', '毎日', '学校', 'に', '行きます'],
        romaji: ['watashi', 'wa', 'mainichi', 'gakkou', 'ni', 'ikimasu'],
        english: 'I go to school every day',
        wordCount: 6
      },
      {
        japanese: ['この', '本', 'は', '面白い', 'です'],
        romaji: ['kono', 'hon', 'wa', 'omoshiroi', 'desu'],
        english: 'This book is interesting',
        wordCount: 5
      },
      {
        japanese: ['私', 'は', '朝', 'ご飯', 'を', '食べました'],
        romaji: ['watashi', 'wa', 'asa', 'gohan', 'o', 'tabemashita'],
        english: 'I ate breakfast',
        wordCount: 6
      },
      {
        japanese: ['友達', 'と', '映画', 'を', '見ました'],
        romaji: ['tomodachi', 'to', 'eiga', 'o', 'mimashita'],
        english: 'I watched a movie with friends',
        wordCount: 5
      },
      {
        japanese: ['天気', 'が', 'いい', 'です', 'ね'],
        romaji: ['tenki', 'ga', 'ii', 'desu', 'ne'],
        english: 'The weather is nice, isn\'t it?',
        wordCount: 5
      },
      {
        japanese: ['私', 'は', '音楽', 'が', '好き', 'です'],
        romaji: ['watashi', 'wa', 'ongaku', 'ga', 'suki', 'desu'],
        english: 'I like music',
        wordCount: 6
      },
      {
        japanese: ['彼女', 'は', 'とても', '綺麗', 'です'],
        romaji: ['kanojo', 'wa', 'totemo', 'kirei', 'desu'],
        english: 'She is very beautiful',
        wordCount: 5
      }
    ];
  }

  /**
   * Initialize the game
   */
  init() {
    console.log('Sentence Builder: Initializing');

    // Set up event listeners
    document.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('resize', this.handleResize);
    this.canvas.addEventListener('mousedown', this.handleMouseDown);
    this.canvas.addEventListener('mousemove', this.handleMouseMove);
    this.canvas.addEventListener('mouseup', this.handleMouseUp);
    this.canvas.addEventListener('mouseleave', this.handleMouseUp);
    this.canvas.addEventListener('click', this.handleClick);

    // Touch events for mobile
    this.canvas.addEventListener('touchstart', this.handleTouchStart.bind(this), { passive: false });
    this.canvas.addEventListener('touchmove', this.handleTouchMove.bind(this), { passive: false });
    this.canvas.addEventListener('touchend', this.handleTouchEnd.bind(this), { passive: false });

    // Set canvas cursor style
    this.canvas.style.cursor = 'default';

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

    console.log('Sentence Builder: Starting');

    this.isPlaying = true;
    this.isPaused = false;
    this.isGameOver = false;

    // Reset state
    this.score = 0;
    this.round = 1;
    this.correctSentences = 0;
    this.gameTime = 0;

    // Reset progress tracking
    this.sessionStats = {
      correctSentences: 0,
      incorrectAttempts: 0,
      hintsUsed: 0,
      perfectRounds: 0
    };

    // Shuffle sentences
    this.sentences.sort(() => Math.random() - 0.5);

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
    this.selectedCard = null;
    this.isAnswerChecked = false;
    this.isCorrect = false;
    this.draggedCard = null;
    this.feedbackAnimation = null;

    // Get sentence for this round
    const sentenceIndex = (this.round - 1) % this.sentences.length;
    this.currentSentence = this.sentences[sentenceIndex];

    // Create word cards
    this.wordCards = [];
    this.answerSlots = [];

    const words = this.currentSentence.japanese.map((word, index) => ({
      id: index,
      japanese: word,
      romaji: this.currentSentence.romaji[index],
      correctPosition: index,
      currentPosition: -1 // -1 means in word pool
    }));

    // Shuffle words
    const shuffledWords = [...words].sort(() => Math.random() - 0.5);

    // Calculate card positions
    this.calculateCardPositions(shuffledWords);

    // Create answer slots
    for (let i = 0; i < words.length; i++) {
      this.answerSlots.push({
        position: i,
        filledBy: null
      });
    }

    // Start timer for this round
    this.roundStartTime = performance.now();
  }

  /**
   * Calculate card positions
   */
  calculateCardPositions(words) {
    const canvas = this.canvas;

    // Ensure canvas has valid dimensions
    if (!canvas.width || !canvas.height || canvas.width < 100 || canvas.height < 100) {
      console.warn('Canvas dimensions not valid yet, skipping card position calculation');
      return;
    }

    const padding = 20;
    const gap = 12; // Increased gap
    const headerHeight = 120; // Space for round counter and translation

    // Calculate available space
    const availableWidth = canvas.width - padding * 2;
    const availableHeight = canvas.height - padding - headerHeight - 60; // Extra space for button

    // Calculate card size based on available space and number of words
    const maxCardWidth = Math.min(200, (availableWidth - (words.length - 1) * gap) / words.length);
    const cardWidth = Math.max(100, maxCardWidth); // Increased minimum
    const cardHeight = Math.min(70, cardWidth * 0.75);

    // Word pool area (top half)
    const poolY = headerHeight + 20;
    const poolWidth = words.length * (cardWidth + gap) - gap;
    let poolStartX = padding + (availableWidth - poolWidth) / 2;

    if (poolStartX < padding) poolStartX = padding;

    words.forEach((word, index) => {
      word.x = poolStartX + index * (cardWidth + gap);
      word.y = poolY;
      word.width = cardWidth;
      word.height = cardHeight;
      word.targetX = word.x;
      word.targetY = word.y;
      this.wordCards.push(word);
    });

    // Answer slot area (bottom half)
    const slotAreaTop = headerHeight + availableHeight * 0.5;
    const slotWidth = cardWidth;
    const slotGap = gap;
    const slotsWidth = words.length * (slotWidth + slotGap) - slotGap;
    let slotStartX = padding + (availableWidth - slotsWidth) / 2;

    if (slotStartX < padding) slotStartX = padding;

    this.answerSlots.forEach((slot, index) => {
      slot.x = slotStartX + index * (slotWidth + slotGap);
      slot.y = slotAreaTop;
      slot.width = slotWidth;
      slot.height = cardHeight;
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

    // Update game stats in progress manager
    if (window.progressManager) {
      progressManager.recordGamePlayed('sentence-builder', {
        score: this.score,
        won: won,
        stats: this.sessionStats,
        time: this.gameTime,
        accuracy: this.correctSentences / this.maxRounds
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
    // Update card positions for smooth movement (skip dragged cards)
    this.wordCards.forEach(card => {
      // Skip animation for dragged cards
      if (card === this.draggedCard) return;

      if (card.targetX !== undefined && card.targetY !== undefined) {
        const dx = card.targetX - card.x;
        const dy = card.targetY - card.y;
        const speed = 0.15;

        if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
          card.x += dx * speed;
          card.y += dy * speed;
        } else {
          card.x = card.targetX;
          card.y = card.targetY;
        }
      }
    });

    // Update feedback animation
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
      const won = this.correctSentences >= this.maxRounds * 0.7;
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

    // Enter to check answer or continue
    if (event.key === 'Enter') {
      if (!this.isAnswerChecked) {
        this.checkAnswer();
      } else {
        this.nextRound();
      }
      return;
    }

    // Check for hint
    if (event.key === 'h' || event.key === 'H') {
      this.showHint();
      return;
    }

    // Backspace to clear answer
    if (event.key === 'Backspace' && !this.isAnswerChecked) {
      this.clearAnswer();
      return;
    }
  }

  /**
   * Handle mouse down
   */
  handleMouseDown(event) {
    if (!this.isPlaying || this.isPaused || this.isAnswerChecked) return;

    const rect = this.canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Check if any card was clicked
    for (const card of this.wordCards) {
      if (this.isPointInCard(x, y, card)) {
        this.draggedCard = card;
        this.dragOffset.x = x - card.x;
        this.dragOffset.y = y - card.y;
        this.selectedCard = card;

        // Play pickup sound
        if (window.audioManager) {
          audioManager.play('cardSelect');
        }

        // Change cursor to show dragging
        this.canvas.style.cursor = 'grabbing';

        // If card is in a slot, remove it first
        if (card.currentPosition !== -1) {
          const slot = this.answerSlots[card.currentPosition];
          if (slot && slot.filledBy === card) {
            slot.filledBy = null;
          }
          card.currentPosition = -1;
        }

        break;
      }
    }
  }

  /**
   * Handle mouse move
   */
  handleMouseMove(event) {
    if (!this.draggedCard) return;

    const rect = this.canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    this.draggedCard.x = x - this.dragOffset.x;
    this.draggedCard.y = y - this.dragOffset.y;

    // Update target position to prevent animation from overriding drag
    this.draggedCard.targetX = this.draggedCard.x;
    this.draggedCard.targetY = this.draggedCard.y;
  }

  /**
   * Handle mouse up
   */
  handleMouseUp(event) {
    if (!this.draggedCard) return;

    const rect = this.canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Check if dropped on a slot
    let droppedOnSlot = null;
    for (const slot of this.answerSlots) {
      if (this.isPointInCard(x, y, slot)) {
        droppedOnSlot = slot;
        break;
      }
    }

    if (droppedOnSlot) {
      this.moveToSlot(this.draggedCard, droppedOnSlot);
      if (window.audioManager) {
        audioManager.play('cardPlace');
      }
    } else {
      this.returnToPool(this.draggedCard);
      if (window.audioManager) {
        audioManager.play('cardPickup');
      }
    }

    this.draggedCard = null;
    this.canvas.style.cursor = 'default';
  }

  /**
   * Handle click
   */
  handleClick(event) {
    if (!this.isPlaying || this.isPaused) return;

    const rect = this.canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Handle check button click
    if (!this.isAnswerChecked) {
      const btnX = this.canvas.width / 2 - 60;
      const btnY = this.canvas.height - 80;

      if (x >= btnX && x <= btnX + 120 && y >= btnY && y <= btnY + 40) {
        this.checkAnswer();
        return;
      }
    } else {
      // Click anywhere to continue
      this.nextRound();
      return;
    }

    // NEW: Click-to-select + Click-to-place system
    if (!this.isAnswerChecked) {
      // Check if clicking on a card in the pool to select it
      for (const card of this.wordCards) {
        if (card.currentPosition === -1 && this.isPointInCard(x, y, card)) {
          this.selectCard(card);
          return;
        }
      }

      // If a card is selected, check if clicking on a slot to place it
      if (this.selectedCard) {
        for (const slot of this.answerSlots) {
          if (this.isPointInCard(x, y, slot)) {
            this.placeCardInSlot(this.selectedCard, slot);
            return;
          }
        }

        // Clicking elsewhere deselects the card
        this.deselectCard();
      }

      // Also allow clicking on cards in slots to remove them
      for (const card of this.wordCards) {
        if (card.currentPosition !== -1 && this.isPointInCard(x, y, card)) {
          this.removeCardFromSlot(card);
          return;
        }
      }
    }
  }

  /**
   * Select a card from the pool
   */
  selectCard(card) {
    this.selectedCard = card;

    // Play selection sound
    if (window.audioManager) {
      audioManager.play('cardSelect');
    }
  }

  /**
   * Deselect the currently selected card
   */
  deselectCard() {
    this.selectedCard = null;
  }

  /**
   * Place selected card in a slot
   */
  placeCardInSlot(card, slot) {
    // If slot is occupied, move that card back to pool
    if (slot.filledBy !== null) {
      this.moveToPool(slot.filledBy);
    }

    // Place card in slot
    this.moveToSlot(card, slot);

    // Deselect after placing
    this.selectedCard = null;
    this.updateUI();

    // Play sound
    if (window.audioManager) {
      audioManager.play('cardPlace');
    }
  }

  /**
   * Remove a card from its slot back to pool
   */
  removeCardFromSlot(card) {
    const slot = this.answerSlots[card.currentPosition];
    if (slot && slot.filledBy === card) {
      slot.filledBy = null;
    }
    card.currentPosition = -1;
    this.moveToPool(card);

    // Play sound
    if (window.audioManager) {
      audioManager.play('cardPickup');
    }
  }

  /**
   * Check if point is in card
   */
  isPointInCard(x, y, card) {
    return x >= card.x && x <= card.x + card.width &&
           y >= card.y && y <= card.y + card.height;
  }

  /**
   * Move card to slot
   */
  moveToSlot(card, slot) {
    // If slot is occupied, move that card back to pool
    if (slot.filledBy !== null) {
      this.returnToPool(slot.filledBy);
    }

    // Remove card from previous slot
    if (card.currentPosition !== -1) {
      const prevSlot = this.answerSlots[card.currentPosition];
      if (prevSlot) prevSlot.filledBy = null;
    }

    // Place card in new slot
    card.currentPosition = slot.position;
    card.targetX = slot.x;
    card.targetY = slot.y;
    slot.filledBy = card;
  }

  /**
   * Return card to pool
   */
  returnToPool(card) {
    if (card.currentPosition !== -1) {
      const slot = this.answerSlots[card.currentPosition];
      if (slot) slot.filledBy = null;
    }

    card.currentPosition = -1;

    // Find a position in the pool
    const poolCards = this.wordCards.filter(c => c.currentPosition === -1);
    const index = poolCards.indexOf(card);

    const cardWidth = card.width;
    const gap = 8;
    const poolY = 80;
    const poolWidth = poolCards.length * (cardWidth + gap) - gap;
    let poolStartX = (this.canvas.width - poolWidth) / 2;

    if (poolStartX < 20) poolStartX = 20;

    card.targetX = poolStartX + index * (cardWidth + gap);
    card.targetY = poolY;
  }

  /**
   * Clear all cards back to pool
   */
  clearAnswer() {
    this.wordCards.forEach(card => {
      this.returnToPool(card);
    });

    this.sessionStats.incorrectAttempts++;
  }

  /**
   * Check if the answer is correct
   */
  checkAnswer() {
    this.isAnswerChecked = true;

    // Check if all slots are filled
    const allFilled = this.answerSlots.every(slot => slot.filledBy !== null);

    if (!allFilled) {
      this.feedbackAnimation = {
        type: 'incomplete',
        life: 1
      };
      this.sessionStats.incorrectAttempts++;

      if (window.audioManager) {
        audioManager.play('wrong');
      }

      setTimeout(() => {
        if (this.isPlaying && !this.isPaused) {
          this.isAnswerChecked = false;
          this.feedbackAnimation = null;
        }
      }, 1500);

      return;
    }

    // Check if the order is correct
    let correct = true;
    for (const slot of this.answerSlots) {
      if (slot.filledBy.correctPosition !== slot.position) {
        correct = false;
        break;
      }
    }

    this.isCorrect = correct;

    if (correct) {
      this.correctSentences++;
      this.sessionStats.correctSentences++;

      // Calculate score
      const basePoints = 150;
      const timeBonus = Math.max(0, Math.floor((15000 - (performance.now() - this.roundStartTime)) / 100));
      this.score += basePoints + timeBonus;

      // Check for perfect round (no incorrect attempts)
      if (this.sessionStats.incorrectAttempts === 0) {
        this.sessionStats.perfectRounds++;
        this.score += 50; // Bonus for perfect round
      }

      this.feedbackAnimation = {
        type: 'correct',
        life: 1
      };

      if (window.audioManager) {
        audioManager.play('correct');
      }
    } else {
      this.sessionStats.incorrectAttempts++;
      this.feedbackAnimation = {
        type: 'incorrect',
        life: 1
      };

      if (window.audioManager) {
        audioManager.play('wrong');
      }
    }

    this.updateUI();

    // Auto-advance after delay
    setTimeout(() => {
      if (this.isPlaying && !this.isPaused) {
        this.nextRound();
      }
    }, 2500);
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
    if (this.isAnswerChecked || this.sessionStats.hintsUsed >= 3) {
      return;
    }

    this.sessionStats.hintsUsed++;

    // Create hint content
    const hintContent = document.getElementById('hint-content');
    const hintCost = document.getElementById('hint-cost');

    if (hintContent) {
      const words = this.currentSentence.japanese;
      const romaji = this.currentSentence.romaji;

      let hintHTML = '<div style="text-align: center;">';
      hintHTML += '<div style="font-size: 16px; color: var(--color-text-secondary); margin-bottom: 12px;">';
      hintHTML += '💡 The correct order is:';
      hintHTML += '</div>';
      hintHTML += '<div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-bottom: 16px;">';

      words.forEach((word, index) => {
        hintHTML += `<div style="background: var(--color-primary); color: white; padding: 8px 16px; border-radius: 8px; font-weight: bold;">`;
        hintHTML += `${index + 1}. ${word}`;
        hintHTML += `</div>`;
      });

      hintHTML += '</div>';
      hintHTML += `<div style="font-size: 14px; color: var(--color-text-secondary); margin-bottom: 8px;">`;
      hintHTML += `Translation: ${this.currentSentence.english}`;
      hintHTML += `</div>`;
      hintHTML += '</div>';

      hintContent.innerHTML = hintHTML;
    }

    if (hintCost) {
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
    this.score = Math.max(0, this.score - 40);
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
    ctx.fillText(`Sentences: ${this.correctSentences}/${this.maxRounds}`, centerX, centerY + 10);
    ctx.fillText(`Perfect Rounds: ${this.sessionStats.perfectRounds}`, centerX, centerY + 40);

    // Return to hub instruction
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.font = '16px "Noto Sans JP", sans-serif';
    ctx.fillText('Click or press ESC/Enter to return to hub', centerX, centerY + 80);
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
    // Recalculate positions on next round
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

    // Update combo multiplier (showing correct sentences)
    const comboMultiplier = document.getElementById('combo-multiplier');
    if (comboMultiplier) comboMultiplier.textContent = `${this.correctSentences}✓`;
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

    // Draw English translation
    this.drawTranslation(ctx, canvas);

    // Draw instructions (only when game is running and no card is selected)
    if (!this.isAnswerChecked && !this.selectedCard) {
      this.drawInstructions(ctx, canvas);
    }

    // Draw answer slots
    this.drawSlots(ctx, canvas);

    // Draw word cards
    this.drawCards(ctx, canvas);

    // Draw check button
    if (!this.isAnswerChecked) {
      this.drawCheckButton(ctx, canvas);
    }

    // Draw feedback animation
    if (this.feedbackAnimation) {
      this.drawFeedback(ctx, canvas);
    }

    // Draw timer (if time limit)
    if (this.config.timeLimit) {
      this.drawTimer(ctx, canvas);
    }

    // Draw selection indicator
    if (this.selectedCard) {
      ctx.save();
      ctx.fillStyle = '#6366F1';
      ctx.font = 'bold 12px "Noto Sans JP", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(`Selected: ${this.selectedCard.japanese}`, canvas.width / 2, canvas.height - 15);
      ctx.restore();
    }
  }

  /**
   * Draw round counter
   */
  drawRoundCounter(ctx, canvas) {
    ctx.fillStyle = '#8A8A8A';
    ctx.font = '16px "Noto Sans JP", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`Sentence ${this.round} of ${this.maxRounds}`, canvas.width / 2, 30);
  }

  /**
   * Draw English translation
   */
  drawTranslation(ctx, canvas) {
    const y = 55;

    ctx.fillStyle = '#6B7280';
    ctx.font = '14px "Noto Sans JP", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`"${this.currentSentence.english}"`, canvas.width / 2, y);
  }

  /**
   * Draw instructions
   */
  drawInstructions(ctx, canvas) {
    const y = 80;

    ctx.fillStyle = '#9CA3AF';
    ctx.font = '14px "Noto Sans JP", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('👆 Click a word card to select it', canvas.width / 2, y);

    ctx.font = '12px "Noto Sans JP", sans-serif';
    ctx.fillStyle = '#6B7280';
    ctx.fillText('Then click a slot to place it there', canvas.width / 2, y + 18);

    ctx.font = '11px "Noto Sans JP", sans-serif';
    ctx.fillStyle = '#D1D5DB';
    ctx.fillText('Arrange in correct Japanese order (例: 私 + は + 学生)', canvas.width / 2, y + 34);
  }

  /**
   * Draw answer slots
   */
  drawSlots(ctx, canvas) {
    this.answerSlots.forEach(slot => {
      // Slot background
      ctx.fillStyle = 'rgba(229, 231, 235, 0.5)';
      ctx.beginPath();
      ctx.roundRect(slot.x, slot.y, slot.width, slot.height, 8);
      ctx.fill();

      // Slot border
      ctx.strokeStyle = '#D1D5DB';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Slot number
      ctx.fillStyle = '#9CA3AF';
      ctx.font = '12px "Noto Sans JP", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(slot.position + 1, slot.x + slot.width / 2, slot.y + slot.height / 2);
    });
  }

  /**
   * Draw word cards
   */
  drawCards(ctx, canvas) {
    this.wordCards.forEach(card => {
      const isDragged = card === this.draggedCard;
      const isSelected = card === this.selectedCard;
      const isInIncorrectPosition = this.isAnswerChecked && card.correctPosition !== card.currentPosition;

      ctx.save();

      // If being dragged, scale up and add shadow for "lifted" effect
      if (isDragged) {
        const centerX = card.x + card.width / 2;
        const centerY = card.y + card.height / 2;
        ctx.translate(centerX, centerY);
        ctx.scale(1.1, 1.1);
        ctx.translate(-centerX, -centerY);

        ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
        ctx.shadowBlur = 20;
        ctx.shadowOffsetY = 8;
      } else if (isSelected) {
        // Selected card glow effect
        const centerX = card.x + card.width / 2;
        const centerY = card.y + card.height / 2;
        ctx.translate(centerX, centerY);
        ctx.scale(1.05, 1.05);
        ctx.translate(-centerX, -centerY);

        ctx.shadowColor = 'rgba(99, 102, 241, 0.4)';
        ctx.shadowBlur = 15;
        ctx.shadowOffsetY = 4;
      } else {
        // Normal card shadow
        ctx.shadowColor = 'rgba(0, 0, 0, 0.1)';
        ctx.shadowBlur = 8;
        ctx.shadowOffsetY = 2;
      }

      // Card background
      let bgColor = '#FFFFFF';
      if (this.isAnswerChecked) {
        if (card.correctPosition === card.currentPosition) {
          bgColor = '#10B981';
        } else {
          bgColor = isInIncorrectPosition ? '#EF4444' : '#FEF3C7';
        }
      } else if (isSelected) {
        bgColor = '#DBEAFE'; // Light blue when selected
      } else if (isDragged) {
        bgColor = '#EFF6FF'; // Lighter blue when dragging
      }

      ctx.fillStyle = bgColor;
      ctx.beginPath();
      ctx.roundRect(card.x, card.y, card.width, card.height, 8);
      ctx.fill();

      // Card border
      if (isDragged) {
        ctx.strokeStyle = '#3B82F6';
        ctx.lineWidth = 4;
      } else if (isSelected) {
        ctx.strokeStyle = '#6366F1';
        ctx.lineWidth = 4;
      } else if (card.currentPosition !== -1) {
        ctx.strokeStyle = '#D1D5DB';
        ctx.lineWidth = 2;
      } else {
        ctx.strokeStyle = '#E5E7EB';
        ctx.lineWidth = 2;
      }
      ctx.stroke();

      // Reset shadow
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      // Card text
      const textColor = (this.isAnswerChecked && card.correctPosition === card.currentPosition) ? '#FFFFFF' : '#1F2937';
      ctx.fillStyle = textColor;
      ctx.font = 'bold 18px "Noto Sans JP", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(card.japanese, card.x + card.width / 2, card.y + card.height / 2 - 8);

      // Romaji (small text below)
      if (this.showRomaji || this.isAnswerChecked) {
        ctx.fillStyle = (this.isAnswerChecked && card.correctPosition === card.currentPosition) ? 'rgba(255, 255, 255, 0.8)' : '#6B7280';
        ctx.font = '12px "Roboto Mono", sans-serif';
        ctx.fillText(card.romaji, card.x + card.width / 2, card.y + card.height / 2 + 10);
      }

      // Position indicator (only if in slot)
      if (card.currentPosition !== -1 && !isDragged && !isSelected) {
        ctx.fillStyle = (this.isAnswerChecked && card.correctPosition === card.currentPosition) ? 'rgba(255, 255, 255, 0.8)' : '#9CA3AF';
        ctx.font = 'bold 12px "Noto Sans JP", sans-serif';
        ctx.fillText(`#${card.currentPosition + 1}`, card.x + 12, card.y + 12);
      }

      // Checkmark for correct cards
      if (this.isAnswerChecked && card.correctPosition === card.currentPosition) {
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 16px "Noto Sans JP", sans-serif';
        ctx.fillText('✓', card.x + card.width - 12, card.y + card.height - 12);
      }

      // Selected indicator (if selected)
      if (isSelected) {
        ctx.fillStyle = '#6366F1';
        ctx.font = 'bold 16px "Noto Sans JP", sans-serif';
        ctx.fillText('👆', card.x + card.width / 2, card.y - 15);
      }

      ctx.restore();
    });
  }

  /**
   * Draw check button
   */
  drawCheckButton(ctx, canvas) {
    const btnX = canvas.width / 2 - 60;
    const btnY = canvas.height - 80;
    const btnWidth = 120;
    const btnHeight = 40;

    // Button background
    ctx.fillStyle = '#6366F1';
    ctx.beginPath();
    ctx.roundRect(btnX, btnY, btnWidth, btnHeight, 8);
    ctx.fill();

    // Button text
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 16px "Noto Sans JP", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Check', canvas.width / 2, btnY + btnHeight / 2);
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
    } else if (type === 'incorrect') {
      ctx.fillStyle = '#EF4444';
      ctx.font = 'bold 48px "Noto Sans JP", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('✗ Try Again!', centerX, centerY);

      ctx.font = '16px "Noto Sans JP", sans-serif';
      ctx.fillText('Drag the cards to rearrange them', centerX, centerY + 35);
    } else if (type === 'incomplete') {
      ctx.fillStyle = '#F59E0B';
      ctx.font = 'bold 36px "Noto Sans JP", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('⚠️ Fill all slots first!', centerX, centerY);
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
    const barHeight = 6;
    const x = 20;
    const y = 12;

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
    ctx.font = '12px "Noto Sans JP", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${Math.ceil(timeRemaining)}s`, canvas.width / 2, y + 18);
  }

  /**
   * Handle touch start (for mobile dragging)
   */
  handleTouchStart(event) {
    if (!this.isPlaying || this.isPaused || this.isAnswerChecked) return;
    event.preventDefault();

    const touch = event.touches[0];
    const rect = this.canvas.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;

    // Check if any card was touched
    for (const card of this.wordCards) {
      if (this.isPointInCard(x, y, card)) {
        this.draggedCard = card;
        this.dragOffset.x = x - card.x;
        this.dragOffset.y = y - card.y;
        this.selectedCard = card;
        break;
      }
    }
  }

  /**
   * Handle touch move (for mobile dragging)
   */
  handleTouchMove(event) {
    if (!this.draggedCard) return;
    event.preventDefault();

    const touch = event.touches[0];
    const rect = this.canvas.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;

    this.draggedCard.x = x - this.dragOffset.x;
    this.draggedCard.y = y - this.dragOffset.y;

    // Update target position to prevent animation from overriding drag
    this.draggedCard.targetX = this.draggedCard.x;
    this.draggedCard.targetY = this.draggedCard.y;
  }

  /**
   * Handle touch end (for mobile dragging)
   */
  handleTouchEnd(event) {
    if (!this.draggedCard) return;

    const touch = event.changedTouches[0];
    const rect = this.canvas.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;

    // Check if dropped on a slot
    let droppedOnSlot = null;
    for (const slot of this.answerSlots) {
      if (this.isPointInCard(x, y, slot)) {
        droppedOnSlot = slot;
        break;
      }
    }

    if (droppedOnSlot) {
      // Move card to slot
      this.moveToSlot(this.draggedCard, droppedOnSlot);
    } else {
      // Return to pool
      this.returnToPool(this.draggedCard);
    }

    this.draggedCard = null;
  }

  /**
   * Clean up
   */
  destroy() {
    document.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('resize', this.handleResize);
    this.canvas.removeEventListener('mousedown', this.handleMouseDown);
    this.canvas.removeEventListener('mousemove', this.handleMouseMove);
    this.canvas.removeEventListener('mouseup', this.handleMouseUp);
    this.canvas.removeEventListener('mouseleave', this.handleMouseUp);
    this.canvas.removeEventListener('click', this.handleClick);
    this.canvas.style.cursor = 'default';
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
      correctSentences: this.correctSentences,
      time: this.gameTime,
      accuracy: this.correctSentences / this.round || 0
    };
  }
}

export default SentenceBuilderGame;
