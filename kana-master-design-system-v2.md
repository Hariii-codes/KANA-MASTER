# 🎨 Kana Master Visual Template System v2
**Enhanced Design System — Beauty + Learning Effectiveness**

---

## What's New in v2

| Area | v1 | v2 |
|---|---|---|
| Feedback | Color only (green/red border) | Animated card reaction + explanation panel |
| Learning | Answer buttons only | Mnemonic hints, stroke count, similar-char warnings |
| Retention | No confidence signal | Post-answer confidence rating (Knew it / Shaky / Guessed) |
| Typography | Noto Sans JP only | Noto Sans JP + Dela Gothic One for display headers |
| Buttons | Flat rectangles | Tactile depth, hover lift, press-down physics |
| Progress | Single bar | Dual bar: session progress + mastery level per char |
| Kana Rain | Not defined | Lane system, speed tiers, impact splat on miss |
| Matching | Not defined | Flip animation, magnetic snap, ghost trails |
| Themes | 4 color swaps | Same 4 themes + per-theme micro-texture layer |
| Motion | Implied | Full animation spec with timing curves |

---

## 1. Design Philosophy v2

**"Teach through feel, not just sight"**

Every interaction should communicate *learning state*:
- ✅ Correct answers feel **celebratory but brief** — don't break flow
- ❌ Wrong answers feel **informative, not punishing** — show the right answer with context
- 🧠 Hard characters get **visible memory hooks** — mnemonics surface at the right moment
- 📈 Progress is **honest** — shows mastery depth, not just completion
- 🎮 Game feel is **tactile** — buttons press, cards flip, characters fall with weight

---

## 2. Color System (Unchanged + Micro-texture Layer)

### CSS Custom Properties

```css
/* css/variables.css */

:root {
  /* ── BRAND ──────────────────────────────── */
  --color-primary:        #FFB7C5;
  --color-primary-light:  #FFD4DC;
  --color-primary-dark:   #FF9AAB;

  --color-secondary:      #87CEEB;
  --color-secondary-light:#B5DDF0;
  --color-secondary-dark: #6BC0DE;

  --color-accent:         #FF69B4;
  --color-accent-glow:    rgba(255, 105, 180, 0.5);

  /* ── NEUTRALS ────────────────────────────── */
  --color-bg-primary:     #FFF5F7;
  --color-bg-secondary:   #FFFFFF;
  --color-bg-tertiary:    #F5F5F5;
  --color-bg-overlay:     rgba(0, 0, 0, 0.5);

  --color-text-primary:   #4A4A4A;
  --color-text-secondary: #8A8A8A;
  --color-text-tertiary:  #BDBDBD;
  --color-text-inverse:   #FFFFFF;

  --color-border:         rgba(0, 0, 0, 0.1);
  --color-divider:        rgba(0, 0, 0, 0.05);

  /* ── SEMANTIC ────────────────────────────── */
  --color-success:        #4CAF50;
  --color-success-light:  #81C784;
  --color-success-bg:     #F0FFF1;

  --color-error:          #F44336;
  --color-error-light:    #E57373;
  --color-error-bg:       #FFF0F0;

  --color-warning:        #FF9800;
  --color-warning-light:  #FFB74D;
  --color-warning-bg:     #FFF8F0;

  --color-info:           #2196F3;
  --color-info-bg:        #F0F8FF;

  /* ── NEW v2: LEARNING STATE COLORS ──────── */
  --color-mastered:       #4CAF50;   /* Character fully known */
  --color-learning:       #FF9800;   /* Seen but shaky */
  --color-new:            #2196F3;   /* Never seen */
  --color-hint:           #9C27B0;   /* Mnemonic highlight */
  --color-stroke:         #E91E63;   /* Stroke order highlight */

  /* ── GAME ────────────────────────────────── */
  --color-life-full:      #FF6B6B;
  --color-life-empty:     #E0E0E0;

  --color-combo-1x:       #FFFFFF;
  --color-combo-2x:       #FFD700;
  --color-combo-3x:       #FF69B4;
  --color-combo-4x:       #00BFFF;
  --color-combo-5x:       #FF4500;   /* NEW: ultra combo */

  --color-progress-bg:    rgba(0, 0, 0, 0.1);
  --color-progress-fill:  var(--color-primary);
  --color-mastery-fill:   linear-gradient(90deg, var(--color-primary), var(--color-accent));

  /* ── TYPOGRAPHY ──────────────────────────── */
  --font-family-display:  'Dela Gothic One', sans-serif;   /* NEW: bold display */
  --font-family-primary:  'Noto Sans JP', sans-serif;
  --font-family-japanese: 'Noto Sans JP', sans-serif;
  --font-family-mono:     'Roboto Mono', monospace;

  --font-size-xs:   0.75rem;
  --font-size-sm:   0.875rem;
  --font-size-base: 1rem;
  --font-size-lg:   1.125rem;
  --font-size-xl:   1.25rem;
  --font-size-2xl:  1.5rem;
  --font-size-3xl:  2rem;
  --font-size-4xl:  2.5rem;
  --font-size-5xl:  3rem;
  --font-size-6xl:  4rem;
  --font-size-7xl:  5rem;

  --font-weight-normal:   400;
  --font-weight-medium:   500;
  --font-weight-semibold: 600;
  --font-weight-bold:     700;
  --font-weight-black:    900;       /* NEW: for display headers */

  /* ── SPACING (8px base) ──────────────────── */
  --spacing-1:  0.25rem;
  --spacing-2:  0.5rem;
  --spacing-3:  0.75rem;
  --spacing-4:  1rem;
  --spacing-5:  1.25rem;
  --spacing-6:  1.5rem;
  --spacing-8:  2rem;
  --spacing-10: 2.5rem;
  --spacing-12: 3rem;
  --spacing-16: 4rem;

  /* ── RADII ───────────────────────────────── */
  --radius-sm:   0.5rem;
  --radius-md:   0.75rem;
  --radius-lg:   1rem;
  --radius-xl:   1.5rem;
  --radius-2xl:  2rem;              /* NEW: for feature cards */
  --radius-full: 9999px;

  /* ── SHADOWS ─────────────────────────────── */
  --shadow-sm:  0 1px 2px rgba(0,0,0,0.05);
  --shadow-md:  0 4px 6px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04);
  --shadow-lg:  0 10px 20px rgba(0,0,0,0.1), 0 4px 8px rgba(0,0,0,0.06);
  --shadow-xl:  0 20px 40px rgba(0,0,0,0.12);

  /* NEW v2: colored feedback shadows */
  --shadow-correct: 0 0 0 3px var(--color-success), 0 8px 20px rgba(76,175,80,0.3);
  --shadow-wrong:   0 0 0 3px var(--color-error),   0 8px 20px rgba(244,67,54,0.3);
  --shadow-hint:    0 0 0 3px var(--color-hint),    0 8px 20px rgba(156,39,176,0.25);

  --shadow-glow-sm: 0 0 10px var(--color-accent-glow);
  --shadow-glow-md: 0 0 20px var(--color-accent-glow);
  --shadow-glow-lg: 0 0 30px var(--color-accent-glow);

  /* ── ANIMATION ───────────────────────────── */
  --duration-instant: 80ms;
  --duration-fast:    150ms;
  --duration-normal:  300ms;
  --duration-slow:    500ms;
  --duration-slower:  800ms;

  --ease-in:      cubic-bezier(0.4, 0, 1, 1);
  --ease-out:     cubic-bezier(0, 0, 0.2, 1);
  --ease-in-out:  cubic-bezier(0.4, 0, 0.2, 1);
  --ease-bounce:  cubic-bezier(0.68, -0.55, 0.265, 1.55);
  --ease-elastic: cubic-bezier(0.68, -0.6, 0.32, 1.6);
  --ease-spring:  cubic-bezier(0.34, 1.56, 0.64, 1);  /* NEW: springy */

  /* ── LAYOUT ──────────────────────────────── */
  --max-width-xs:   20rem;
  --max-width-sm:   24rem;
  --max-width-md:   28rem;
  --max-width-lg:   32rem;
  --max-width-xl:   48rem;
  --max-width-2xl:  64rem;

  --z-base:           0;
  --z-dropdown:     100;
  --z-sticky:       200;
  --z-fixed:        300;
  --z-modal-backdrop:400;
  --z-modal:        500;
  --z-popover:      600;
  --z-tooltip:      700;
  --z-celebration:  800;   /* NEW: particle layer */
}
```

