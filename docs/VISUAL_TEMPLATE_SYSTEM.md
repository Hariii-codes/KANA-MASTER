# 🎨 Kana Master Visual Template System
**Complete Design System for All Mini-Games**

---

## 1. Design Philosophy

**"Japanese-inspired, playful, consistent across all games"**

Every game in Kana Master shares:
- ✅ Same visual language (colors, typography, spacing)
- ✅ Same UI components (buttons, cards, progress bars)
- ✅ Same animation patterns (timing, easing)
- ✅ Same particle effects (correct, wrong, combo)
- ✅ Same sound design philosophy
- ✅ Theme-aware (everything adapts to current theme)

---

## 2. Color System (Theme-Based)

### CSS Custom Properties Architecture

```css
/* css/variables.css - The source of truth for ALL theming */

:root {
  /* ========================================
     BRAND COLORS - Change per theme
     ======================================== */

  /* Primary brand colors */
  --color-primary: #FFB7C5;        /* Main brand color */
  --color-primary-light: #FFD4DC;  /* Lighter variant */
  --color-primary-dark: #FF9AAB;   /* Darker variant */

  /* Secondary brand colors */
  --color-secondary: #87CEEB;
  --color-secondary-light: #B5DDF0;
  --color-secondary-dark: #6BC0DE;

  /* Accent color (for highlights) */
  --color-accent: #FF69B4;
  --color-accent-glow: rgba(255, 105, 180, 0.5);

  /* ========================================
     NEUTRAL COLORS - Consistent across themes
     ======================================== */

  /* Backgrounds */
  --color-bg-primary: #FFF5F7;
  --color-bg-secondary: #FFFFFF;
  --color-bg-tertiary: #F5F5F5;
  --color-bg-overlay: rgba(0, 0, 0, 0.5);

  /* Text colors */
  --color-text-primary: #4A4A4A;
  --color-text-secondary: #8A8A8A;
  --color-text-tertiary: #BDBDBD;
  --color-text-inverse: #FFFFFF;

  /* Borders & dividers */
  --color-border: rgba(0, 0, 0, 0.1);
  --color-divider: rgba(0, 0, 0, 0.05);

  /* ========================================
     SEMANTIC COLORS - Consistent across themes
     ======================================== */

  --color-success: #4CAF50;
  --color-success-light: #81C784;
  --color-success-dark: #388E3C;

  --color-error: #F44336;
  --color-error-light: #E57373;
  --color-error-dark: #D32F2F;

  --color-warning: #FF9800;
  --color-warning-light: #FFB74D;
  --color-warning-dark: #F57C00;

  --color-info: #2196F3;
  --color-info-light: #64B5F6;
  --color-info-dark: #1976D2;

  /* ========================================
     GAME-SPECIFIC COLORS
     ======================================== */

  /* Lives/Health */
  --color-life-full: #FF6B6B;
  --color-life-empty: #E0E0E0;

  /* Combo meter */
  --color-combo-1x: #FFFFFF;
  --color-combo-2x: #FFD700;
  --color-combo-3x: #FF69B4;
  --color-combo-4x: #00BFFF;

  /* Progress/score */
  --color-progress-bg: rgba(0, 0, 0, 0.1);
  --color-progress-fill: var(--color-primary);

  /* ========================================
     TYPOGRAPHY
     ======================================== */

  /* Font families */
  --font-family-primary: 'Noto Sans JP', sans-serif;
  --font-family-japanese: 'Noto Sans JP', sans-serif;
  --font-family-display: 'Noto Sans JP', sans-serif;
  --font-family-mono: 'Roboto Mono', monospace;

  /* Font sizes - strict scale */
  --font-size-xs: 0.75rem;      /* 12px */
  --font-size-sm: 0.875rem;     /* 14px */
  --font-size-base: 1rem;       /* 16px */
  --font-size-lg: 1.125rem;     /* 18px */
  --font-size-xl: 1.25rem;      /* 20px */
  --font-size-2xl: 1.5rem;      /* 24px */
  --font-size-3xl: 2rem;        /* 32px */
  --font-size-4xl: 2.5rem;      /* 40px */
  --font-size-5xl: 3rem;        /* 48px - Japanese text base */
  --font-size-6xl: 4rem;        /* 64px - Large Japanese */
  --font-size-7xl: 5rem;        /* 80px - Extra large */

  /* Font weights */
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;

  /* Line heights */
  --line-height-tight: 1.25;
  --line-height-normal: 1.5;
  --line-height-relaxed: 1.75;

  /* ========================================
     SPACING SCALE - 8px base unit
     ======================================== */

  --spacing-0: 0;
  --spacing-1: 0.25rem;   /* 4px */
  --spacing-2: 0.5rem;    /* 8px */
  --spacing-3: 0.75rem;   /* 12px */
  --spacing-4: 1rem;      /* 16px */
  --spacing-5: 1.25rem;   /* 20px */
  --spacing-6: 1.5rem;    /* 24px */
  --spacing-8: 2rem;      /* 32px */
  --spacing-10: 2.5rem;   /* 40px */
  --spacing-12: 3rem;     /* 48px */
  --spacing-16: 4rem;     /* 64px */
  --spacing-20: 5rem;     /* 80px */
  --spacing-24: 6rem;     /* 96px */

  /* ========================================
     BORDER RADIUS
     ======================================== */

  --radius-sm: 0.5rem;      /* 8px */
  --radius-md: 0.75rem;     /* 12px */
  --radius-lg: 1rem;        /* 16px */
  --radius-xl: 1.5rem;      /* 24px */
  --radius-full: 9999px;    /* Pill shape */

  /* ========================================
     SHADOWS
     ======================================== */

  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1),
               0 2px 4px -1px rgba(0, 0, 0, 0.06);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
               0 4px 6px -2px rgba(0, 0, 0, 0.05);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1),
               0 10px 10px -5px rgba(0, 0, 0, 0.04);

  /* Theme-specific glow effect */
  --shadow-glow-sm: 0 0 10px var(--color-accent-glow);
  --shadow-glow-md: 0 0 20px var(--color-accent-glow);
  --shadow-glow-lg: 0 0 30px var(--color-accent-glow);

  /* ========================================
     ANIMATION - Consistent timing
     ======================================== */

  /* Durations */
  --duration-fast: 150ms;
  --duration-normal: 300ms;
  --duration-slow: 500ms;

  /* Easing functions */
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
  --ease-elastic: cubic-bezier(0.68, -0.6, 0.32, 1.6);

  /* ========================================
     LAYOUT
     ======================================== */

  /* Max widths */
  --max-width-xs: 20rem;     /* 320px */
  --max-width-sm: 24rem;     /* 384px */
  --max-width-md: 28rem;     /* 448px */
  --max-width-lg: 32rem;     /* 512px */
  --max-width-xl: 48rem;     /* 768px */
  --max-width-2xl: 64rem;    /* 1024px */
  --max-width-full: 100%;

  /* Z-index scale */
  --z-base: 0;
  --z-dropdown: 100;
  --z-sticky: 200;
  --z-fixed: 300;
  --z-modal-backdrop: 400;
  --z-modal: 500;
  --z-popover: 600;
  --z-tooltip: 700;
}
```

