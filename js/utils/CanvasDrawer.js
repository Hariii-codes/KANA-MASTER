/**
 * CanvasDrawer - Theme-aware canvas drawing utilities
 */

class CanvasDrawer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.updateThemeColors();
  }

  /**
   * Update cached theme colors from CSS
   */
  updateThemeColors() {
    const styles = getComputedStyle(document.documentElement);
    const get = v => styles.getPropertyValue(v).trim();

    this.colors = {
      primary: get('--color-primary'),
      secondary: get('--color-secondary'),
      accent: get('--color-accent'),
      textPrimary: get('--color-text-primary'),
      textSecondary: get('--color-text-secondary'),
      bgPrimary: get('--color-bg-primary'),
      bgSecondary: get('--color-bg-secondary'),
      success: get('--color-success'),
      error: get('--color-error'),
      warning: get('--color-warning'),
      hint: get('--color-hint'),
      stroke: get('--color-stroke'),
      lifeFull: get('--color-life-full'),
      lifeEmpty: get('--color-life-empty')
    };
  }

  /**
   * Clear canvas
   */
  clear() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  /**
   * Draw rounded rectangle
   */
  roundRect(x, y, width, height, radius, fillStyle, strokeStyle = null) {
    this.ctx.beginPath();
    this.ctx.roundRect(x, y, width, height, radius);

    if (fillStyle) {
      this.ctx.fillStyle = fillStyle;
      this.ctx.fill();
    }

    if (strokeStyle) {
      this.ctx.strokeStyle = strokeStyle;
      this.ctx.stroke();
    }
  }

  /**
   * Draw Japanese text
   */
  drawJapanese(text, x, y, size = 48, color = null) {
    this.ctx.font = `bold ${size}px 'Noto Sans JP', sans-serif`;
    this.ctx.fillStyle = color || this.colors.textPrimary;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillText(text, x, y);
  }

  /**
   * Draw romaji text
   */
  drawRomaji(text, x, y, size = 14, color = null) {
    this.ctx.font = `500 ${size}px 'Noto Sans JP', sans-serif`;
    this.ctx.fillStyle = color || this.colors.textSecondary;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'top';
    this.ctx.fillText(text.toLowerCase(), x, y);
  }

  /**
   * Draw mnemonic hint
   */
  drawMnemonic(text, x, y, size = 12) {
    this.ctx.font = `italic ${size}px 'Noto Sans JP', sans-serif`;
    this.ctx.fillStyle = this.colors.hint;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'top';
    this.ctx.fillText(text, x, y);
  }

  /**
   * Draw card with content
   */
  drawCard(x, y, width, height, content = {}, options = {}) {
    const { borderRadius = 12, shadow = true } = options;

    // Shadow
    if (shadow) {
      this.ctx.shadowColor = 'rgba(0,0,0,0.1)';
      this.ctx.shadowBlur = 8;
      this.ctx.shadowOffsetY = 4;
    }

    // Card background
    this.roundRect(x, y, width, height, borderRadius, this.colors.bgSecondary);

    // Reset shadow
    this.ctx.shadowColor = 'transparent';
    this.ctx.shadowBlur = 0;
    this.ctx.shadowOffsetY = 0;

    // Content
    const centerX = x + width / 2;
    const centerY = y + height / 2;

    if (content.japanese) {
      this.drawJapanese(content.japanese, centerX, centerY);
    }

    if (content.romaji) {
      this.drawRomaji(content.romaji, centerX, centerY + 32);
    }

    if (content.mnemonic) {
      this.drawMnemonic(content.mnemonic, centerX, centerY + 52);
    }
  }

  /**
   * Draw falling kana token
   */
  drawRainToken(char, x, y, options = {}) {
    const { speed = 1, typed = false, size = 36 } = options;

    const colors = {
      1: this.colors.textPrimary,
      2: this.colors.warning,
      3: this.colors.error
    };

    const color = typed ? this.colors.success : colors[speed] || this.colors.textPrimary;

    // Glow effect for fast tokens
    if (speed === 3 && !typed) {
      this.ctx.shadowColor = this.colors.error;
      this.ctx.shadowBlur = 15;
    }

    this.drawJapanese(char, x, y, size, color);

    // Reset shadow
    this.ctx.shadowColor = 'transparent';
    this.ctx.shadowBlur = 0;
  }

  /**
   * Draw button
   */
  drawButton(x, y, width, height, text, options = {}) {
    const { variant = 'primary', disabled = false } = options;

    let bgColor, textColor;

    if (disabled) {
      bgColor = '#F5F5F5';
      textColor = this.colors.textSecondary;
    } else {
      switch (variant) {
        case 'secondary':
          bgColor = this.colors.secondary;
          textColor = '#FFFFFF';
          break;
        case 'accent':
          bgColor = this.colors.accent;
          textColor = '#FFFFFF';
          break;
        default:
          bgColor = this.colors.primary;
          textColor = '#FFFFFF';
      }
    }

    // Shadow
    this.ctx.shadowColor = 'rgba(0,0,0,0.12)';
    this.ctx.shadowBlur = 6;
    this.ctx.shadowOffsetY = 3;

    // Button background
    this.roundRect(x, y, width, height, 12, bgColor);

    // Reset shadow
    this.ctx.shadowColor = 'transparent';
    this.ctx.shadowBlur = 0;
    this.ctx.shadowOffsetY = 0;

    // Button text
    this.ctx.font = `600 16px 'Noto Sans JP', sans-serif`;
    this.ctx.fillStyle = textColor;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillText(text, x + width / 2, y + height / 2);
  }

  /**
   * Draw progress bar
   */
  drawProgressBar(x, y, width, height, progress, options = {}) {
    const {
      color = this.colors.primary,
      backgroundColor = 'rgba(0,0,0,0.1)'
    } = options;

    // Background
    this.roundRect(x, y, width, height, height / 2, backgroundColor);

    // Fill
    const fillWidth = Math.max(0, Math.min(1, progress)) * width;
    this.roundRect(x, y, fillWidth, height, height / 2, color);
  }

  /**
   * Draw heart (for lives display)
   */
  drawHeart(x, y, size, full = true) {
    this.ctx.font = `${size}px sans-serif`;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';

    if (full) {
      this.ctx.shadowColor = this.colors.lifeFull;
      this.ctx.shadowBlur = 10;
      this.ctx.fillStyle = this.colors.lifeFull;
    } else {
      this.ctx.shadowBlur = 0;
      this.ctx.fillStyle = this.colors.lifeEmpty;
    }

    this.ctx.fillText(full ? '❤️' : '🤍', x, y);

    // Reset shadow
    this.ctx.shadowBlur = 0;
  }

  /**
   * Draw combo display
   */
  drawCombo(x, y, combo, multiplier) {
    const comboColors = {
      5: '#FF4500',
      4: '#00BFFF',
      3: '#FF69B4',
      2: '#FFD700',
      1: '#FFFFFF'
    };

    const color = comboColors[Math.min(multiplier, 5)] || '#FFFFFF';

    // Combo number
    this.ctx.font = `bold 40px 'Dela Gothic One', sans-serif`;
    this.ctx.fillStyle = color;
    this.ctx.shadowColor = color;
    this.ctx.shadowBlur = 20;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillText(combo.toString(), x, y);

    // Multiplier
    this.ctx.font = `18px 'Noto Sans JP', sans-serif`;
    this.ctx.fillStyle = this.colors.textSecondary;
    this.ctx.shadowBlur = 0;
    this.ctx.fillText(`${multiplier}x`, x, y + 30);
  }

  /**
   * Draw score change (floating text)
   */
  drawScoreChange(x, y, points, options = {}) {
    const { positive = true } = options;

    this.ctx.font = `bold 20px 'Noto Sans JP', sans-serif`;
    this.ctx.fillStyle = positive ? this.colors.success : this.colors.error;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';

    const text = (positive ? '+' : '') + points.toString();
    this.ctx.fillText(text, x, y);
  }

  /**
   * Draw particle effects
   */
  emitParticles(x, y, config) {
    // This would create particle objects for a particle system to render
    // For now, just a placeholder
    const count = config.count || 10;
    const colors = config.colors || [this.colors.success, this.colors.primary];

    // Particles would be managed by a separate particle system
  }
}

export default CanvasDrawer;