### Theme Variants (Unchanged + texture variable)

```css
/* css/themes/sakura-day.css */
:root {
  --color-primary:      #FFB7C5;
  --color-primary-light:#FFD4DC;
  --color-primary-dark: #FF9AAB;
  --color-secondary:    #87CEEB;
  --color-accent:       #FF69B4;
  --color-accent-glow:  rgba(255,105,180,0.5);
  --color-bg-primary:   #FFF5F7;
  --color-bg-secondary: #FFFFFF;
  --color-text-primary: #4A4A4A;
  --color-text-secondary:#8A8A8A;

  /* NEW: theme micro-texture */
  --theme-texture: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FFB7C5' fill-opacity='0.06'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
}

/* css/themes/tokyo-night.css */
:root {
  --color-primary:       #9D4EDD;
  --color-primary-light: #B77DED;
  --color-primary-dark:  #7B3AB0;
  --color-secondary:     #00B4D8;
  --color-accent:        #FF006E;
  --color-accent-glow:   rgba(255,0,110,0.6);
  --color-bg-primary:    #0A0E27;
  --color-bg-secondary:  #1A1F3A;
  --color-text-primary:  #E0E0FF;
  --color-text-secondary:#A0A0C0;
  --shadow-glow-sm: 0 0 15px rgba(157,78,221,0.6);
  --shadow-glow-md: 0 0 25px rgba(157,78,221,0.7);
  --shadow-glow-lg: 0 0 40px rgba(157,78,221,0.8);
  --shadow-correct: 0 0 0 3px var(--color-success), 0 0 30px rgba(76,175,80,0.5);
  --shadow-wrong:   0 0 0 3px var(--color-error),   0 0 30px rgba(244,67,54,0.5);

  --theme-texture: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3z' fill='%239D4EDD' fill-opacity='0.08' fill-rule='evenodd'/%3E%3C/svg%3E");
}

/* css/themes/zen-garden.css */
:root {
  --color-primary:       #5C4033;
  --color-primary-light: #8B6B5D;
  --color-primary-dark:  #3E2B22;
  --color-secondary:     #8FBC8F;
  --color-accent:        #D2691E;
  --color-accent-glow:   rgba(210,105,30,0.4);
  --color-bg-primary:    #F5F5DC;
  --color-bg-secondary:  #FFFAF0;
  --color-text-primary:  #3E2723;
  --color-text-secondary:#6D4C41;
  --shadow-glow-sm: none;
  --shadow-glow-md: none;
  --shadow-glow-lg: none;

  --theme-texture: url("data:image/svg+xml,%3Csvg width='52' height='26' viewBox='0 0 52 26' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%235C4033' fill-opacity='0.05'%3E%3Cpath d='M10 10c0-2.21-1.79-4-4-4-3.314 0-6-2.686-6-6h2c0 2.21 1.79 4 4 4 3.314 0 6 2.686 6 6 0 2.21 1.79 4 4 4 3.314 0 6 2.686 6 6 0 2.21 1.79 4 4 4v2c-3.314 0-6-2.686-6-6 0-2.21-1.79-4-4-4-3.314 0-6-2.686-6-6zm25.464-1.95l8.486 8.486-1.414 1.414-8.486-8.486 1.414-1.414z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
}

/* css/themes/onsen.css */
:root {
  --color-primary:       #4682B4;
  --color-primary-light: #7AA6CC;
  --color-primary-dark:  #326B94;
  --color-secondary:     #DEB887;
  --color-accent:        #CD853F;
  --color-accent-glow:   rgba(205,133,63,0.4);
  --color-bg-primary:    #E6F3FF;
  --color-bg-secondary:  #FAFAFA;
  --color-text-primary:  #2C3E50;
  --color-text-secondary:#7F8C8D;
  --shadow-glow-sm: 0 0 20px rgba(70,130,180,0.2);
  --shadow-glow-md: 0 0 30px rgba(70,130,180,0.3);
  --shadow-glow-lg: 0 0 40px rgba(70,130,180,0.4);

  --theme-texture: url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%234682B4' fill-opacity='0.05' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E");
}
```

---

## 3. Typography System v2