### Theme Variants

```css
/* css/themes/sakura-day.css - DEFAULT THEME */
:root {
  --color-primary: #FFB7C5;
  --color-primary-light: #FFD4DC;
  --color-primary-dark: #FF9AAB;

  --color-secondary: #87CEEB;
  --color-secondary-light: #B5DDF0;
  --color-secondary-dark: #6BC0DE;

  --color-accent: #FF69B4;
  --color-accent-glow: rgba(255, 105, 180, 0.5);

  --color-bg-primary: #FFF5F7;
  --color-bg-secondary: #FFFFFF;

  --color-text-primary: #4A4A4A;
  --color-text-secondary: #8A8A8A;
}

/* css/themes/tokyo-night.css */
:root {
  --color-primary: #9D4EDD;
  --color-primary-light: #B77DED;
  --color-primary-dark: #7B3AB0;

  --color-secondary: #00B4D8;
  --color-secondary-light: #4DCEEA;
  --color-secondary-dark: #008CAB;

  --color-accent: #FF006E;
  --color-accent-glow: rgba(255, 0, 110, 0.6);

  --color-bg-primary: #0A0E27;
  --color-bg-secondary: #1A1F3A;

  --color-text-primary: #E0E0FF;
  --color-text-secondary: #A0A0C0;

  /* Enhanced glow for neon effect */
  --shadow-glow-sm: 0 0 15px rgba(157, 78, 221, 0.6);
  --shadow-glow-md: 0 0 25px rgba(157, 78, 221, 0.7);
  --shadow-glow-lg: 0 0 40px rgba(157, 78, 221, 0.8);
}

/* css/themes/zen-garden.css */
:root {
  --color-primary: #5C4033;
  --color-primary-light: #8B6B5D;
  --color-primary-dark: #3E2B22;

  --color-secondary: #8FBC8F;
  --color-secondary-light: #B5D1B5;
  --color-secondary-dark: #6FA36F;

  --color-accent: #D2691E;
  --color-accent-glow: rgba(210, 105, 30, 0.4);

  --color-bg-primary: #F5F5DC;
  --color-bg-secondary: #FFFAF0;

  --color-text-primary: #3E2723;
  --color-text-secondary: #6D4C41;

  /* Minimal shadows */
  --shadow-glow-sm: none;
  --shadow-glow-md: none;
  --shadow-glow-lg: none;
}

/* css/themes/onsen.css */
:root {
  --color-primary: #4682B4;
  --color-primary-light: #7AA6CC;
  --color-primary-dark: #326B94;

  --color-secondary: #DEB887;
  --color-secondary-light: #EBD0B8;
  --color-secondary-dark: #C9A36D;

  --color-accent: #CD853F;
  --color-accent-glow: rgba(205, 133, 63, 0.4);

  --color-bg-primary: #E6F3FF;
  --color-bg-secondary: #FAFAFA;

  --color-text-primary: #2C3E50;
  --color-text-secondary: #7F8C8D;

  /* Misty glow */
  --shadow-glow-sm: 0 0 20px rgba(70, 130, 180, 0.2);
  --shadow-glow-md: 0 0 30px rgba(70, 130, 180, 0.3);
  --shadow-glow-lg: 0 0 40px rgba(70, 130, 180, 0.4);
}
```

