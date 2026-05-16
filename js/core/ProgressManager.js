/**
 * ProgressManager - Handles XP, levels, unlocks, and save/load
 */

class ProgressManager {
  constructor() {
    // Default progress data
    this.defaultData = {
      // Profile
      playerId: this.generateId(),
      playerName: 'Player',
      joinDate: new Date().toISOString(),

      // Progression
      totalXP: 0,
      level: 1,
      xpToNextLevel: 200,

      // Streaks
      currentStreak: 0,
      longestStreak: 0,
      lastPlayDate: null,
      streakFreezes: 2,

      // Currency
      coins: 100, // Start with some coins

      // Unlocks
      unlockedGames: ['falling-kana'],
      unlockedThemes: ['sakura-day'],
      unlockedLevels: [1],

      // Mastery tracking
      masteredKana: {
        hiragana: [],
        katakana: []
      },
      masteredKanji: [],
      masteredVocab: [],

      // Game statistics
      stats: {
        gamesPlayed: 0,
        gamesCompleted: 0,
        totalTimePlayed: 0,
        totalCorrectAnswers: 0,
        totalIncorrectAnswers: 0,
        averageAccuracy: 0,
        bestStreak: 0,
        hintsUsed: 0,
        powerUpsUsed: 0
      },

      // Game-specific stats
      gameStats: {
        'falling-kana': {
          gamesPlayed: 0,
          highScore: 0,
          totalCorrect: 0,
          bestCombo: 0
        }
      },

      // Settings
      settings: {
        soundEnabled: true,
        musicEnabled: true,
        currentTheme: 'sakura-day',
        difficulty: 'medium',
        autoSave: true
      },

      // Achievements
      achievements: [],

      // Daily challenges
      dailyChallenges: {
        date: this.getTodayDate(),
        completed: [],
        challenges: [
          { id: 1, task: 'Play Falling Kana 3 times', reward: 50, progress: 0, target: 3, completed: false },
          { id: 2, task: 'Reach 1000 XP in any game', reward: 75, progress: 0, target: 1000, completed: false }
        ]
      }
    };

    // Load progress
    this.data = { ...this.defaultData, ...this.load() };

    // Check for new day (reset daily challenges)
    this.checkNewDay();
  }

  /**
   * Generate unique ID
   */
  generateId() {
    return 'player_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  /**
   * Get today's date as string
   */
  getTodayDate() {
    return new Date().toISOString().split('T')[0];
  }

  /**
   * Check if it's a new day
   */
  checkNewDay() {
    const today = this.getTodayDate();

    if (this.data.dailyChallenges.date !== today) {
      // New day - reset daily challenges
      this.data.dailyChallenges = {
        date: today,
        completed: [],
        challenges: [
          { id: 1, task: 'Play Falling Kana 3 times', reward: 50, progress: 0, target: 3, completed: false },
          { id: 2, task: 'Reach 1000 XP in any game', reward: 75, progress: 0, target: 1000, completed: false }
        ]
      };

      // Check streak
      this.checkStreak();

      this.save();
    }
  }

  /**
   * Check and update streak
   */
  checkStreak() {
    if (!this.data.lastPlayDate) return;

    const lastPlay = new Date(this.data.lastPlayDate);
    const today = new Date();
    const diffTime = today - lastPlay;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays > 1) {
      // Streak broken
      if (this.data.streakFreezes > 0) {
        // Use a streak freeze
        this.data.streakFreezes--;
      } else {
        this.data.currentStreak = 0;
      }
    }
  }

  /**
   * Add XP and check for level up
   * @param {number} amount - XP to add
   * @returns {Object} Level up info if leveled up
   */
  addXP(amount) {
    this.data.totalXP += amount;
    this.data.xpToNextLevel -= amount;

    let leveledUp = null;

    if (this.data.xpToNextLevel <= 0) {
      // Level up!
      this.data.level++;
      this.data.xpToNextLevel = this.getXPForLevel(this.data.level + 1);
      leveledUp = {
        level: this.data.level,
        totalXP: this.data.totalXP
      };

      // Check for unlocks
      this.checkUnlocks();
    }

    this.save();
    this.emitChange();

    return leveledUp;
  }

  /**
   * Get XP required for a level
   * @param {number} level - Level number
   * @returns {number} XP required
   */
  getXPForLevel(level) {
    // Level 1-10: 200 XP per level
    // Level 11-20: 400 XP per level
    // Level 21+: 600 XP per level
    if (level <= 10) return 200 * level;
    if (level <= 20) return 2000 + 400 * (level - 10);
    return 6000 + 600 * (level - 20);
  }

  /**
   * Add coins
   * @param {number} amount - Coins to add
   */
  addCoins(amount) {
    this.data.coins += amount;
    this.save();
    this.emitChange();
  }

  /**
   * Spend coins
   * @param {number} amount - Coins to spend
   * @returns {boolean} Success
   */
  spendCoins(amount) {
    if (this.data.coins < amount) return false;

    this.data.coins -= amount;
    this.save();
    this.emitChange();
    return true;
  }

  /**
   * Check if can afford
   * @param {number} amount - Amount to check
   * @returns {boolean} Can afford
   */
  canAfford(amount) {
    return this.data.coins >= amount;
  }