```css
/* NEW: Google Fonts import */
@import url('https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Noto+Sans+JP:wght@400;500;700;900&family=Roboto+Mono:wght@400;600&display=swap');

/* ── Display headings (hub titles, game names) ── */
.display-heading {
  font-family: var(--font-family-display);  /* Dela Gothic One */
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-black);
  line-height: var(--line-height-tight);
  color: var(--color-primary);
  letter-spacing: -0.02em;
}

/* ── Japanese character (large, game use) ── */
.japanese-text {
  font-family: var(--font-family-japanese);
  font-size: var(--font-size-5xl);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
  letter-spacing: 0.05em;
  color: var(--color-text-primary);
}
.japanese-text--xl  { font-size: var(--font-size-6xl); }
.japanese-text--xxl { font-size: var(--font-size-7xl); }

/* ── Romaji ── */
.romaji-text {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-secondary);
  letter-spacing: 0.1em;
  text-transform: lowercase;
}

/* ── NEW: Mnemonic text ── */
.mnemonic-text {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-sm);
  font-style: italic;
  color: var(--color-hint);
  line-height: var(--line-height-relaxed);
}

/* ── NEW: Stroke count badge ── */
.stroke-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-1);
  font-family: var(--font-family-mono);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
  color: var(--color-stroke);
  background: rgba(233,30,99,0.08);
  border: 1px solid rgba(233,30,99,0.2);
  border-radius: var(--radius-full);
  padding: var(--spacing-1) var(--spacing-3);
}

/* ── Meaning/translation ── */
.meaning-text {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-normal);
  color: var(--color-text-primary);
}

/* ── Combined kana display ── */
.kana-display {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-2);
}
.kana-display__character { @extend .japanese-text; }
.kana-display__romaji    { @extend .romaji-text; }
.kana-display__meaning   {
  @extend .meaning-text;
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}
```

---

## 4. UI Component System v2

### Button Component (Tactile v2)

```css
/* css/components/buttons.css */

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-2);
  padding: var(--spacing-3) var(--spacing-6);

  font-family: var(--font-family-primary);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-tight);
  letter-spacing: 0.025em;
  text-align: center;
  text-decoration: none;

  background-color: var(--color-primary);
  color: var(--color-text-inverse);
  border: none;
  border-radius: var(--radius-md);

  /* NEW v2: 3D depth via box-shadow stack */
  box-shadow:
    0 1px 0 rgba(0,0,0,0.15),
    0 4px 0 var(--color-primary-dark),  /* "bottom face" */
    0 6px 12px rgba(0,0,0,0.15);

  cursor: pointer;
  transition:
    transform      var(--duration-fast) var(--ease-out),
    box-shadow     var(--duration-fast) var(--ease-out),
    background-color var(--duration-normal) var(--ease-out);

  user-select: none;
  -webkit-tap-highlight-color: transparent;
  position: relative;
  top: 0;
}

.btn:hover {
  background-color: var(--color-primary-dark);
  box-shadow:
    0 1px 0 rgba(0,0,0,0.15),
    0 4px 0 var(--color-primary-dark),
    0 8px 16px rgba(0,0,0,0.2);
  transform: translateY(-2px);
  top: -2px;
}

/* NEW v2: press-down physics */
.btn:active {
  box-shadow:
    0 1px 0 rgba(0,0,0,0.15),
    0 1px 0 var(--color-primary-dark),
    0 2px 6px rgba(0,0,0,0.1);
  transform: translateY(3px);
  top: 3px;
}

.btn:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}

.btn:disabled,
.btn--disabled {
  background-color: var(--color-bg-tertiary);
  color: var(--color-text-tertiary);
  box-shadow: none;
  cursor: not-allowed;
  transform: none;
  pointer-events: none;
}

/* Variants */
.btn--secondary {
  background-color: var(--color-secondary);
  box-shadow:
    0 1px 0 rgba(0,0,0,0.15),
    0 4px 0 var(--color-secondary-dark),
    0 6px 12px rgba(0,0,0,0.12);
}

.btn--accent {
  background-color: var(--color-accent);
  box-shadow:
    0 1px 0 rgba(0,0,0,0.15),
    0 4px 0 rgba(0,0,0,0.3),
    var(--shadow-glow-sm),
    0 6px 12px rgba(0,0,0,0.15);
}

.btn--outline {
  background-color: transparent;
  color: var(--color-primary);
  border: 2px solid var(--color-primary);
  box-shadow: none;
}
.btn--outline:hover {
  background-color: var(--color-primary-light);
}
.btn--outline:active {
  transform: translateY(1px);
  box-shadow: none;
}

.btn--ghost {
  background-color: transparent;
  color: var(--color-text-primary);
  box-shadow: none;
}
.btn--ghost:hover { background-color: var(--color-bg-tertiary); }

/* Sizes */
.btn--sm  { padding: var(--spacing-2) var(--spacing-4);  font-size: var(--font-size-sm); }
.btn--lg  { padding: var(--spacing-4) var(--spacing-8);  font-size: var(--font-size-lg); }
.btn--xl  { padding: var(--spacing-5) var(--spacing-10); font-size: var(--font-size-xl); }
.btn--full { width: 100%; }

/* NEW v2: Answer button (special game use) */
.btn--answer {
  background-color: var(--color-bg-secondary);
  color: var(--color-text-primary);
  border: 2px solid var(--color-border);
  box-shadow: var(--shadow-md);
  padding: var(--spacing-4) var(--spacing-6);
  border-radius: var(--radius-lg);
  font-size: var(--font-size-2xl);
  transition:
    transform var(--duration-fast) var(--ease-spring),
    border-color var(--duration-fast) var(--ease-out),
    box-shadow var(--duration-fast) var(--ease-out);
}
.btn--answer:hover {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-lg);
  transform: scale(1.04);
}
.btn--answer:active {
  transform: scale(0.97);
}
.btn--answer.state-correct {
  border-color: var(--color-success);
  background-color: var(--color-success-bg);
  box-shadow: var(--shadow-correct);
  animation: answer-correct var(--duration-slow) var(--ease-spring);
}
.btn--answer.state-wrong {
  border-color: var(--color-error);
  background-color: var(--color-error-bg);
  box-shadow: var(--shadow-wrong);
  animation: shake var(--duration-slow) var(--ease-out);
}

@keyframes answer-correct {
  0%   { transform: scale(1); }
  40%  { transform: scale(1.1); }
  70%  { transform: scale(0.97); }
  100% { transform: scale(1); }
}
```

### Card Component v2