---

## 3. Typography System

### Japanese Text Display

```css
/* Japanese text needs special handling */

/* Large Japanese characters (for games) */
.japanese-text {
  font-family: var(--font-family-japanese);
  font-size: var(--font-size-5xl);      /* 48px base */
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
  letter-spacing: 0.05em;
  color: var(--color-text-primary);
}

.japanese-text--xl {
  font-size: var(--font-size-6xl);      /* 64px */
}

.japanese-text--xxl {
  font-size: var(--font-size-7xl);      /* 80px */
}

/* Romaji/Furigana */
.romaji-text {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-sm);       /* 14px */
  font-weight: var(--font-weight-medium);
  color: var(--color-text-secondary);
  letter-spacing: 0.1em;
  text-transform: lowercase;
}

/* Meaning/translation */
.meaning-text {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-base);     /* 16px */
  font-weight: var(--font-weight-normal);
  color: var(--color-text-primary);
}

/* Combined display */
.kana-display {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-2);
}

.kana-display__character {
  @extend .japanese-text;
}

.kana-display__romaji {
  @extend .romaji-text;
}

.kana-display__meaning {
  @extend .meaning-text;
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}
```

---

## 4. UI Component System

### Button Component

```css
/* css/components/buttons.css */

/* Base button */
.btn {
  /* Layout */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-2);
  padding: var(--spacing-3) var(--spacing-6);

  /* Typography */
  font-family: var(--font-family-primary);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-tight);
  text-align: center;
  text-decoration: none;
  letter-spacing: 0.025em;

  /* Appearance */
  background-color: var(--color-primary);
  color: var(--color-text-inverse);
  border: 2px solid transparent;
  border-radius: var(--radius-md);

  /* Effects */
  box-shadow: var(--shadow-md);
  cursor: pointer;
  transition: all var(--duration-normal) var(--ease-out);

  /* Interactive */
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}

/* Hover state */
.btn:hover {
  background-color: var(--color-primary-dark);
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}

/* Active state */
.btn:active {
  background-color: var(--color-primary-dark);
  box-shadow: var(--shadow-sm);
  transform: translateY(0);
}

/* Focus state */
.btn:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

/* Disabled state */
.btn:disabled,
.btn--disabled {
  background-color: var(--color-bg-tertiary);
  color: var(--color-text-tertiary);
  box-shadow: none;
  cursor: not-allowed;
  transform: none;
  pointer-events: none;
}

/* Button variants */
.btn--secondary {
  background-color: var(--color-secondary);
  color: var(--color-text-inverse);
}

.btn--accent {
  background-color: var(--color-accent);
  color: var(--color-text-inverse);
  box-shadow: var(--shadow-glow-sm);
}

.btn--outline {
  background-color: transparent;
  color: var(--color-primary);
  border-color: var(--color-primary);
  box-shadow: none;
}

.btn--ghost {
  background-color: transparent;
  color: var(--color-text-primary);
  box-shadow: none;
}

.btn--ghost:hover {
  background-color: var(--color-bg-tertiary);
}

/* Button sizes */
.btn--sm {
  padding: var(--spacing-2) var(--spacing-4);
  font-size: var(--font-size-sm);
}

.btn--lg {
  padding: var(--spacing-4) var(--spacing-8);
  font-size: var(--font-size-lg);
}

.btn--xl {
  padding: var(--spacing-5) var(--spacing-10);
  font-size: var(--font-size-xl);
}

/* Icon button */
.btn--icon {
  padding: var(--spacing-3);
  aspect-ratio: 1;
}

.btn--icon-only {
  gap: 0;
}

/* Full width */
.btn--full {
  width: 100%;
}
```

