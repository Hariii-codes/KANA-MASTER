/**
 * Kana Master - Main Application Entry Point
 */

import audioManager from './core/AudioManager.js';
import progressManager from './core/ProgressManager.js';
import CanvasDrawer from './utils/CanvasDrawer.js';
import FallingKanaGame from './games/falling-kana/FallingKanaGame.js';
import CardMatchGame from './games/card-match/CardMatchGame.js';
import MnemonicMatchGame from './games/mnemonic-match/MnemonicMatchGame.js';
import SentenceBuilderGame from './games/sentence-builder/SentenceBuilderGame.js';
import KanjiMemoryLabGame from './games/kanji-memory-lab/KanjiMemoryLabGame.js';

class KanaMasterApp {
  constructor() {
    this.currentGame = null;
    this.gameInstance = null;
    this.isGameRunning = false;
    this.currentTheme = progressManager.data.settings.currentTheme;
  }

  /**
   * Initialize the application
   */
  async init() {
    console.log('🎌 Kana Master initializing...');

    // Hide loading screen after a short delay
    setTimeout(() => {
      this.hideLoadingScreen();
    }, 1000);

    // Initialize UI
    this.updateHubUI();
    this.setupEventListeners();

    // Listen for progress changes
    window.addEventListener('progressChanged', (e) => {
      this.updateHubUI();
    });

    // Initialize theme
    this.applyTheme(this.currentTheme);

    console.log('✅ Kana Master ready!');
  }

  /**
   * Hide loading screen
   */
  hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    const hub = document.getElementById('hub');