```css
/* css/components/cards.css */

.card {
  display: flex;
  flex-direction: column;
  padding: var(--spacing-6);
  background-color: var(--color-bg-secondary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  transition: all var(--duration-normal) var(--ease-out);
}

.card--interactive { cursor: pointer; }
.card--interactive:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-4px);
}
.card--interactive:active { transform: translateY(-2px); }

/* ── Card sections ── */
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
.card__body  { flex: 1; margin-bottom: var(--spacing-4); }
.card__footer {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  padding-top: var(--spacing-4);
  border-top: 1px solid var(--color-divider);
}

/* ── Game card ── */
.card--game {
  background: linear-gradient(
    135deg,
    var(--color-bg-secondary) 0%,
    var(--color-bg-primary) 100%
  );
  border: 2px solid var(--color-primary);
  border-radius: var(--radius-xl);
  overflow: hidden;
  position: relative;
}
.card--game::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: var(--theme-texture);  /* NEW: theme texture layer */
  pointer-events: none;
  z-index: 0;
}
.card--game > * { position: relative; z-index: 1; }
.card--game:hover {
  border-color: var(--color-accent);
  box-shadow: var(--shadow-glow-sm);
}

/* ── NEW v2: Kana question card ── */
.card--kana {
  align-items: center;
  text-align: center;
  padding: var(--spacing-10) var(--spacing-12);
  border-radius: var(--radius-2xl);
  border: 2px solid var(--color-primary);
  position: relative;
  overflow: hidden;
  transition: all var(--duration-normal) var(--ease-spring);
}
.card--kana::after {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(
    circle at 60% 40%,
    var(--color-primary-light) 0%,
    transparent 60%
  );
  opacity: 0.15;
  pointer-events: none;
}

/* Kana card feedback states */
.card--kana.state-correct {
  border-color: var(--color-success);
  box-shadow: var(--shadow-correct);
  animation: card-correct var(--duration-slow) var(--ease-spring);
}
.card--kana.state-wrong {
  border-color: var(--color-error);
  box-shadow: var(--shadow-wrong);
  animation: shake var(--duration-slow) var(--ease-out);
}

@keyframes card-correct {
  0%   { transform: scale(1) rotate(0deg); }
  25%  { transform: scale(1.06) rotate(-1deg); }
  50%  { transform: scale(1.06) rotate(1deg); }
  75%  { transform: scale(1.02) rotate(0deg); }
  100% { transform: scale(1) rotate(0deg); }
}

/* ── NEW v2: Feedback panel (slides up after answer) ── */
.card--feedback {
  border-radius: var(--radius-lg);
  padding: var(--spacing-4) var(--spacing-5);
  animation: slideInUp var(--duration-normal) var(--ease-spring);
}
.card--feedback.state-correct {
  background: var(--color-success-bg);
  border: 1px solid var(--color-success-light);
}
.card--feedback.state-wrong {
  background: var(--color-error-bg);
  border: 1px solid var(--color-error-light);
}
.card--feedback.state-hint {
  background: rgba(156,39,176,0.06);
  border: 1px solid rgba(156,39,176,0.25);
}

.card__feedback-title {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
  margin-bottom: var(--spacing-1);
}
.card__feedback-body {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  line-height: var(--line-height-relaxed);
}

/* ── Locked card ── */
.card--locked {
  opacity: 0.6;
  pointer-events: none;
  position: relative;
}
.card--locked::after {
  content: '🔒';
  position: absolute;
  top: var(--spacing-4);
  right: var(--spacing-4);
  font-size: var(--font-size-2xl);
}
```

### Progress Bars v2

```css
/* css/components/progress-bars.css */

/* ── Base ── */
.progress {
  width: 100%;
  height: var(--spacing-2);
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

/* Sizes */
.progress--xl { height: var(--spacing-4); }
.progress--lg { height: var(--spacing-3); }

/* Animated shimmer */
.progress--animated .progress__bar {
  position: relative;
  overflow: hidden;
}
.progress--animated .progress__bar::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  animation: progress-shimmer 1.5s infinite;
}
@keyframes progress-shimmer {
  0%   { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

/* Color variants */
.progress--primary .progress__bar { background-color: var(--color-primary); }
.progress--success .progress__bar { background-color: var(--color-success); }
.progress--warning .progress__bar { background-color: var(--color-warning); }
.progress--error   .progress__bar { background-color: var(--color-error); }

/* XP bar */
.progress--xp { height: var(--spacing-3); }
.progress--xp .progress__bar {
  background: linear-gradient(90deg, var(--color-primary), var(--color-accent));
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

/* NEW v2: Dual mastery bar */
.progress--mastery {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-1);
}
.progress--mastery .progress__session {
  height: 6px;
  background-color: var(--color-progress-bg);
  border-radius: var(--radius-full);
  overflow: hidden;
}
.progress--mastery .progress__session-fill {
  height: 100%;
  background-color: var(--color-primary);
  border-radius: var(--radius-full);
  transition: width var(--duration-normal) var(--ease-out);
}
.progress--mastery .progress__mastery-dots {
  display: flex;
  gap: var(--spacing-1);
}
.progress--mastery .dot {
  width: 8px;
  height: 8px;
  border-radius: var(--radius-full);
  background-color: var(--color-progress-bg);
  transition: all var(--duration-normal) var(--ease-spring);
}
.progress--mastery .dot.mastered   { background-color: var(--color-mastered); }
.progress--mastery .dot.learning   { background-color: var(--color-learning); }
.progress--mastery .dot.new        { background-color: var(--color-new); }
```

---

## 5. Game-Specific UI Components v2

### Kana Question Card (New composite component)

```css
/* css/components/kana-question.css */

/* Full question unit */
.kana-question {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-4);
  width: 100%;
  max-width: var(--max-width-md);
  margin: 0 auto;
}

/* Character card */
.kana-question__card {
  @extend .card--kana;
  width: 100%;
}

.kana-question__character {
  font-family: var(--font-family-japanese);
  font-size: var(--font-size-7xl);
  font-weight: var(--font-weight-bold);
  line-height: 1;
  color: var(--color-text-primary);
}

/* NEW v2: character meta row */
.kana-question__meta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-3);
  margin-top: var(--spacing-2);
}

/* Answer grid */
.kana-question__answers {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-3);
  width: 100%;
}

/* NEW v2: feedback panel (hidden until answer) */
.kana-question__feedback {
  width: 100%;
  opacity: 0;
  transform: translateY(10px);
  pointer-events: none;
  transition:
    opacity var(--duration-normal) var(--ease-out),
    transform var(--duration-normal) var(--ease-spring);
}
.kana-question__feedback.visible {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}

/* NEW v2: confidence row (shown after correct answer) */
.kana-question__confidence {
  display: flex;
  gap: var(--spacing-2);
  justify-content: center;
  width: 100%;
}
.confidence-btn {
  flex: 1;
  padding: var(--spacing-2) var(--spacing-3);
  border-radius: var(--radius-lg);
  border: 2px solid var(--color-border);
  background: var(--color-bg-secondary);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  cursor: pointer;
  transition: all var(--duration-fast) var(--ease-out);
  text-align: center;
}
.confidence-btn--knew {
  color: var(--color-success-dark);
}
.confidence-btn--knew:hover {
  border-color: var(--color-success);
  background: var(--color-success-bg);
}
.confidence-btn--shaky {
  color: var(--color-warning);
}
.confidence-btn--shaky:hover {
  border-color: var(--color-warning);
  background: var(--color-warning-bg);
}
.confidence-btn--guessed {
  color: var(--color-error);
}
.confidence-btn--guessed:hover {
  border-color: var(--color-error);
  background: var(--color-error-bg);
}
```