### Card Component

```css
/* css/components/cards.css */

/* Base card */
.card {
  /* Layout */
  display: flex;
  flex-direction: column;
  padding: var(--spacing-6);

  /* Appearance */
  background-color: var(--color-bg-secondary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);

  /* Effects */
  box-shadow: var(--shadow-md);
  transition: all var(--duration-normal) var(--ease-out);
}

/* Interactive card */
.card--interactive {
  cursor: pointer;
}

.card--interactive:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-4px);
}

.card--interactive:active {
  transform: translateY(-2px);
}

/* Card sections */
.card__header {
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
  margin-bottom: var(--spacing-4);
}

.card__title {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
}

.card__subtitle {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.card__body {
  flex: 1;
  margin-bottom: var(--spacing-4);
}

.card__footer {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  padding-top: var(--spacing-4);
  border-top: 1px solid var(--color-divider);
}

/* Card variants */
.card--game {
  background: linear-gradient(
    135deg,
    var(--color-bg-secondary) 0%,
    var(--color-bg-primary) 100%
  );
  border: 2px solid var(--color-primary);
}

.card--game:hover {
  border-color: var(--color-accent);
  box-shadow: var(--shadow-glow-sm);
}

.card--locked {
  opacity: 0.6;
  pointer-events: none;
}

.card--locked::after {
  content: '🔒';
  position: absolute;
  top: var(--spacing-4);
  right: var(--spacing-4);
  font-size: var(--font-size-2xl);
}
```

### Progress Bar Component

```css
/* css/components/progress-bars.css */

/* Base progress bar */
.progress {
  /* Layout */
  width: 100%;
  height: var(--spacing-2);

  /* Appearance */
  background-color: var(--color-progress-bg);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.progress__bar {
  height: 100%;
  background-color: var(--color-progress-fill);
  border-radius: var(--radius-full);
  transition: width var(--duration-normal) var(--ease-out);
}

/* Progress variants */
.progress--xl {
  height: var(--spacing-4);
}

.progress--lg {
  height: var(--spacing-3);
}

/* Animated progress */
.progress--animated .progress__bar {
  position: relative;
  overflow: hidden;
}

.progress--animated .progress__bar::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.3),
    transparent
  );
  animation: progress-shimmer 1.5s infinite;
}

@keyframes progress-shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

/* Striped progress */
.progress--striped .progress__bar {
  background-image: linear-gradient(
    45deg,
    rgba(255, 255, 255, 0.15) 25%,
    transparent 25%,
    transparent 50%,
    rgba(255, 255, 255, 0.15) 50%,
    rgba(255, 255, 255, 0.15) 75%,
    transparent 75%,
    transparent
  );
  background-size: var(--spacing-4) var(--spacing-4);
  animation: progress-stripes 1s linear infinite;
}

@keyframes progress-stripes {
  0% { background-position: 0 0; }
  100% { background-position: var(--spacing-4) 0; }
}

/* Color variants */
.progress--primary .progress__bar {
  background-color: var(--color-primary);
}

.progress--success .progress__bar {
  background-color: var(--color-success);
}

.progress--warning .progress__bar {
  background-color: var(--color-warning);
}

.progress--error .progress__bar {
  background-color: var(--color-error);
}

/* XP Progress Bar (special) */
.progress--xp {
  height: var(--spacing-3);
  background-color: var(--color-bg-tertiary);
}

.progress--xp .progress__bar {
  background: linear-gradient(
    90deg,
    var(--color-primary) 0%,
    var(--color-accent) 100%
  );
}

.progress--xp .progress__label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--spacing-1);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
```