    if (loadingScreen && hub) {
      loadingScreen.style.opacity = '0';
      setTimeout(() => {
        loadingScreen.classList.add('hidden');
        hub.classList.remove('hidden');
      }, 300);
    }
  }

  /**
   * Setup event listeners
   */
  setupEventListeners() {
    // Theme button
    document.getElementById('theme-btn')?.addEventListener('click', () => {
      this.cycleTheme();
    });

    // Settings button
    document.getElementById('settings-btn')?.addEventListener('click', () => {
      this.showSettings();
    });

    // Help button
    document.getElementById('help-btn')?.addEventListener('click', () => {
      this.showHelp();
    });

    // Game cards
    document.querySelectorAll('.card--game').forEach(card => {
      card.addEventListener('click', () => {
        const gameId = card.dataset.game;
        if (gameId) {
          this.startGame(gameId);
        }
      });
    });

    // Game screen controls
    document.getElementById('back-to-hub')?.addEventListener('click', () => {
      this.exitToHub();
    });

    document.getElementById('pause-btn')?.addEventListener('click', () => {
      this.togglePause();
    });

    document.getElementById('hint-btn')?.addEventListener('click', () => {
      this.showHint();
    });

    // Pause modal controls
    document.getElementById('resume-btn')?.addEventListener('click', () => {
      this.resumeGame();
    });

    document.getElementById('restart-btn')?.addEventListener('click', () => {
      this.restartGame();
    });

    document.getElementById('quit-btn')?.addEventListener('click', () => {
      this.exitToHub();
    });

    // Hint modal
    document.getElementById('accept-hint-btn')?.addEventListener('click', () => {
      this.hideHint();
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (this.isGameRunning) {
        if (e.key === 'Escape' || e.key === 'p') {
          this.togglePause();
        }
        if (e.key === 'h' || e.key === 'H') {
          this.showHint();
        }
      }
    });
  }

  /**
   * Update hub UI with current progress
   */
  updateHubUI() {
    // Level
    const level = progressManager.getLevel();
    const levelEl = document.getElementById('level-value');
    const xpLevelEl = document.getElementById('xp-level');
    if (levelEl) levelEl.textContent = level;
    if (xpLevelEl) xpLevelEl.textContent = level;

    // XP
    const xpProgress = progressManager.getXPProgress();
    const xpBar = document.getElementById('xp-bar');
    const xpText = document.getElementById('xp-text');
    if (xpBar) xpBar.style.width = `${xpProgress.percentage}%`;
    if (xpText) {
      const currentXP = Math.floor(xpProgress.earned);
      const requiredXP = Math.floor(xpProgress.required);
      xpText.textContent = `${currentXP} / ${requiredXP} XP`;
    }

    // Coins
    const coins = progressManager.getCoins();
    const coinsEl = document.getElementById('coins-value');
    if (coinsEl) coinsEl.textContent = coins;

    // Streak
    const streak = progressManager.getStreak();
    const streakEl = document.getElementById('streak-value');
    if (streakEl) streakEl.textContent = streak;

    // Game stats
    this.updateGameStats('falling-kana');
    this.updateGameStats('card-match');
    this.updateGameStats('mnemonic-match');
    this.updateGameStats('sentence-builder');
    this.updateGameStats('kanji-memory-lab');

    // Daily challenges
    this.updateDailyChallenges();
  }

  /**
   * Update game-specific stats
   */
  updateGameStats(gameId) {
    const stats = progressManager.getGameStats(gameId);

    const bestEl = document.getElementById(`${gameId}-best`);
    const playedEl = document.getElementById(`${gameId}-played`);

    if (bestEl) bestEl.textContent = stats.highScore;
    if (playedEl) playedEl.textContent = stats.gamesPlayed;
  }

  /**
   * Update daily challenges UI
   */
  updateDailyChallenges() {
    const challenges = progressManager.data.dailyChallenges.challenges;

    challenges.forEach(challenge => {
      // Update progress bar
      const progressBar = document.getElementById(`challenge-${challenge.id}-progress`);
      if (progressBar) {
        const percentage = (challenge.progress / challenge.target) * 100;
        progressBar.style.width = `${percentage}%`;
      }

      // Update status text
      const statusEl = document.getElementById(`challenge-${challenge.id}-status`);
      if (statusEl) {
        statusEl.textContent = `${challenge.progress}/${challenge.target}`;
      }
    });
  }

  /**
   * Start a game
   */
  async startGame(gameId) {
    console.log(`Starting game: ${gameId}`);

    // Initialize audio if not already
    await audioManager.init();

    // Play start sound
    audioManager.play('gameStart');

    // Hide hub, show game screen
    document.getElementById('hub').classList.add('hidden');
    document.getElementById('game-screen').classList.remove('hidden');

    // Update game title
    const titles = {
      'falling-kana': 'Falling Kana',
      'card-match': 'Card Match',
      'mnemonic-match': 'Mnemonic Match',
      'sentence-builder': 'Sentence Builder',
      'kanji-memory-lab': 'Kanji Memory Lab'
    };
    const titleEl = document.getElementById('current-game-title');
    if (titleEl) titleEl.textContent = titles[gameId] || gameId;

    // Set up canvas
    const canvas = document.getElementById('game-canvas');
    const container = document.querySelector('.game-screen__main');
    canvas.width = container.clientWidth;
    canvas.height = container.clientHeight;

    // Mark game as running
    this.isGameRunning = true;
    this.currentGame = gameId;

    // Initialize game-specific logic
    // This would be handled by individual game classes
    this.initializeGame(gameId);
  }

  /**
   * Initialize game-specific logic
   */
  initializeGame(gameId) {
    const canvas = document.getElementById('game-canvas');

    // Clean up any existing game instance
    if (this.gameInstance) {
      this.gameInstance.destroy();
      this.gameInstance = null;
    }

    // Reset UI
    this.resetGameUI();

    // Initialize the appropriate game
    if (gameId === 'falling-kana') {
      this.gameInstance = new FallingKanaGame(canvas, {
        difficulty: 'medium',
        includeKatakana: false,
        includeKanji: false,
        speedMultiplier: 1.0,
        targetScore: 1000,
        timeLimit: null
      });

      this.gameInstance.init();
      this.gameInstance.start();

      // Make game instance globally accessible for the game's event handlers
      window.currentGameInstance = this.gameInstance;
    } else if (gameId === 'card-match') {
      this.gameInstance = new CardMatchGame(canvas, {
        difficulty: 'medium',
        includeKatakana: false,
        timeLimit: 120
      });

      this.gameInstance.init();
      this.gameInstance.start();

      // Make game instance globally accessible for the game's event handlers
      window.currentGameInstance = this.gameInstance;
    } else if (gameId === 'mnemonic-match') {
      this.gameInstance = new MnemonicMatchGame(canvas, {
        difficulty: 'medium',
        includeKatakana: false,
        timeLimit: 180
      });

      this.gameInstance.init();
      this.gameInstance.start();

      // Make game instance globally accessible for the game's event handlers
      window.currentGameInstance = this.gameInstance;
    } else if (gameId === 'sentence-builder') {
      this.gameInstance = new SentenceBuilderGame(canvas, {
        difficulty: 'medium',
        timeLimit: 300
      });

      this.gameInstance.init();
      this.gameInstance.start();

      // Make game instance globally accessible for the game's event handlers
      window.currentGameInstance = this.gameInstance;
    } else if (gameId === 'kanji-memory-lab') {
      this.gameInstance = new KanjiMemoryLabGame(canvas, {
        mode: 'flashcard',
        difficulty: 'medium',
        includeStrokeOrder: true,
        timeLimit: null
      });

      this.gameInstance.init();
      this.gameInstance.start();

      // Make game instance globally accessible for the game's event handlers
      window.currentGameInstance = this.gameInstance;
    } else {
      // Show "Coming Soon" for other games
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#8A8A8A';
      ctx.font = '24px "Noto Sans JP"';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${gameId} - Coming Soon!`, canvas.width / 2, canvas.height / 2);
      ctx.font = '16px "Noto Sans JP"';
      ctx.fillText('More games coming soon!', canvas.width / 2, canvas.height / 2 + 30);
    }
  }

  /**
   * Reset game UI
   */
  resetGameUI() {
    // Reset lives
    const livesContainer = document.getElementById('lives-display');
    livesContainer.innerHTML = `
      <span class="lives__heart lives__heart--full">❤️</span>
      <span class="lives__heart lives__heart--full">❤️</span>
      <span class="lives__heart lives__heart--full">❤️</span>
    `;

    // Reset combo
    const comboCount = document.getElementById('combo-count');
    const comboMultiplier = document.getElementById('combo-multiplier');
    if (comboCount) {
      comboCount.textContent = '0';
      comboMultiplier.parentElement.classList.remove('combo--2x', 'combo--3x', 'combo--4x', 'combo--5x');
      comboMultiplier.parentElement.classList.add('combo--1x');
    }
    if (comboMultiplier) comboMultiplier.textContent = '1x';

    // Reset score
    const scoreValue = document.getElementById('score-value');
    if (scoreValue) scoreValue.textContent = '0';
  }

  /**
   * Toggle pause
   */
  togglePause() {
    if (this.gameInstance && this.gameInstance.togglePause) {
      this.gameInstance.togglePause();
    }

    const modal = document.getElementById('pause-modal');
    if (modal.classList.contains('hidden')) {
      modal.classList.remove('hidden');
    } else {
      modal.classList.add('hidden');
    }
  }

  /**
   * Resume game
   */
  resumeGame() {
    const modal = document.getElementById('pause-modal');
    modal.classList.add('hidden');

    if (this.gameInstance && this.gameInstance.resume) {
      this.gameInstance.resume();
    } else {
      audioManager.play('resume');
    }
  }

  /**
   * Restart game
   */
  restartGame() {
    const modal = document.getElementById('pause-modal');
    modal.classList.add('hidden');

    if (this.currentGame) {
      this.initializeGame(this.currentGame);
    }
  }

  /**
   * Show hint
   */
  showHint() {
    if (this.gameInstance && this.gameInstance.showHint) {
      this.gameInstance.showHint();
    } else {
      // Show generic hint for games without hint system
      const modal = document.getElementById('hint-modal');
      const hintContent = document.getElementById('hint-content');
      const hintCost = document.getElementById('hint-cost');

      if (hintContent) {
        hintContent.innerHTML = `
          <p><strong>💡 Hint</strong></p>
          <p>Hint system will be implemented soon!</p>
          <p style="margin-top: 12px; font-size: 14px; color: #8A8A8A;">
            Hints will show you the reading, meaning, and mnemonic stories to help you remember.
          </p>
        `;
      }

      if (hintCost) {
        hintCost.textContent = 'Cost: Free (during development)';
      }

      modal.classList.remove('hidden');
      audioManager.play('click');
    }
  }

  /**
   * Hide hint
   */
  hideHint() {
    const modal = document.getElementById('hint-modal');
    modal.classList.add('hidden');

    // Resume game if it was paused for hint
    if (this.gameInstance && this.gameInstance.resume) {
      this.gameInstance.resume();
    }
  }

  /**
   * Exit to hub
   */
  exitToHub() {
    // Stop game
    this.isGameRunning = false;

    // Clean up game instance
    if (this.gameInstance) {
      this.gameInstance.destroy();
      this.gameInstance = null;
    }
    window.currentGameInstance = null;

    this.currentGame = null;

    // Hide game screen and modals
    document.getElementById('game-screen').classList.add('hidden');
    document.getElementById('pause-modal').classList.add('hidden');
    document.getElementById('hint-modal').classList.add('hidden');

    // Update hub
    this.updateHubUI();

    // Show hub
    document.getElementById('hub').classList.remove('hidden');

    audioManager.play('click');
  }

  /**
   * Cycle theme
   */
  cycleTheme() {
    const themes = ['sakura-day', 'tokyo-night', 'zen-garden', 'onsen'];
    const currentIndex = themes.indexOf(this.currentTheme);
    const nextIndex = (currentIndex + 1) % themes.length;
    const nextTheme = themes[nextIndex];

    this.applyTheme(nextTheme);
    audioManager.play('click');
  }

  /**
   * Apply theme
   */
  applyTheme(theme) {
    this.currentTheme = theme;

    // Update CSS
    document.documentElement.setAttribute('data-theme', theme);

    // Load theme CSS
    const link = document.getElementById('theme-stylesheet');
    if (link) {
      link.href = `css/themes/${theme}.css`;
    }

    // Update progress manager setting
    progressManager.data.settings.currentTheme = theme;
    progressManager.save();

    // Update theme icon
    const themeIcons = {
      'sakura-day': '🌸',
      'tokyo-night': '🌃',
      'zen-garden': '🧘',
      'onsen': '♨️'
    };

    const themeIcon = document.querySelector('.theme-icon');
    if (themeIcon) {
      themeIcon.textContent = themeIcons[theme] || '🌸';
    }
  }

  /**
   * Show settings
   */
  showSettings() {
    alert('Settings panel coming soon!');
    audioManager.play('click');
  }

  /**
   * Show help
   */
  showHelp() {
    alert('Help & tutorials coming soon!');
    audioManager.play('click');
  }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const app = new KanaMasterApp();
  app.init();

  // Make app available globally for debugging
  window.kanaMaster = app;
  window.audioManager = audioManager;
  window.progressManager = progressManager;
});

// Export for module usage
export default KanaMasterApp;