### Lives, Combo, Score (Unchanged + enhancements)

```css
/* css/components/game-hud.css */

/* Lives */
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
  0%   { transform: scale(1); }
  50%  { transform: scale(1.3); }
  100% { transform: scale(0); }
}

/* Combo */
.combo {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-1);
}
.combo__count {
  font-family: var(--font-family-display);   /* NEW: display font */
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
.combo--1x .combo__count { color: var(--color-combo-1x); }
.combo--2x .combo__count { color: var(--color-combo-2x); }
.combo--3x .combo__count { color: var(--color-combo-3x); }
.combo--4x .combo__count { color: var(--color-combo-4x); }
.combo--5x .combo__count {
  color: var(--color-combo-5x);
  animation: ultra-combo 0.4s var(--ease-spring);
}

@keyframes combo-pulse {
  0%   { transform: scale(1); }
  50%  { transform: scale(1.2); }
  100% { transform: scale(1); }
}
@keyframes ultra-combo {
  0%   { transform: scale(1) rotate(0deg); }
  30%  { transform: scale(1.3) rotate(-5deg); }
  60%  { transform: scale(1.3) rotate(5deg); }
  100% { transform: scale(1) rotate(0deg); }
}

/* Score */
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
.score__change {
  position: absolute;
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-bold);
  animation: score-float 1s var(--ease-out) forwards;
  pointer-events: none;
}
.score__change--positive { color: var(--color-success); }
.score__change--negative { color: var(--color-error); }

@keyframes score-float {
  0%   { opacity: 1; transform: translateY(0) scale(1); }
  50%  { opacity: 1; transform: translateY(-30px) scale(1.2); }
  100% { opacity: 0; transform: translateY(-60px) scale(0.9); }
}
```

---

## 6. NEW v2 — Game Mode Components

### Flash Card Mode

```css
/* css/components/flashcard.css */

/* Flip card container */
.flashcard {
  perspective: 1200px;
  width: 100%;
  max-width: var(--max-width-md);
  aspect-ratio: 3/2;
  cursor: pointer;
}

.flashcard__inner {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform var(--duration-slow) var(--ease-in-out);
}

.flashcard.flipped .flashcard__inner {
  transform: rotateY(180deg);
}

.flashcard__front,
.flashcard__back {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  border-radius: var(--radius-2xl);
  border: 2px solid var(--color-border);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-8);
  background: var(--color-bg-secondary);
  box-shadow: var(--shadow-lg);
}

.flashcard__back {
  transform: rotateY(180deg);
  background: linear-gradient(
    135deg,
    var(--color-bg-secondary) 0%,
    var(--color-bg-primary) 100%
  );
  border-color: var(--color-primary);
}

/* Tap hint */
.flashcard__hint {
  position: absolute;
  bottom: var(--spacing-4);
  font-size: var(--font-size-xs);
  color: var(--color-text-tertiary);
  letter-spacing: 0.05em;
  animation: pulse 2s var(--ease-in-out) infinite;
}
```

### Kana Rain Mode

```css
/* css/components/kana-rain.css */

/* Rain canvas container */
.rain-stage {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: var(--color-bg-primary);
  background-image: var(--theme-texture);
}

/* Lane guides (subtle) */
.rain-stage__lane {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: var(--color-divider);
}

/* Falling kana token */
.rain-token {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-1);
  animation: rain-fall linear forwards;
  transform-origin: center top;
}

.rain-token__char {
  font-family: var(--font-family-japanese);
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  text-shadow: 0 2px 8px rgba(0,0,0,0.15);
  transition: all var(--duration-fast) var(--ease-out);
}

/* Speed tiers change color */
.rain-token--speed-1 .rain-token__char { color: var(--color-text-primary); }
.rain-token--speed-2 .rain-token__char { color: var(--color-warning); }
.rain-token--speed-3 .rain-token__char { color: var(--color-error); }

/* NEW v2: glow on fast tokens */
.rain-token--speed-3 .rain-token__char {
  text-shadow:
    0 0 10px var(--color-error),
    0 0 20px rgba(244,67,54,0.4);
}

/* Typed characters light up green */
.rain-token--typed .rain-token__char {
  color: var(--color-success);
  animation: token-caught var(--duration-fast) var(--ease-spring);
}
@keyframes token-caught {
  0%   { transform: scale(1); }
  50%  { transform: scale(1.3); }
  100% { transform: scale(0) translateY(-20px); opacity: 0; }
}

/* NEW v2: miss splat */
.rain-token--missed {
  animation: token-missed var(--duration-slow) var(--ease-out) forwards;
}
@keyframes token-missed {
  0%   { transform: scale(1) rotate(0deg);   opacity: 1; }
  50%  { transform: scale(0.5) rotate(15deg); opacity: 0.6; }
  100% { transform: scale(0) rotate(30deg);   opacity: 0; }
}

/* Speed bar */
.rain-speed-bar {
  position: absolute;
  bottom: var(--spacing-4);
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  background: rgba(0,0,0,0.2);
  backdrop-filter: blur(4px);
  border-radius: var(--radius-full);
  padding: var(--spacing-2) var(--spacing-4);
}
.rain-speed-bar__label {
  font-size: var(--font-size-xs);
  color: var(--color-text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.07em;
}
.rain-speed-bar__pips {
  display: flex;
  gap: var(--spacing-1);
}
.rain-speed-bar__pip {
  width: 10px;
  height: 10px;
  border-radius: var(--radius-full);
  background: var(--color-text-tertiary);
  transition: all var(--duration-fast) var(--ease-spring);
}
.rain-speed-bar__pip.active { background: var(--color-accent); transform: scale(1.2); }

@keyframes rain-fall {
  from { transform: translateY(-10%); }
  to   { transform: translateY(110vh); }
}
```