---

## 5. Game-Specific UI Components

### Lives Display

```css
/* Lives indicator */
.lives {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
}

.lives__heart {
  font-size: var(--font-size-2xl);
  transition: all var(--duration-fast) var(--ease-out);
}

.lives__heart--full {
  color: var(--color-life-full);
  filter: drop-shadow(0 0 4px var(--color-life-full));
}

.lives__heart--empty {
  color: var(--color-life-empty);
  opacity: 0.3;
}

.lives__heart--lost {
  animation: heart-break 0.5s var(--ease-bounce);
}

@keyframes heart-break {
  0% { transform: scale(1); }
  50% { transform: scale(1.3); }
  100% { transform: scale(0); }
}
```

### Combo Display

```css
/* Combo counter */
.combo {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-1);
}

.combo__count {
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-combo-3x);
  text-shadow: 0 0 20px currentColor;
  animation: combo-pulse 0.3s var(--ease-bounce);
}

.combo__multiplier {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-secondary);
}

/* Combo tier colors */
.combo--1x .combo__count { color: var(--color-combo-1x); }
.combo--2x .combo__count { color: var(--color-combo-2x); }
.combo--3x .combo__count { color: var(--color-combo-3x); }
.combo--4x .combo__count { color: var(--color-combo-4x); }

@keyframes combo-pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); }
}
```

### Score Display

```css
/* Score panel */
.score {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: var(--spacing-1);
}

.score__value {
  font-family: var(--font-family-mono);
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
}

.score__label {
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* Score change animation */
.score__change {
  position: absolute;
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-bold);
  animation: score-float 1s var(--ease-out) forwards;
  pointer-events: none;
}

.score__change--positive {
  color: var(--color-success);
}

.score__change--negative {
  color: var(--color-error);
}

@keyframes score-float {
  0% {
    opacity: 1;
    transform: translateY(0);
  }
  100% {
    opacity: 0;
    transform: translateY(-50px);
  }
}
```

---

## 6. Layout Templates

### Game Screen Layout

```css
/* Standard game screen layout */
.game-screen {
  /* Full screen */
  width: 100vw;
  height: 100vh;

  /* Flex layout */
  display: flex;
  flex-direction: column;

  /* Appearance */
  background-color: var(--color-bg-primary);
  overflow: hidden;
}

/* Header bar (score, lives, combo) */
.game-screen__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-4) var(--spacing-6);

  /* Appearance */
  background-color: var(--color-bg-secondary);
  border-bottom: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
}

/* Main game area (canvas) */
.game-screen__main {
  flex: 1;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Game canvas */
.game-screen__canvas {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

/* Footer bar (hints, power-ups, pause) */
.game-screen__footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-4);
  padding: var(--spacing-4) var(--spacing-6);

  /* Appearance */
  background-color: var(--color-bg-secondary);
  border-top: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
}
```

### Hub/Menu Layout