  /**
   * Record game played
   * @param {string} gameId - Game identifier
   * @param {Object} result - Game result
   */
  recordGamePlayed(gameId, result) {
    // Update general stats
    this.data.stats.gamesPlayed++;

    if (result.won) {
      this.data.stats.gamesCompleted++;
    }

    this.data.stats.totalTimePlayed += result.time || 0;
    this.data.stats.totalCorrectAnswers += result.stats?.correctAnswers || 0;
    this.data.stats.totalIncorrectAnswers += result.stats?.incorrectAnswers || 0;

    // Calculate accuracy
    const total = this.data.stats.totalCorrectAnswers + this.data.stats.totalIncorrectAnswers;
    this.data.stats.averageAccuracy = total > 0 ? this.data.stats.totalCorrectAnswers / total : 0;

    // Update game-specific stats
    if (!this.data.gameStats[gameId]) {
      this.data.gameStats[gameId] = {
        gamesPlayed: 0,
        highScore: 0,
        totalCorrect: 0,
        bestCombo: 0
      };
    }

    this.data.gameStats[gameId].gamesPlayed++;
    this.data.gameStats[gameId].totalCorrect += result.stats?.correctAnswers || 0;

    if (result.score > this.data.gameStats[gameId].highScore) {
      this.data.gameStats[gameId].highScore = result.score;
    }

    if (result.stats?.bestCombo > this.data.gameStats[gameId].bestCombo) {
      this.data.gameStats[gameId].bestCombo = result.stats.bestCombo;
    }

    // Update last play date
    this.data.lastPlayDate = new Date().toISOString();

    // Update streak
    const today = this.getTodayDate();
    const lastPlay = this.data.lastPlayDate?.split('T')[0];

    if (lastPlay === today) {
      // Already played today
    } else if (this.getTodayDate() === this.incrementDate(this.data.lastPlayDate?.split('T')[0])) {
      // Consecutive day
      this.data.currentStreak++;
      if (this.data.currentStreak > this.data.longestStreak) {
        this.data.longestStreak = this.data.currentStreak;
      }
    } else {
      // Streak broken
      if (this.data.streakFreezes > 0) {
        this.data.streakFreezes--;
      } else {
        this.data.currentStreak = 1;
      }
    }

    // Update daily challenges
    this.updateDailyChallenges(gameId, result);

    this.save();
    this.emitChange();
  }

  /**
   * Increment date by 1 day
   */
  incrementDate(dateStr) {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    date.setDate(date.getDate() + 1);
    return date.toISOString().split('T')[0];
  }

  /**
   * Update daily challenges
   */
  updateDailyChallenges(gameId, result) {
    const challenges = this.data.dailyChallenges.challenges;

    // Challenge 1: Play 3 games
    const challenge1 = challenges.find(c => c.id === 1);
    if (challenge1 && !challenge1.completed) {
      challenge1.progress++;
      if (challenge1.progress >= challenge1.target) {
        challenge1.completed = true;
        this.addCoins(challenge1.reward);
      }
    }

    // Challenge 2: Reach 1000 XP
    const challenge2 = challenges.find(c => c.id === 2);
    if (challenge2 && !challenge2.completed) {
      challenge2.progress += result.score || 0;
      if (challenge2.progress >= challenge2.target) {
        challenge2.completed = true;
        this.addCoins(challenge2.reward);
      }
    }
  }

  /**
   * Check for unlocks based on level/XP
   */
  checkUnlocks() {
    // Already implemented in addXP
  }

  /**
   * Get current level
   */
  getLevel() {
    return this.data.level;
  }

  /**
   * Get current XP
   */
  getTotalXP() {
    return this.data.totalXP;
  }

  /**
   * Get XP progress for current level
   */
  getXPProgress() {
    const xpForNext = this.getXPForLevel(this.data.level + 1);
    const xpForCurrent = this.getXPForLevel(this.data.level);
    const earned = this.data.totalXP - xpForCurrent;
    return {
      earned: earned,
      required: xpForNext - xpForCurrent,
      percentage: (earned / (xpForNext - xpForCurrent)) * 100
    };
  }

  /**
   * Get coins
   */
  getCoins() {
    return this.data.coins;
  }

  /**
   * Get streak
   */
  getStreak() {
    return this.data.currentStreak;
  }

  /**
   * Get game stats
   */
  getGameStats(gameId) {
    return this.data.gameStats[gameId] || { gamesPlayed: 0, highScore: 0 };
  }

  /**
   * Save to localStorage
   */
  save() {
    try {
      localStorage.setItem('kana-master-progress', JSON.stringify(this.data));
    } catch (error) {
      console.error('Failed to save progress:', error);
    }
  }

  /**
   * Load from localStorage
   */
  load() {
    try {
      const saved = localStorage.getItem('kana-master-progress');
      return saved ? JSON.parse(saved) : {};
    } catch (error) {
      console.error('Failed to load progress:', error);
      return {};
    }
  }

  /**
   * Reset progress (careful!)
   */
  reset() {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone!')) {
      localStorage.removeItem('kana-master-progress');
      this.data = { ...this.defaultData };
      this.emitChange();
    }
  }

  /**
   * Export progress as JSON
   */
  export() {
    return JSON.stringify(this.data, null, 2);
  }

  /**
   * Import progress from JSON
   */
  import(jsonString) {
    try {
      const data = JSON.parse(jsonString);
      this.data = { ...this.defaultData, ...data };
      this.save();
      this.emitChange();
      return true;
    } catch (error) {
      console.error('Failed to import progress:', error);
      return false;
    }
  }

  /**
   * Emit change event
   */
  emitChange() {
    window.dispatchEvent(new CustomEvent('progressChanged', {
      detail: {
        level: this.data.level,
        xp: this.data.totalXP,
        coins: this.data.coins,
        streak: this.data.currentStreak
      }
    }));
  }
}

// Create singleton instance
const progressManager = new ProgressManager();

export default progressManager;