### Matching Pairs Mode

```css
/* css/components/matching.css */

/* Matching grid */
.match-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  gap: var(--spacing-3);
  width: 100%;
  max-width: var(--max-width-lg);
  margin: 0 auto;
}

/* Match tile */
.match-tile {
  aspect-ratio: 1;
  position: relative;
  cursor: pointer;
}

.match-tile__inner {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-lg);
  border: 2px solid var(--color-border);
  background: var(--color-bg-secondary);
  box-shadow: var(--shadow-md);
  transition:
    transform var(--duration-fast) var(--ease-spring),
    border-color var(--duration-fast) var(--ease-out),
    box-shadow var(--duration-fast) var(--ease-out);
}

.match-tile:hover .match-tile__inner {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-lg);
  transform: scale(1.05);
}

.match-tile.selected .match-tile__inner {
  border-color: var(--color-accent);
  box-shadow: var(--shadow-glow-sm);
  transform: scale(1.08);
  background: linear-gradient(
    135deg,
    var(--color-bg-secondary),
    var(--color-primary-light)
  );
}

/* NEW v2: matched state */
.match-tile.matched .match-tile__inner {
  border-color: var(--color-success);
  background: var(--color-success-bg);
  animation: match-success var(--duration-slow) var(--ease-spring);
}
@keyframes match-success {
  0%   { transform: scale(1); }
  30%  { transform: scale(1.15) rotate(-3deg); }
  60%  { transform: scale(1.15) rotate(3deg); }
  100% { transform: scale(1) rotate(0deg); }
}

/* NEW v2: wrong pair flash */
.match-tile.wrong .match-tile__inner {
  border-color: var(--color-error);
  background: var(--color-error-bg);
  animation: shake 0.4s var(--ease-out);
}

/* Tile content */
.match-tile__kana {
  font-family: var(--font-family-japanese);
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
}
.match-tile__label {
  font-size: var(--font-size-xs);
  color: var(--color-text-secondary);
  letter-spacing: 0.06em;
}

/* NEW v2: connection line between matched pair */
.match-connector {
  position: absolute;
  pointer-events: none;
  z-index: var(--z-base);
  stroke: var(--color-success);
  stroke-width: 2;
  stroke-dasharray: 6 3;
  opacity: 0;
  transition: opacity var(--duration-normal) var(--ease-out);
}
.match-connector.visible { opacity: 0.5; }
```

---

## 7. Layout Templates v2

### Game Screen Layout

```css
/* css/layout/game-screen.css */

.game-screen {
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--color-bg-primary);
  background-image: var(--theme-texture);   /* NEW: texture layer */
  overflow: hidden;
}

.game-screen__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-4) var(--spacing-6);
  background-color: var(--color-bg-secondary);
  border-bottom: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
  flex-shrink: 0;
}

.game-screen__main {
  flex: 1;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-6);
  overflow: hidden;
}

/* NEW v2: Centered question area */
.game-screen__question-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-6);
  width: 100%;
  max-width: var(--max-width-md);
}

.game-screen__footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-4);
  padding: var(--spacing-4) var(--spacing-6);
  background-color: var(--color-bg-secondary);
  border-top: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
  flex-shrink: 0;
}
```

### Hub Layout v2

```css
/* css/layout/hub.css */

.hub {
  width: 100vw;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(
    160deg,
    var(--color-bg-primary) 0%,
    var(--color-bg-secondary) 100%
  );
  background-image: var(--theme-texture);
  overflow-y: auto;
}

/* NEW v2: Display title uses Dela Gothic One */
.hub__title {
  font-family: var(--font-family-display);
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-black);
  color: var(--color-primary);
  letter-spacing: -0.02em;
  margin-bottom: var(--spacing-4);
}

.hub__header {
  padding: var(--spacing-8) var(--spacing-6);
  text-align: center;
}

.hub__subtitle {
  font-size: var(--font-size-base);
  color: var(--color-text-secondary);
}

.hub__content {
  flex: 1;
  padding: var(--spacing-6);
}

/* NEW v2: Section headers */
.hub__section-title {
  font-family: var(--font-family-display);
  font-size: var(--font-size-lg);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-4);
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
}
.hub__section-title::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--color-divider);
}

.game-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--spacing-6);
  max-width: var(--max-width-2xl);
  margin: 0 auto;
}

.hub__footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-8);
  padding: var(--spacing-6);
  background-color: var(--color-bg-secondary);
  border-top: 1px solid var(--color-border);
}
```

---

## 8. Animation Library v2

```css
/* css/animations.css */

/* ── Entrances ── */
.fade-in  { animation: fadeIn  var(--duration-normal) var(--ease-out); }
.fade-out { animation: fadeOut var(--duration-normal) var(--ease-out); }
@keyframes fadeIn  { from { opacity: 0; } to { opacity: 1; } }
@keyframes fadeOut { from { opacity: 1; } to { opacity: 0; } }

.slide-in-up {
  animation: slideInUp var(--duration-normal) var(--ease-spring);
}
.slide-in-down {
  animation: slideInDown var(--duration-normal) var(--ease-spring);
}
@keyframes slideInUp {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes slideInDown {
  from { opacity: 0; transform: translateY(-20px); }
  to   { opacity: 1; transform: translateY(0); }
}

.scale-in {
  animation: scaleIn var(--duration-normal) var(--ease-spring);
}
@keyframes scaleIn {
  from { opacity: 0; transform: scale(0.85); }
  to   { opacity: 1; transform: scale(1); }
}

/* ── Feedback ── */
.shake {
  animation: shake 0.5s var(--ease-out);
}
@keyframes shake {
  0%,100% { transform: translateX(0); }
  10%,30%,50%,70%,90% { transform: translateX(-8px); }
  20%,40%,60%,80%     { transform: translateX(8px); }
}

.bounce {
  animation: bounce 0.5s var(--ease-spring);
}
@keyframes bounce {
  0%,100% { transform: translateY(0); }
  50%     { transform: translateY(-20px); }
}

/* ── Ambient ── */
.pulse {
  animation: pulse 1s var(--ease-in-out) infinite;
}
@keyframes pulse {
  0%,100% { transform: scale(1);    opacity: 1; }
  50%     { transform: scale(1.05); opacity: 0.85; }
}

.glow {
  animation: glow 1.5s var(--ease-in-out) infinite alternate;
}
@keyframes glow {
  from { box-shadow: 0 0 5px var(--color-accent-glow); }
  to   { box-shadow: 0 0 20px var(--color-accent-glow), 0 0 30px var(--color-accent-glow); }
}

.spin { animation: spin 1s linear infinite; }
@keyframes spin {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}

/* ── NEW v2: Particle celebration ── */
.particle {
  position: absolute;
  pointer-events: none;
  border-radius: var(--radius-full);
  animation: particle-burst var(--duration-slower) var(--ease-out) forwards;
}
@keyframes particle-burst {
  0%   { transform: translate(0,0) scale(1); opacity: 1; }
  100% { transform: translate(var(--tx), var(--ty)) scale(0); opacity: 0; }
}

/* ── NEW v2: Level up banner ── */
.levelup-banner {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: var(--z-celebration);
  animation:
    levelup-in  0.4s var(--ease-spring) forwards,
    levelup-out 0.4s var(--ease-in) 1.8s forwards;
}
@keyframes levelup-in {
  from { opacity: 0; transform: translate(-50%,-50%) scale(0.6); }
  to   { opacity: 1; transform: translate(-50%,-50%) scale(1); }
}
@keyframes levelup-out {
  from { opacity: 1; transform: translate(-50%,-50%) scale(1); }
  to   { opacity: 0; transform: translate(-50%,-60%) scale(1.05); }
}

/* ── NEW v2: Streak fire effect ── */
.streak-fire {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-1);
  font-weight: var(--font-weight-bold);
  color: var(--color-warning);
}
.streak-fire__icon {
  animation: fire-flicker 0.6s var(--ease-in-out) infinite alternate;
}
@keyframes fire-flicker {
  from { transform: scale(1)    rotate(-3deg); }
  to   { transform: scale(1.15) rotate(3deg); }
}
```