```css
/* Main hub layout */
.hub {
  /* Full screen */
  width: 100vw;
  height: 100vh;

  /* Flex layout */
  display: flex;
  flex-direction: column;

  /* Appearance */
  background: linear-gradient(
    135deg,
    var(--color-bg-primary) 0%,
    var(--color-bg-secondary) 100%
  );
  overflow-y: auto;
}

/* Hub header (profile, level, XP) */
.hub__header {
  padding: var(--spacing-8) var(--spacing-6);
  text-align: center;
}

.hub__title {
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
  margin-bottom: var(--spacing-4);
}

.hub__subtitle {
  font-size: var(--font-size-base);
  color: var(--color-text-secondary);
}

/* Hub content (game cards) */
.hub__content {
  flex: 1;
  padding: var(--spacing-6);
}

/* Game grid */
.game-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--spacing-6);
  max-width: var(--max-width-2xl);
  margin: 0 auto;
}

/* Hub footer (coins, streak, settings) */
.hub__footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-8);
  padding: var(--spacing-6);

  /* Appearance */
  background-color: var(--color-bg-secondary);
  border-top: 1px solid var(--color-border);
}
```

---

## 7. Animation Library

### Standard Animations

```css
/* Fade animations */
.fade-in {
  animation: fadeIn var(--duration-normal) var(--ease-out);
}

.fade-out {
  animation: fadeOut var(--duration-normal) var(--ease-out);
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes fadeOut {
  from { opacity: 1; }
  to { opacity: 0; }
}

/* Slide animations */
.slide-in-up {
  animation: slideInUp var(--duration-normal) var(--ease-out);
}

.slide-in-down {
  animation: slideInDown var(--duration-normal) var(--ease-out);
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Scale animations */
.scale-in {
  animation: scaleIn var(--duration-normal) var(--ease-bounce);
}

@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Shake animation (for wrong answers) */
.shake {
  animation: shake 0.5s var(--ease-out);
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
  20%, 40%, 60%, 80% { transform: translateX(10px); }
}

/* Bounce animation (for correct answers) */
.bounce {
  animation: bounce 0.5s var(--ease-bounce);
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}

/* Pulse animation (for highlights) */
.pulse {
  animation: pulse 1s var(--ease-in-out) infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.05); opacity: 0.8; }
}

/* Glow animation (for special items) */
.glow {
  animation: glow 1.5s var(--ease-in-out) infinite alternate;
}

@keyframes glow {
  from {
    box-shadow: 0 0 5px var(--color-accent-glow);
  }
  to {
    box-shadow: 0 0 20px var(--color-accent-glow),
                0 0 30px var(--color-accent-glow);
  }
}

/* Spin animation (for loading) */
.spin {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
```

---

## 8. Canvas Drawing Helpers

### Theme-Aware Canvas Drawing

```javascript
// utils/canvas-drawing.js

/**
 * Theme-aware canvas drawing utilities
 * All drawing functions use CSS custom properties
 */

export class CanvasDrawer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');

    // Cache theme colors
    this.updateThemeColors();
  }

  /**
   * Update cached theme colors from CSS
   */
  updateThemeColors() {
    const styles = getComputedStyle(document.documentElement);

    this.colors = {
      primary: styles.getPropertyValue('--color-primary').trim(),
      secondary: styles.getPropertyValue('--color-secondary').trim(),
      accent: styles.getPropertyValue('--color-accent').trim(),
      textPrimary: styles.getPropertyValue('--color-text-primary').trim(),
      textSecondary: styles.getPropertyValue('--color-text-secondary').trim(),
      bgPrimary: styles.getPropertyValue('--color-bg-primary').trim(),
      bgSecondary: styles.getPropertyValue('--color-bg-secondary').trim(),
      success: styles.getPropertyValue('--color-success').trim(),
      error: styles.getPropertyValue('--color-error').trim(),
      warning: styles.getPropertyValue('--color-warning').trim()
    };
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
   * Draw Japanese text with theme color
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
    this.ctx.font = `${size}px 'Noto Sans JP', sans-serif`;
    this.ctx.fillStyle = color || this.colors.textSecondary;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'top';
    this.ctx.fillText(text.toLowerCase(), x, y);
  }

  /**
   * Draw card (matching visual card component)
   */
  drawCard(x, y, width, height, content, options = {}) {
    const {
      borderRadius = 12,
      shadow = true,
      interactive = false
    } = options;

    // Shadow
    if (shadow) {
      this.ctx.shadowColor = 'rgba(0, 0, 0, 0.1)';
      this.ctx.shadowBlur = 8;
      this.ctx.shadowOffsetY = 4;
    }

    // Card background
    this.roundRect(
      x, y, width, height, borderRadius,
      this.colors.bgSecondary,
      '1px solid rgba(0, 0, 0, 0.1)'
    );

    // Reset shadow
    this.ctx.shadowColor = 'transparent';
    this.ctx.shadowBlur = 0;
    this.ctx.shadowOffsetY = 0;

    // Content (if provided)
    if (content) {
      const centerX = x + width / 2;
      const centerY = y + height / 2;

      if (content.japanese) {
        this.drawJapanese(content.japanese, centerX, centerY);
      }

      if (content.romaji) {
        this.drawRomaji(content.romaji, centerX, centerY + 30);
      }
    }
  }

  /**
   * Draw button (matching visual button component)
   */
  drawButton(x, y, width, height, text, options = {}) {
    const {
      variant = 'primary',
      size = 'md',
      disabled = false
    } = options;

    // Button color based on variant
    let bgColor, textColor;

    if (disabled) {
      bgColor = this.colors.bgPrimary;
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

    // Button shadow
    this.ctx.shadowColor = 'rgba(0, 0, 0, 0.1)';
    this.ctx.shadowBlur = 6;
    this.ctx.shadowOffsetY = 3;

    // Button background
    this.roundRect(x, y, width, height, 12, bgColor);

    // Reset shadow
    this.ctx.shadowColor = 'transparent';
    this.ctx.shadowBlur = 0;
    this.ctx.shadowOffsetY = 0;

    // Button text
    const fontSize = size === 'lg' ? 20 : 16;
    this.ctx.font = `600 ${fontSize}px 'Noto Sans JP', sans-serif`;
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
      backgroundColor = 'rgba(0, 0, 0, 0.1)',
      animated = false
    } = options;

    // Background
    this.roundRect(x, y, width, height, height / 2, backgroundColor);

    // Progress fill
    const fillWidth = Math.max(0, Math.min(1, progress)) * width;
    this.roundRect(x, y, fillWidth, height, height / 2, color);

    // Animated shimmer
    if (animated) {
      const shimmerX = (Date.now() / 20) % (width + 100) - 50;
      const gradient = this.ctx.createLinearGradient(shimmerX, y, shimmerX + 50, y);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 0)');
      gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.3)');
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

      this.ctx.fillStyle = gradient;
      this.ctx.globalCompositeOperation = 'source-atop';
      this.ctx.fillRect(x, y, width, height);
      this.ctx.globalCompositeOperation = 'source-over';
    }
  }

  /**
   * Draw life heart
   */
  drawHeart(x, y, size, full = true) {
    this.ctx.font = `${size}px sans-serif`;
    this.ctx.fillStyle = full ? this.colors.error : this.colors.bgPrimary;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';

    if (full) {
      this.ctx.shadowColor = this.colors.error;
      this.ctx.shadowBlur = 10;
    }

    this.ctx.fillText('❤️', x, y);

    this.ctx.shadowColor = 'transparent';
    this.ctx.shadowBlur = 0;
  }

  /**
   * Draw combo display
   */
  drawCombo(x, y, combo, multiplier) {
    // Combo number
    const fontSize = 40;
    this.ctx.font = `bold ${fontSize}px 'Noto Sans JP', sans-serif`;

    // Color based on multiplier
    let comboColor;
    if (multiplier >= 4) comboColor = '#00BFFF';
    else if (multiplier >= 3) comboColor = '#FF69B4';
    else if (multiplier >= 2) comboColor = '#FFD700';
    else comboColor = '#FFFFFF';

    this.ctx.fillStyle = comboColor;
    this.ctx.shadowColor = comboColor;
    this.ctx.shadowBlur = 20;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillText(combo.toString(), x, y);

    // Multiplier text
    this.ctx.font = `18px 'Noto Sans JP', sans-serif`;
    this.ctx.fillStyle = this.colors.textSecondary;
    this.ctx.shadowBlur = 0;
    this.ctx.fillText(`${multiplier}x`, x, y + 30);
  }
}

export default CanvasDrawer;
```

---

## 9. Theme Switching System