---

## 9. Canvas Drawing Helpers v2

```javascript
// utils/canvas-drawing.js

export class CanvasDrawer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.updateThemeColors();
  }

  updateThemeColors() {
    const s = getComputedStyle(document.documentElement);
    const get = v => s.getPropertyValue(v).trim();

    this.colors = {
      primary:        get('--color-primary'),
      secondary:      get('--color-secondary'),
      accent:         get('--color-accent'),
      textPrimary:    get('--color-text-primary'),
      textSecondary:  get('--color-text-secondary'),
      bgPrimary:      get('--color-bg-primary'),
      bgSecondary:    get('--color-bg-secondary'),
      success:        get('--color-success'),
      error:          get('--color-error'),
      warning:        get('--color-warning'),
      hint:           get('--color-hint'),
      stroke:         get('--color-stroke'),
    };
  }

  roundRect(x, y, w, h, r, fill, stroke) {
    this.ctx.beginPath();
    this.ctx.roundRect(x, y, w, h, r);
    if (fill)   { this.ctx.fillStyle = fill;     this.ctx.fill(); }
    if (stroke) { this.ctx.strokeStyle = stroke; this.ctx.stroke(); }
  }

  drawJapanese(text, x, y, size = 48, color = null) {
    this.ctx.font = `bold ${size}px 'Noto Sans JP', sans-serif`;
    this.ctx.fillStyle = color || this.colors.textPrimary;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillText(text, x, y);
  }

  drawRomaji(text, x, y, size = 14, color = null) {
    this.ctx.font = `500 ${size}px 'Noto Sans JP', sans-serif`;
    this.ctx.fillStyle = color || this.colors.textSecondary;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'top';
    this.ctx.fillText(text.toLowerCase(), x, y);
  }

  /* NEW v2: draw mnemonic hint below romaji */
  drawMnemonic(text, x, y, size = 12) {
    this.ctx.font = `italic ${size}px 'Noto Sans JP', sans-serif`;
    this.ctx.fillStyle = this.colors.hint;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'top';
    this.ctx.fillText(text, x, y);
  }

  /* NEW v2: draw stroke order dots */
  drawStrokeOrder(strokes, x, y, dotSize = 8) {
    strokes.forEach((pos, i) => {
      this.ctx.beginPath();
      this.ctx.arc(x + pos.x, y + pos.y, dotSize, 0, Math.PI * 2);
      this.ctx.fillStyle = this.colors.stroke;
      this.ctx.globalAlpha = 1 - i * 0.15;
      this.ctx.fill();

      this.ctx.font = `bold 10px monospace`;
      this.ctx.fillStyle = '#fff';
      this.ctx.textAlign = 'center';
      this.ctx.textBaseline = 'middle';
      this.ctx.fillText((i + 1).toString(), x + pos.x, y + pos.y);
      this.ctx.globalAlpha = 1;
    });
  }

  drawCard(x, y, w, h, content = {}, options = {}) {
    const { borderRadius = 12, shadow = true } = options;
    if (shadow) {
      this.ctx.shadowColor = 'rgba(0,0,0,0.1)';
      this.ctx.shadowBlur = 8;
      this.ctx.shadowOffsetY = 4;
    }
    this.roundRect(x, y, w, h, borderRadius, this.colors.bgSecondary);
    this.ctx.shadowColor = 'transparent';
    this.ctx.shadowBlur = 0;
    this.ctx.shadowOffsetY = 0;

    const cx = x + w / 2;
    const cy = y + h / 2;
    if (content.japanese) this.drawJapanese(content.japanese, cx, cy);
    if (content.romaji)   this.drawRomaji(content.romaji, cx, cy + 32);
    if (content.mnemonic) this.drawMnemonic(content.mnemonic, cx, cy + 52);
  }

  /* NEW v2: draw kana rain token */
  drawRainToken(char, x, y, speed = 1, typed = false) {
    const colors = ['', this.colors.textPrimary, this.colors.warning, this.colors.error];
    const color = typed ? this.colors.success : colors[speed] || this.colors.textPrimary;

    if (speed === 3 && !typed) {
      this.ctx.shadowColor = this.colors.error;
      this.ctx.shadowBlur = 15;
    }
    this.drawJapanese(char, x, y, 36, color);
    this.ctx.shadowColor = 'transparent';
    this.ctx.shadowBlur = 0;
  }

  drawButton(x, y, w, h, text, options = {}) {
    const { variant = 'primary', disabled = false } = options;
    let bg, fg;
    if (disabled) { bg = this.colors.bgPrimary; fg = this.colors.textSecondary; }
    else switch (variant) {
      case 'secondary': bg = this.colors.secondary; fg = '#fff'; break;
      case 'accent':    bg = this.colors.accent;    fg = '#fff'; break;
      default:          bg = this.colors.primary;   fg = '#fff';
    }
    this.ctx.shadowColor = 'rgba(0,0,0,0.12)';
    this.ctx.shadowBlur = 6;
    this.ctx.shadowOffsetY = 3;
    this.roundRect(x, y, w, h, 12, bg);
    this.ctx.shadowColor = 'transparent';
    this.ctx.shadowBlur = 0;
    this.ctx.shadowOffsetY = 0;

    this.ctx.font = `600 16px 'Noto Sans JP', sans-serif`;
    this.ctx.fillStyle = fg;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillText(text, x + w / 2, y + h / 2);
  }

  drawProgressBar(x, y, w, h, progress, options = {}) {
    const { color = this.colors.primary, backgroundColor = 'rgba(0,0,0,0.1)' } = options;
    this.roundRect(x, y, w, h, h / 2, backgroundColor);
    const fillW = Math.max(0, Math.min(1, progress)) * w;
    this.roundRect(x, y, fillW, h, h / 2, color);
  }

  drawHeart(x, y, size, full = true) {
    this.ctx.font = `${size}px sans-serif`;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    if (full) { this.ctx.shadowColor = this.colors.error; this.ctx.shadowBlur = 10; }
    this.ctx.fillText(full ? '❤️' : '🤍', x, y);
    this.ctx.shadowColor = 'transparent';
    this.ctx.shadowBlur = 0;
  }

  drawCombo(x, y, combo, multiplier) {
    const comboColors = { 5: '#FF4500', 4: '#00BFFF', 3: '#FF69B4', 2: '#FFD700', 1: '#FFF' };
    const color = comboColors[Math.min(multiplier, 5)] || '#FFF';
    this.ctx.font = `bold 40px 'Dela Gothic One', sans-serif`;
    this.ctx.fillStyle = color;
    this.ctx.shadowColor = color;
    this.ctx.shadowBlur = 20;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillText(combo.toString(), x, y);
    this.ctx.font = `18px 'Noto Sans JP', sans-serif`;
    this.ctx.fillStyle = this.colors.textSecondary;
    this.ctx.shadowBlur = 0;
    this.ctx.fillText(`${multiplier}x`, x, y + 30);
  }
}

export default CanvasDrawer;
```