```javascript
// utils/theme-switcher.js

/**
 * Theme management system
 * Handles theme switching and persistence
 */

export class ThemeManager {
  constructor() {
    this.currentTheme = this.loadTheme();
    this.availableThemes = [
      'sakura-day',
      'tokyo-night',
      'zen-garden',
      'onsen'
    ];

    this.applyTheme(this.currentTheme);
  }

  /**
   * Load theme from localStorage
   */
  loadTheme() {
    const saved = localStorage.getItem('kana-master-theme');
    return saved && this.availableThemes.includes(saved) ? saved : 'sakura-day';
  }

  /**
   * Save theme to localStorage
   */
  saveTheme(theme) {
    localStorage.setItem('kana-master-theme', theme);
  }

  /**
   * Apply theme to document
   */
  applyTheme(theme) {
    if (!this.availableThemes.includes(theme)) {
      console.warn(`Invalid theme: ${theme}`);
      return;
    }

    // Remove all theme classes
    this.availableThemes.forEach(t => {
      document.documentElement.classList.remove(`theme-${t}`);
    });

    // Add current theme class
    document.documentElement.classList.add(`theme-${theme}`);

    // Update CSS variables by loading theme CSS
    this.loadThemeCSS(theme);

    // Save theme
    this.currentTheme = theme;
    this.saveTheme(theme);

    // Emit theme change event
    window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }));

    console.log(`Theme applied: ${theme}`);
  }

  /**
   * Load theme CSS file
   */
  loadThemeCSS(theme) {
    // Remove existing theme link
    const existingLink = document.getElementById('theme-stylesheet');
    if (existingLink) {
      existingLink.remove();
    }

    // Add new theme link
    const link = document.createElement('link');
    link.id = 'theme-stylesheet';
    link.rel = 'stylesheet';
    link.href = `css/themes/${theme}.css`;
    document.head.appendChild(link);
  }

  /**
   * Switch to next theme
   */
  nextTheme() {
    const currentIndex = this.availableThemes.indexOf(this.currentTheme);
    const nextIndex = (currentIndex + 1) % this.availableThemes.length;
    this.applyTheme(this.availableThemes[nextIndex]);
  }

  /**
   * Switch to previous theme
   */
  prevTheme() {
    const currentIndex = this.availableThemes.indexOf(this.currentTheme);
    const prevIndex = (currentIndex - 1 + this.availableThemes.length) % this.availableThemes.length;
    this.applyTheme(this.availableThemes[prevIndex]);
  }

  /**
   * Get current theme
   */
  getCurrentTheme() {
    return this.currentTheme;
  }

  /**
   * Get available themes
   */
  getAvailableThemes() {
    return [...this.availableThemes];
  }
}

// Create singleton instance
export default new ThemeManager();
```

---

## 10. Responsive Design

### Breakpoint System

```css
/* Breakpoints */
$breakpoint-sm: 640px;   /* Mobile */
$breakpoint-md: 768px;   /* Tablet */
$breakpoint-lg: 1024px;  /* Desktop */
$breakpoint-xl: 1280px;  /* Wide desktop */

/* Mobile-first responsive utilities */

/* Small devices (phones, less than 640px) */
@media (max-width: 639px) {
  :root {
    --font-size-5xl: 3rem;      /* Reduce large Japanese text */
    --font-size-6xl: 4rem;
    --font-size-7xl: 5rem;
  }

  .game-screen__header {
    padding: var(--spacing-2) var(--spacing-3);
  }

  .game-screen__footer {
    padding: var(--spacing-2) var(--spacing-3);
  }

  .btn {
    padding: var(--spacing-2) var(--spacing-4);
    font-size: var(--font-size-sm);
  }
}

/* Medium devices (tablets, 640px to 1023px) */
@media (min-width: 640px) and (max-width: 1023px) {
  .game-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Large devices (desktops, 1024px and up) */
@media (min-width: 1024px) {
  .game-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

---

## Summary: Complete Visual Template System

✅ **Color System** - Theme-based CSS variables
✅ **Typography** - Japanese text hierarchy
✅ **UI Components** - Buttons, cards, progress bars
✅ **Game Components** - Lives, combo, score displays
✅ **Layout Templates** - Game screen, hub
✅ **Animation Library** - Standard animations
✅ **Canvas Helpers** - Theme-aware drawing
✅ **Theme Switching** - Dynamic theme changes
✅ **Responsive Design** - Mobile-first breakpoints

This system ensures **every game looks and feels like Kana Master** while being easy to maintain and extend! 🎨✨

Want me to create the actual CSS/JS files for this visual system?