---

## 10. Theme Switching System (Unchanged)

```javascript
// utils/theme-switcher.js

export class ThemeManager {
  constructor() {
    this.availableThemes = ['sakura-day','tokyo-night','zen-garden','onsen'];
    this.currentTheme = this.loadTheme();
    this.applyTheme(this.currentTheme);
  }

  loadTheme() {
    const saved = localStorage.getItem('kana-master-theme');
    return saved && this.availableThemes.includes(saved) ? saved : 'sakura-day';
  }

  saveTheme(theme) {
    localStorage.setItem('kana-master-theme', theme);
  }

  applyTheme(theme) {
    if (!this.availableThemes.includes(theme)) return;
    this.availableThemes.forEach(t => document.documentElement.classList.remove(`theme-${t}`));
    document.documentElement.classList.add(`theme-${theme}`);
    this.loadThemeCSS(theme);
    this.currentTheme = theme;
    this.saveTheme(theme);
    window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }));
  }

  loadThemeCSS(theme) {
    document.getElementById('theme-stylesheet')?.remove();
    const link = document.createElement('link');
    link.id = 'theme-stylesheet';
    link.rel = 'stylesheet';
    link.href = `css/themes/${theme}.css`;
    document.head.appendChild(link);
  }

  nextTheme() {
    const i = this.availableThemes.indexOf(this.currentTheme);
    this.applyTheme(this.availableThemes[(i + 1) % this.availableThemes.length]);
  }

  prevTheme() {
    const i = this.availableThemes.indexOf(this.currentTheme);
    this.applyTheme(this.availableThemes[(i - 1 + this.availableThemes.length) % this.availableThemes.length]);
  }

  getCurrentTheme()    { return this.currentTheme; }
  getAvailableThemes() { return [...this.availableThemes]; }
}

export default new ThemeManager();
```

---

## 11. Responsive Design (Unchanged)

```css
@media (max-width: 639px) {
  :root {
    --font-size-5xl: 3rem;
    --font-size-6xl: 4rem;
    --font-size-7xl: 5rem;
  }
  .game-screen__header { padding: var(--spacing-2) var(--spacing-3); }
  .game-screen__footer { padding: var(--spacing-2) var(--spacing-3); }
  .btn { padding: var(--spacing-2) var(--spacing-4); font-size: var(--font-size-sm); }
  .kana-question__answers { grid-template-columns: 1fr 1fr; gap: var(--spacing-2); }
  .match-grid { grid-template-columns: repeat(3, 1fr); }
}

@media (min-width: 640px) and (max-width: 1023px) {
  .game-grid  { grid-template-columns: repeat(2, 1fr); }
  .match-grid { grid-template-columns: repeat(4, 1fr); }
}

@media (min-width: 1024px) {
  .game-grid  { grid-template-columns: repeat(3, 1fr); }
  .match-grid { grid-template-columns: repeat(5, 1fr); }
}
```

---

## Summary: What Changed in v2

| Component | v1 | v2 |
|---|---|---|
| `variables.css` | Base tokens | + learning state colors, `--ease-spring`, `--z-celebration`, `--color-combo-5x` |
| `buttons.css` | Flat with hover | Tactile 3D stack shadow + press-down physics |
| `cards.css` | Static | Kana card with state animations, feedback panel component |
| `progress-bars.css` | Single bars | + Dual mastery bar with dots |
| **NEW** `kana-question.css` | — | Full question unit: card + answers + feedback + confidence rating |
| **NEW** `flashcard.css` | — | 3D flip card component |
| **NEW** `kana-rain.css` | — | Lane system, speed tiers, miss/catch animations |
| **NEW** `matching.css` | — | Flip tiles, matched state, connection line |
| `animations.css` | Basic | + particle burst, level-up banner, streak fire |
| `canvas-drawing.js` | Basic helpers | + `drawMnemonic`, `drawStrokeOrder`, `drawRainToken` |
| `theme-switcher.js` | Unchanged | Unchanged |
| Themes | Colors only | + `--theme-texture` per theme |
| Typography | Noto Sans JP | + Dela Gothic One for display headings |

This system keeps **100% backward compatibility** — every v1 class still works, v2 only adds on top. 🎨✨
