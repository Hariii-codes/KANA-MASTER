# 🎌 KANA MASTER — Complete Product Requirements Document
**Version 2.0 — With Mnemonic Learning System**

---

## Table of Contents
1. [Executive Summary](#1-executive-summary)
2. [Product Vision](#2-product-vision)
3. [Target Audience](#3-target-audience)
4. [Core Value Proposition](#4-core-value-proposition)
5. [Game Mechanics Overview](#5-game-mechanics-overview)
6. [Progression System](#6-progression-system)
7. [Mnemonic Hint System](#7-mnemonic-hint-system)
8. [Mini-Games Detailed Specifications](#8-mini-games-detailed-specifications)
9. [Data Structures & Content](#9-data-structures--content)
10. [Technical Architecture](#10-technical-architecture)
11. [Visual Design & Themes](#11-visual-design--themes)
12. [Audio & Sound Design](#12-audio--sound-design)
13. [Monetization & Business Model](#13-monetization--business-model)
14. [Analytics & Success Metrics](#14-analytics--success-metrics)
15. [Development Roadmap](#15-development-roadmap)
16. [Stretch Features & Future Plans](#16-stretch-features--future-plans)

---

## 1. Executive Summary

**Kana Master** is an arcade-style Japanese language learning game that transforms rote memorization into engaging gameplay. By combining rapid-fire mini-games with a sophisticated mnemonic hint system, players learn hiragana, katakana, kanji, vocabulary, and basic grammar through pattern recognition, repetition, and memorable associations.

**Key Differentiator:** Unlike flashcard apps (Anki, Duolingo), Kana Master uses game mechanics and visual mnemonics to make learning addictive rather than chore-like.

**Development Timeline:** 8 weeks to v1.0, 16 weeks to v2.0

---

## 2. Product Vision

### Mission Statement
> "Make Japanese vocabulary and kanji stick through play, not pain."

### Core Principles
1. **Learn by doing** — Active recall beats passive reading
2. **Memorable over mechanical** — Mnemonics create lasting mental images
3. **Progressive difficulty** — Always challenged, never overwhelmed
4. **Short sessions** — 5-10 minutes daily beats weekly cramming
5. **Instant gratification** — Feedback loops every 3-5 seconds

### What Kana Master is NOT
- ❌ A textbook replacement
- ❌ A grammar reference app
- ❌ A passive learning experience
- ❌ Boring

---

## 3. Target Audience

### Primary
- **Age:** 15-35
- **Motivation:** Anime/manga fans, J-pop enthusiasts, travelers, language hobbyists
- **Experience Level:** Absolute beginners to JLPT N5-N4 level
- **Gaming Experience:** Casual mobile gamers
- **Platform:** Desktop browsers, mobile web (future: native apps)

### Secondary
- **Students:** Supplementing formal Japanese classes
- **Self-learners:** Using textbooks like Genki but need practice reinforcement

### User Personas

**Persona A: Anime Fan Alex**
- 22-year-old college student
- Watches 10+ hours of anime weekly
- Wants to understand basic phrases and read simple manga
- Has tried Duolingo but found it tedious
- Plays mobile games casually

**Persona B: Traveler Taylor**
- 28-year-old professional
- Planning Japan trip in 6 months
- Wants restaurant/menu literacy and basic conversation
- Limited study time (15 min/day max)
- Gamified approach appeals to them

**Persona C: Student Sam**
- 19-year-old taking Japanese 101
- Struggling with kanji memorization
- Needs practice outside of class
- Visual learner who benefits from mnemonics

---

## 4. Core Value Proposition

### For Players
| Benefit | How It's Delivered |
|---------|-------------------|
| **Memorable kanji** | Visual mnemonics + radical breakdowns |
| **Reading speed** | Fast-paced typing/reaction games |
| **Vocabulary retention** | Spaced repetition through gameplay |
| **Motivation** | Streaks, XP, unlocks, themes |
| **5-min daily practice** | Quick sessions, instant engagement |

### vs. Competitors

| Feature | Kana Master | Duolingo | Anki | WaniKani |
|---------|-------------|----------|------|----------|
| Mnemonic system | ✅ Rich | ❌ | Optional | ✅ Radical-based |
| Gameplay variety | 5+ mini-games | 1-2 | 1 | 1 quiz type |
| Speed emphasis | ✅ Fast-paced | ❌ Slow | ❌ Self-paced | ❌ Self-paced |
| Visual polish | ✅ Themes, effects | ✅ | ❌ Basic | ✅ Clean |
| Free core | ✅ Yes | ✅ Yes | ✅ Yes | ❌ Freemium |

---

## 5. Game Mechanics Overview

### Central Hub: The Learning Dojo

```
┌─────────────────────────────────────────┐
│  🎌 KANA MASTER            Level 7 🔥 5  │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━│
│  XP: 1250/2000 to Level 8              │
│  ████████████░░░░░░░░░░ 63%            │
│                                          │
│  🎮 Today's Games                        │
│  ┌──────────┐  ┌──────────┐            │
│  │ Falling  │  │ Card     │            │
│  │ Kana ▶   │  │ Match ▶  │            │
│  │ ⭐ 420   │  │ ⭐ 180   │            │
│  └──────────┘  └──────────┘            │
│  ┌──────────┐  ┌──────────┐            │
│  │ Vocab    │  │ Kanji    │            │
│  │ Runner 🔒│  │ Lab 🔒   │            │
│  └──────────┘  └──────────┘            │
│                                          │
│  💰 450 coins  📅 Daily streak: 5 days │
│  🎨 Theme: Sakura Day  ⚙️ Settings     │
└─────────────────────────────────────────┘
```

### Shared Mechanics Across All Games

**Scoring System:**
- Base points for correct actions (varies by game)
- Combo multiplier: 1x → 1.5x → 2x → 3x (5 correct in row)
- Perfect completion bonus
- Speed bonus (fast = more points)

**Lives/Health:**
- 3 hearts per game session
- Wrong answer: -1 heart
- Heart regeneration: Watch 30-sec ad OR wait 1 hour OR spend 50 coins
- Extra hearts: Purchase in shop

**Power-ups (universal):**
- 🛡️ Shield (next wrong answer forgiven)
- ⏸️ Time Freeze (slows game for 5 seconds)
- 💣 Bomb (clears all current challenges)
- 🔍 Hint (shows answer - costs coins)

---

## 6. Progression System

### Level Structure

```
Level 1-3:   Hiragana vowels + ka-line
Level 4-6:   Complete Hiragana set
Level 7-10:  Hiragana speed + 50 basic vocab words
Level 11-15: Katakana introduction
Level 16-20: Katakana + Hiragana mixed + 100 vocab
Level 21-25: Basic kanji (numbers, days, common nouns)
Level 26-30: Kanji + simple sentences
Level 31-40: Advanced kanji + grammar patterns
Level 41+:   Expert challenges (JLPT N4 prep)
```

### XP & Unlock System

| Total XP | Level | Unlocks |
|----------|-------|---------|
| 0 | 1 | Falling Kana (Hiragana: a-no) |
| 200 | 2 | Hiragana: ka-sa lines |
| 500 | 3 | Card Match game |
| 1000 | 4 | Hiragana: ta-na lines |
| 1500 | 5 | Vocab Runner (demo mode) |
| 2000 | 6 | Complete Hiragana set |
| 3000 | 7 | Vocab Runner (full) |
| 5000 | 8 | Katakana: vowels + ka-line |
| 7500 | 9 | Sentence Builder |
| 10000 | 10 | Kanji Memory Lab (basic 20) |
| 15000 | 11 | Theme: Tokyo Night |
| 20000 | 12 | Katakana complete |
| 30000 | 13 | Kanji: 100 characters |
| 50000 | 14 | Theme: Zen Garden |
| 75000 | 15 | All games + Expert mode |

### Daily Streak System

```
Day 1-3:   Basic coin bonus (+10 coins)
Day 4-7:   Unlock Streak Flame badge (+25 coins)
Day 8-14:  Weekly reward chest (+100 coins)
Day 15-30: Monthly reward box (rare theme unlock)
Day 30+:   Legendary status (custom badge)
```

**Miss a day?**
- Grace period: 24 hours to maintain streak
- Streak freeze item: Purchase for 200 coins OR from daily reward
- Lost streak = restart from Day 1

### Mastery System

Each character/word has mastery level:
```
0 (New) → 1 (Seen) → 2 (Recognizing) → 3 (Familiar) →
4 (Mastered) → 5 (Expert)

Algorithm:
- Correct: +1 mastery point
- Incorrect: -2 mastery points
- Time decay: -1 point per week without review
- Max points needed per level: 5, 10, 20, 40, 80
```

---

## 7. Mnemonic Hint System

### Philosophy

**"Kanji are built from stories, not random strokes"**

Every kanji in Kana Master includes:
1. **Radical breakdown** — Component parts identified
2. **Visual mnemonic** — Memorable story linking parts to meaning
3. **Stroke order guide** — Animated direction
4. **Similar kanji warnings** — Don't confuse lookalikes

### Hint Tiers

**Tier 1: Reading (Free)**
```
猫 → "ねこ (neko)"
```

**Tier 2: Meaning + Basic Hint (2 coins)**
```
猫 → "cat"
Hint: "Animal radical on the left"
```

**Tier 3: Radical Breakdown (5 coins)**
```
猫 = 犭 + 苗
犭 = animal/beast radical
苗 = sprouting seedling
```

**Tier 4: Memory Story (10 coins)**
```
"CAT is an ANIMAL (犭) that chases sprouting SEEDLINGS (苗)
in the garden 🐱🌱"
```

**Tier 5: Stroke Animation (15 coins)**
```
[Animated stroke order plays]
Tip: Start with left radical (3 strokes),
then right side top-to-bottom
```

**Tier 6: Similar Kanji Comparison (20 coins)**
```
猫 vs 狠 vs 狩

猫: neko (cat) - has sprouting seedlings (苗)
狠: zen (harsh) - has eye part (艮)
狩: kari (hunt) - has guard part (守)
```

### In-Game Hint Integration

**Falling Kana/Kanji Mode:**
- Kanji falls from top
- Press **H** key anytime → Hint overlay appears
- Game pauses while viewing hint
- Return to game: Kanji continues from same position

**Vocab Runner:**
- Hint icon (💡) appears above each vocab choice
- Tap/click → Show Tier 2 hint instantly
- Hold 2 seconds → Show Tier 3+ hint

**Card Match:**
- Hover over any card → Peek at reading (free)
- During mismatch → Show hint tier based on how many times missed

**Kanji Memory Lab:**
- Entire game IS a hint system
- Progressive reveal: radicals → story → kanji

### Hint Economy

| Action | Coin Cost | Notes |
|--------|-----------|-------|
| Tier 2 hint | 2 | Reading + meaning |
| Tier 3 hint | 5 | Radical breakdown |
| Tier 4 hint | 10 | Full mnemonic story |
| Tier 5 hint | 15 | Stroke animation |
| Tier 6 hint | 20 | Similar kanji |
| Bulk hint pack | 100 | 10 hints of any tier |

**Earning Coins:**
```
Correct answer:      +1 coin
Perfect game:        +10 coins
Level up:            +50 coins
New mastery:         +25 coins
Daily login:         +10 coins
Weekly streak:       +50 coins
Monthly streak:      +200 coins
Achievement:         +100 coins
Share progress:      +5 coins
```

---

## 8. Mini-Games Detailed Specifications

### 🎯 Game 1: Falling Kana

**Type:** Typing defense / Reaction game

**Objective:** Destroy falling characters before they reach the bottom

**Mechanics:**
```
Screen Layout:
┌─────────────────────────────────────┐
│   Score: 1,250  Lives: ❤️❤️❤️       │
│   Combo: x2.0  Streak: 12           │
│                                     │
│         あ                          │
│              か                     │
│    さ                               │
│                                     │
│                                     │
│                                     │
│                                     │
│                                     │
│   [Type: a]                         │
└─────────────────────────────────────┘

Gameplay Loop:
1. Kana appears at top, falls at speed X
2. Player types romaji reading
3. Correct → Kana explodes (particles) + score
4. Incorrect → Shake effect, try again
5. Hit bottom → -1 life
6. 0 lives → Game Over screen
```

**Difficulty Progression:**
```
Easy Mode:
- Fall speed: Slow (60px/sec)
- Spawn rate: 1 every 3 seconds
- Characters: Hiragana a-no line only
- Lives: 5

Medium Mode:
- Fall speed: Medium (100px/sec)
- Spawn rate: 1 every 2 seconds
- Characters: All hiragana
- Lives: 3

Hard Mode:
- Fall speed: Fast (150px/sec)
- Spawn rate: 1 every 1.5 seconds
- Characters: Hiragana + Katakana mixed
- Lives: 3

Expert Mode:
- Fall speed: Very fast (200px/sec)
- Spawn rate: 1 every 1 second
- Characters: Kanji + mixed kana
- Lives: 2
```

**Scoring:**
```
Base correct:     +100 points
Combo x2:         +200 points
Combo x3:         +300 points
Perfect game:     +500 bonus
Speed bonus:      +50 points (under 1 sec)
```

**Power-ups:**
```
❄️ Freeze:  Slows all falling kana 50% for 5 seconds
💣 Bomb:     Destroys all current kana on screen
❤️ Life:     Adds +1 heart
🛡️ Shield:   Next miss doesn't cost a life
⏰ Time:     Slows spawn rate for 10 seconds
```

**Controls:**
- Desktop: Type romaji on keyboard
- Mobile: On-screen romaji keyboard appears

**Win/Lose Conditions:**
```
Win:  Survive for 60 seconds
Lose:  Lose all lives
Bonus:  Continue past 60 sec for high score mode
```

---

### 🃏 Game 2: Card Match

**Type:** Memory puzzle

**Objective:** Clear the board by matching character pairs

**Mechanics:**
```
Grid Sizes (progressive):
Level 1-3:   4x4 grid (16 cards, 8 pairs)
Level 4-6:   6x4 grid (24 cards, 12 pairs)
Level 7-10:  6x6 grid (36 cards, 18 pairs)
Level 11+:   8x6 grid (48 cards, 24 pairs)

Match Types:
- Hiragana ↔ Romaji
- Katakana ↔ Romaji
- Kana ↔ Kana (Hiragana ↔ Katakana)
- Kanji ↔ Meaning
- Vocab word ↔ Reading
```

**Gameplay Loop:**
```
1. Cards arranged face-down in grid
2. Player clicks card A → Flips face-up
3. Player clicks card B → Flips face-up
4. If match: Cards glow, stay face-up, +100 points
5. If mismatch: Cards shake, flip back after 1 second
6. Complete all pairs → Level complete
```

**Scoring:**
```
Match made:        +50 points
Combo matches:     +25 bonus per consecutive match
Fewest moves:      +100 bonus (under par)
Time bonus:        +1 point per remaining second
Perfect game:      +500 bonus (no mismatches)
```

**Hint System:**
```
Free peek:         Hover over any card (shows for 0.5 sec)
Hint cost:         5 coins → Reveals 2 random matches
Super hint:        15 coins → Reveals all matches for 2 seconds
```

**Difficulty Variations:**
```
Classic:           Standard memory match
Speed Run:         30-second timer, match as many as possible
Limited Moves:     Only X moves allowed, plan carefully
Zen Mode:          No timer, no lives, relaxed pace
```

---

### 🏃 Game 3: Vocab Runner

**Type:** Endless runner with vocabulary choices

**Objective:** Run as far as possible while collecting correct vocabulary meanings

**Mechanics:**
```
Screen Layout:
┌─────────────────────────────────────┐
│   Distance: 1,250m  Score: 3,420    │
│   Lives: ❤️❤️❤️  Speed: 1.5x         │
│                                     │
│          猫 (neko)                  │
│                                     │
│   [dog]   [cat]   [fish]            │
│    ↑        ↑        ↑              │
│   Lane 1  Lane 2  Lane 3            │
│                                     │
│         🏃 Character                │
└─────────────────────────────────────┘

Gameplay Loop:
1. Japanese word appears above lanes
2. Three English meanings appear (1 correct, 2 wrong)
3. Player swipes/presses lane with correct meaning
4. Correct: +100 points, character jumps to collect
5. Incorrect: Character stumbles, -1 life
6. Speed increases every 500m
```

**Lanes & Controls:**
```
Desktop:
- Left Arrow: Lane 1
- Up Arrow: Lane 2
- Right Arrow: Lane 3

Mobile:
- Swipe left/right: Change lanes
- Tap lane: Jump to that lane
```

**Obstacles:**
```
Wrong meanings:        -1 life if hit
Similar kanji traps:   Looks correct but isn't
Speed zones:           Must answer quickly or fall behind
```

**Power-ups:**
```
🛡️ Shield:         Next wrong answer is forgiven
⏰ Slow-mo:        Slow speed for 5 seconds
🎯 Auto-correct:   Next answer is automatic
💰 Coin magnet:    Attract coins for 10 seconds
```

**Difficulty Progression:**
```
Level 1-5:   Basic nouns (animals, food, colors)
Level 6-10:  Verbs + adjectives
Level 11+:   Full sentences
Speed:       Increases every 500m
```

**Scoring:**
```
Correct answer:      +100 points
Combo (5+):         +50 bonus each
Distance bonus:     +1 point per meter
Coin collection:    +10 coins
High score:         Track best distance
```

---

### 📝 Game 4: Sentence Builder

**Type:** Drag-and-drop grammar puzzle

**Objective:** Arrange scrambled words into correct Japanese sentences

**Mechanics:**
```
Screen Layout:
┌─────────────────────────────────────┐
│   Level 7  Sentence 23/50           │
│   Score: 2,100                      │
│                                     │
│   "I eat apples"                   │
│                                     │
│   ┌─────────────────────────────┐  │
│   │  [を]  [私]  [りんご]  [食べる] │  │
│   │    ↑      ↑       ↑        ↑    │  │
│   │   wo    watashi  ringo   taberu │  │
│   └─────────────────────────────┘  │
│                                     │
│   [Build Sentence]  [Hint 💡]       │
└─────────────────────────────────────┘

Target: 私はりんごを食べる
          (watashi wa ringo wo taberu)
          "I eat apples"
```

**Gameplay Loop:**
```
1. English sentence shown
2. Japanese word tiles provided (scrambled)
3. Player drags tiles to build sentence
4. Submit to check
5. Correct: +200 points, next sentence
6. Incorrect: Highlight mistakes, try again
```

**Progression:**
```
Level 1-5:   Subject + Verb (ex: "I eat")
Level 6-10:  Subject + Object + Verb (ex: "I eat rice")
Level 11-15: Add particles (wa, wo, ga)
Level 16-20: Time expressions + place words
Level 21+:   Complex sentences with modifiers
```

**Hint System:**
```
Hint 1 (5 coins):     Show first word only
Hint 2 (10 coins):    Show sentence structure pattern
Hint 3 (20 coins):    Show full correct answer
```

**Scoring:**
```
Correct first try:    +200 points
Correct second try:   +100 points
Correct third try:    +50 points
Perfect level:        +500 bonus (no hints)
Speed bonus:          +50 points (under 10 seconds)
```

---

### 🧩 Game 5: Kanji Memory Lab

**Type:** Interactive kanji learning tool

**Objective:** Learn kanji through radical decomposition and mnemonic stories

**Mechanics:**
```
Screen Layout:
┌─────────────────────────────────────┐
│   Kanji Memory Lab    Mastered: 12/50│
│                                     │
│           [森 - forest]             │
│                                     │
│   Components:                       │
│   ┌─────┐  ┌─────┐  ┌─────┐         │
│   │ 木  │  │ 木  │  │ 木  │         │
│   │tree │  │tree │  │tree │         │
│   └─────┘  └─────┘  └─────┘         │
│                                     │
│   Mnemonic Story:                   │
│   "Three TREES make a FOREST 🌲🌲🌲"│
│                                     │
│   [Practice]  [Quiz Me]  [Next→]    │
└─────────────────────────────────────┘

Learning Flow:
1. See kanji large in center
2. Reveal: Break into components
3. Reveal: Show mnemonic story
4. Practice: Trace stroke order (optional)
5. Quiz: Identify from similar options
```

**Learning Modes:**

**Study Mode:**
- Progressively reveal kanji parts
- Read mnemonic story
- View stroke animation
- No time pressure

**Practice Mode:**
- Drag components to build kanji
- Get instant feedback
- Repeat until confident

**Quiz Mode:**
```
Format A: Kanji → Meaning
"Which is 'forest'?"
A) 林  B) 森  C) 村

Format B: Meaning → Kanji
"Show me 'mountain'"
A) 山  B) 川  C) 火

Format C: Component → Kanji
"Combine 木 + 木 = ?"
A) 森  B) 林  C) 本
```

**Progression:**
```
Set 1: Numbers (一, 二, 三, 四, 五, 六, 七, 八, 九, 十)
Set 2: Nature (山, 川, 天, 雨, 火, 水, 木, 林, 森)
Set 3: Basic nouns (人, 女, 男, 子, 犬, 猫, 鳥)
Set 4: Actions (食, 飲, 見, 聞, 話, 読, 書)
Set 5: Time (日, 月, 年, 今, 昨, 明, 時)
...and more
```

**Scoring:**
```
Study session:      +10 XP per kanji
Practice complete:  +50 XP
Quiz perfect:       +200 XP
Mastery gained:     +100 XP
```

---

### 🔮 Game 6: Mnemonic Match

**Type:** Pattern matching + story recall

**Objective:** Match kanji to their mnemonic fragments, then recall stories from memory

**Mechanics:**
```
Round 1: Match kanji to components
┌─────────────────────────────────────┐
│   Match kanji to their parts!       │
│                                     │
│   [森] ←→ [Three trees]             │
│   [林] ←→ [Two trees]               │
│   [木] ←→ [One tree]                │
│   [本] ←→ [Tree with base]          │
└─────────────────────────────────────┘

Round 2: Match kanji to stories
┌─────────────────────────────────────┐
│   Complete the mnemonic!            │
│                                     │
│   [川] "Water flowing between..."  │
         A) ...two banks ⬅️ Correct
         B) ...three mountains
         C) ...four houses

   [山] "Mountain peaks rise..."      │
         A) ...like waves
         B) ...toward the sky ⬅️ Correct
         C) ...in a line
└─────────────────────────────────────┘

Round 3: Reverse - story to kanji
┌─────────────────────────────────────┐
│   "Three trees make a forest"       │
│   Which kanji?                      │
│                                     │
│   A) 林    B) 森 ⬅️ Correct    C) 村 │
└─────────────────────────────────────┘
```

**Scoring:**
```
Round 1 match:     +25 points
Round 2 match:     +50 points
Round 3 correct:   +100 points
Perfect all rounds: +500 bonus
```

**Difficulty:**
```
Easy:   3 pairs per round
Medium: 5 pairs per round
Hard:   8 pairs per round
Expert: Timed (60 seconds for all 3 rounds)
```

---

## 9. Data Structures & Content

### Character Data (Kana)

```javascript
// data/hiragana.js
export const hiraganaData = [
  {
    character: 'あ',
    romaji: 'a',
    reading: 'a',
    type: 'hiragana',
    line: 'a', // a, ka, sa, ta, na, ha, ma, ya, ra, wa, n
    order: 1,
    mnemonic: 'Ah! (looks like a mouth open in surprise)',
    strokeCount: 3,
    similarCharacters: ['お', 'あ'],
    audioFile: 'sounds/hiragana/a.mp3'
  },
  {
    character: 'か',
    romaji: 'ka',
    reading: 'ka',
    type: 'hiragana',
    line: 'ka',
    order: 6,
    mnemonic: 'Ka! (like the letter Ka with a tail)',
    strokeCount: 3,
    similarCharacters: ['が', 'か'],
    audioFile: 'sounds/hiragana/ka.mp3'
  },
  // ... all 46 hiragana
];
```

### Vocabulary Data

```javascript
// data/vocab.js
export const vocabData = [
  {
    id: 1,
    japanese: '猫',
    kana: 'ねこ',
    romaji: 'neko',
    english: 'cat',
    partOfSpeech: 'noun',
    level: 1,
    frequency: 'common',
    exampleSentence: '猫がいます。',
    exampleTranslation: 'There is a cat.',
    tags: ['animal', 'noun'],
    relatedKanji: ['猫', '化'],
    jlptLevel: 'N5'
  },
  {
    id: 2,
    japanese: '食べる',
    kana: 'たべる',
    romaji: 'taberu',
    english: 'to eat',
    partOfSpeech: 'verb',
    level: 3,
    frequency: 'common',
    exampleSentence: 'りんごを食べる。',
    exampleTranslation: 'I eat an apple.',
    tags: ['verb', 'action'],
    relatedKanji: ['食', 'べ'],
    jlptLevel: 'N5'
  },
  // ... 500+ vocabulary items
];
```

### Kanji Data (with Mnemonics)

```javascript
// data/kanji.js
export const kanjiData = [
  {
    id: 1,
    kanji: '猫',
    readings: {
      onyomi: ['ビョウ'],
      kunyomi: ['ねこ'],
      nanori: []
    },
    meanings: ['cat'],
    level: 10,
    jlpt: 'N5',
    strokeCount: 11,
    strokeOrder: 'left-to-right, top-to-bottom',

    // Mnemonic system
    components: [
      {
        radical: '犭',
        meaning: 'animal/beast',
        position: 'left',
        strokes: 3
      },
      {
        radical: '苗',
        meaning: 'sprouting seedling',
        position: 'right',
        strokes: 8
      }
    ],

    mnemonicStory: "A CAT is an ANIMAL (犭) that likes to chase SPRINGING sprouts (苗) in the garden 🐱🌱",
    mnemonicVisual: "🐱 chasing 🌱 in a garden",

    strokeOrder: [
      {stroke: 1, direction: 'left-top', description: 'Start radical'},
      {stroke: 2, direction: 'down', description: 'Radical vertical'},
      // ... all 11 strokes
    ],

    lookalikes: [
      {kanji: '狠', reading: 'zen', meaning: 'harsh', difference: 'has 艮 instead of 苗'},
      {kanji: '狩', reading: 'kari', meaning: 'hunt', difference: 'has 守 instead of 苗'}
    ],

    compounds: [
      {word: '猫', reading: 'neko', meaning: 'cat'},
      {word: '子猫', reading: 'koneko', meaning: 'kitten'},
      {word: '猫に小判', reading: 'neko ni koban', meaning: 'pearls before swine (literal: gold coins to a cat)'}
    ],

    frequency: 'common',
    tags: ['animal', 'nature'],
    audioFile: 'sounds/kanji/neko.mp3'
  },

  // More examples
  {
    id: 2,
    kanji: '森',
    readings: {
      onyomi: ['シン'],
      kunyomi: ['もり'],
      nanori: []
    },
    meanings: ['forest'],
    level: 8,
    jlpt: 'N5',
    strokeCount: 12,
    strokeOrder: 'top-to-bottom',

    components: [
      {
        radical: '木',
        meaning: 'tree',
        position: 'top',
        count: 3
      }
    ],

    mnemonicStory: "Three TREES (木木木) make a FOREST 🌲🌲🌲 - more trees = more forest!",
    mnemonicVisual: "🌲🌲🌲 standing together in a dense group",

    lookalikes: [
      {kanji: '林', reading: 'hayashi', meaning: 'woods', difference: 'Only 2 trees'},
      {kanji: '本', reading: 'hon', meaning: 'book', meaning: 'tree with roots'}
    ],

    compounds: [
      {word: '森', reading: 'mori', meaning: 'forest'},
      {word: '森林', reading: 'shinrin', meaning: 'forest (formal)'},
      {word: '森の熊', reading: 'mori no kuma', meaning: 'bear in the forest'}
    ]
  },

  {
    id: 3,
    kanji: '山',
    readings: {
      onyomi: ['サン'],
      kunyomi: ['やま'],
      nanori: []
    },
    meanings: ['mountain'],
    level: 5,
    jlpt: 'N5',
    strokeCount: 3,
    strokeOrder: 'middle-vertical, sides-outward',

    components: [
      {
        radical: '山',
        meaning: 'mountain (itself is a radical)',
        position: 'whole',
        strokes: 3
      }
    ],

    mnemonicStory: "The middle stroke is the mountain PEAK rising up, and the two side strokes are the mountain slopes going down ⛰️",
    mnemonicVisual: "⛰️ mountain peak in the center",

    lookalikes: [
      {kanji: '川', reading: 'kawa', meaning: 'river', difference: 'Vertical lines, middle is longer'},
      {kanji: '出', reading: 'de', meaning: 'exit', difference: 'Has extra horizontal line'}
    ],

    compounds: [
      {word: '山', reading: 'yama', meaning: 'mountain'},
      {word: '火山', reading: 'kazan', meaning: 'volcano'},
      {word: '富士山', reading: 'fujisan', meaning: 'Mt. Fuji'}
    ]
  },

  // ... 500+ kanji with full mnemonic data
];
```

### Player Progress Data

```javascript
// Stored in localStorage
export const playerProgress = {
  // Profile
  playerId: 'uuid-generated-on-start',
  playerName: 'Player',
  avatar: 'default-avatar',
  joinDate: '2026-05-10',

  // Progression
  totalXP: 1250,
  level: 7,
  xpToNextLevel: 750,

  // Streaks
  currentStreak: 5,
  longestStreak: 12,
  lastPlayDate: '2026-05-10',
  streakFreezes: 2,

  // Currency
  coins: 450,
  totalCoinsEarned: 2340,

  // Unlocks
  unlockedGames: ['falling-kana', 'card-match'],
  unlockedThemes: ['sakura-day'],
  unlockedLevels: [1, 2, 3, 4, 5, 6, 7],

  // Mastery tracking
  masteredKana: {
    hiragana: ['あ', 'い', 'う', 'え', 'お', 'か', 'き', 'く', 'け', 'こ'],
    katakana: ['ア', 'イ', 'ウ', 'エ', 'オ']
  },
  masteredKanji: [1, 2, 3, 4, 5], // IDs from kanjiData
  masteredVocab: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], // IDs from vocabData

  // Item mastery (detailed)
  itemMastery: {
    'kana_あ': {
      seenCount: 45,
      correctCount: 42,
      incorrectCount: 3,
      lastSeen: '2026-05-10T14:30:00Z',
      lastCorrect: '2026-05-10T14:28:00Z',
      masteryLevel: 4, // 0-5 scale
      nextReview: '2026-05-11T14:30:00Z'
    },
    // ... for every item
  },

  // Game statistics
  stats: {
    gamesPlayed: 127,
    gamesCompleted: 98,
    totalTimePlayed: 18450, // seconds
    totalCorrectAnswers: 3420,
    totalIncorrectAnswers: 380,
    averageAccuracy: 0.90,
    bestStreak: 47,
    hintsUsed: 156,
    powerupsUsed: 89
  },

  // Game-specific stats
  gameStats: {
    'falling-kana': {
      gamesPlayed: 45,
      highScore: 15420,
      totalCorrect: 1240,
      bestCombo: 23,
      favoritesTheme: 'tokyo-night'
    },
    'card-match': {
      gamesPlayed: 32,
      gamesCompleted: 28,
      bestTime: 45, // seconds
      perfectGames: 12
    },
    // ... for each game
  },

  // Settings
  settings: {
    soundEnabled: true,
    musicEnabled: true,
    vibrationEnabled: true,
    currentTheme: 'sakura-day',
    difficulty: 'medium',
    language: 'en', // for UI
    autoSave: true
  },

  // Achievements
  achievements: [
    {id: 'first-game', unlocked: true, date: '2026-05-01'},
    {id: 'week-streak', unlocked: true, date: '2026-05-08'},
    {id: 'master-50-kanji', unlocked: false, date: null}
    // ... achievements
  ],

  // Daily challenges
  dailyChallenges: {
    date: '2026-05-10',
    completed: [1, 2], // challenge IDs completed
    challenges: [
      {id: 1, task: 'Play Falling Kana 3 times', reward: 50, completed: true},
      {id: 2, task: 'Reach 1000 XP in any game', reward: 75, completed: true},
      {id: 3, task: 'Master 5 new kana', reward: 100, completed: false},
      {id: 4, task: 'Use 3 hints in Kanji Lab', reward: 25, completed: false}
    ]
  }
};
```

### Achievement Definitions

```javascript
// data/achievements.js
export const achievements = [
  {
    id: 'first-game',
    name: 'First Steps',
    description: 'Complete your first game',
    icon: '🎮',
    xpReward: 50,
    coinReward: 10,
    requirement: {type: 'gamesPlayed', value: 1}
  },
  {
    id: 'week-streak',
    name: 'Week Warrior',
    description: 'Maintain a 7-day streak',
    icon: '🔥',
    xpReward: 200,
    coinReward: 100,
    requirement: {type: 'streak', value: 7}
  },
  {
    id: 'master-50-kanji',
    name: 'Kanji Scholar',
    description: 'Master 50 kanji',
    icon: '📚',
    xpReward: 1000,
    coinReward: 500,
    requirement: {type: 'mastery', itemType: 'kanji', value: 50}
  },
  {
    id: 'perfect-game',
    name: 'Perfectionist',
    description: 'Complete any game with 100% accuracy',
    icon: '💎',
    xpReward: 150,
    coinReward: 50,
    requirement: {type: 'accuracy', value: 1.0}
  },
  {
    id: 'combo-master',
    name: 'Combo King',
    description: 'Achieve a 50-combo in any game',
    icon: '⚡',
    xpReward: 300,
    coinReward: 150,
    requirement: {type: 'combo', value: 50}
  },
  {
    id: 'explorer',
    name: 'Game Explorer',
    description: 'Play all unlocked games at least once',
    icon: '🗺️',
    xpReward: 500,
    coinReward: 200,
    requirement: {type: 'gamesPlayed', value: 'all'}
  },
  // ... 50+ achievements
];
```

---

## 10. Technical Architecture

### Technology Stack

**Frontend:**
```javascript
{
  core: 'Vanilla JavaScript (ES6+)',
  rendering: 'HTML5 Canvas API',
  styling: 'CSS3 + CSS Grid + Flexbox',
  ui: 'Custom game UI framework',
  storage: 'localStorage + IndexedDB (for larger data)',
  audio: 'Web Audio API',
  speech: 'Web Speech API (Japanese synthesis)',
  input: 'Keyboard + Touch + Mouse'
}
```

**Backend (Future):**
```javascript
{
  api: 'RESTful API',
  database: 'PostgreSQL',
  auth: 'JWT tokens',
  realtime: 'WebSockets (for multiplayer)',
  hosting: 'AWS / Vercel'
}
```

### File Structure (Complete)

```
kana-master/
├── index.html                   # Main entry point
├── manifest.json                # PWA manifest
├── service-worker.js            # PWA service worker
├── package.json                 # Dependencies
├── README.md                    # Documentation
│
├── css/
│   ├── main.css                 # Global styles
│   ├── reset.css                # CSS reset
│   ├── variables.css            # CSS variables (themes)
│   ├── layout.css               # Layout classes
│   ├── components/              # Component styles
│   │   ├── buttons.css
│   │   ├── cards.css
│   │   ├── modals.css
│   │   ├── particles.css
│   │   └── progress-bars.css
│   └── themes/                  # Visual themes
│       ├── sakura-day.css
│       ├── tokyo-night.css
│       ├── zen-garden.css
│       └── onsen.css
│
├── js/
│   ├── main.js                  # App entry point
│   ├── app.js                   # Core app controller
│   │
│   ├── core/                    # Core systems
│   │   ├── EventBus.js          # Event management
│   │   ├── AudioManager.js      # Sound/music
│   │   ├── InputManager.js      # Input handling
│   │   ├── SaveManager.js       # Save/load data
│   │   ├── ProgressManager.js   # XP, levels, unlocks
│   │   ├── ThemeManager.js      # Theme switching
│   │   └── ParticleSystem.js    # Visual effects
│   │
│   ├── ui/                      # UI components
│   │   ├── HubUI.js             # Main hub screen
│   │   ├── GameUI.js            # Game overlay
│   │   ├── ProgressUI.js        # Progress bars, XP
│   │   ├── HintUI.js            # Hint system UI
│   │   ├── AchievementPopup.js  # Achievement notifications
│   │   ├── Modal.js             # Generic modal
│   │   └── Toast.js             # Toast notifications
│   │
│   ├── data/                    # Game data
│   │   ├── hiragana.js
│   │   ├── katakana.js
│   │   ├── vocab.js
│   │   ├── kanji.js
│   │   ├── achievements.js
│   │   └── levels.js
│   │
│   ├── games/                   # Mini-game implementations
│   │   ├── base/
│   │   │   ├── BaseGame.js      # Game base class
│   │   │   └── GameConfig.js    # Game configuration
│   │   ├── falling-kana/
│   │   │   ├── FallingKanaGame.js
│   │   │   ├── FallingCharacter.js
│   │   │   └── falling-kana-config.js
│   │   ├── card-match/
│   │   │   ├── CardMatchGame.js
│   │   │   ├── Card.js
│   │   │   └── card-match-config.js
│   │   ├── vocab-runner/
│   │   │   ├── VocabRunnerGame.js
│   │   │   ├── Runner.js
│   │   │   ├── Lane.js
│   │   │   └── vocab-runner-config.js
│   │   ├── sentence-builder/
│   │   │   ├── SentenceBuilderGame.js
│   │   │   ├── Tile.js
│   │   │   └── sentence-builder-config.js
│   │   ├── kanji-memory-lab/
│   │   │   ├── KanjiMemoryLab.js
│   │   │   ├── KanjiCard.js
│   │   │   ├── StrokeAnimation.js
│   │   │   └── kanji-lab-config.js
│   │   └── mnemonic-match/
│   │       ├── MnemonicMatchGame.js
│   │       ├── MatchCard.js
│   │       └── mnemonic-match-config.js
│   │
│   ├── systems/                 # Game systems
│   │   ├── HintSystem.js        # Hint economy
│   │   ├── MasterySystem.js     # Spaced repetition
│   │   ├── ComboSystem.js       # Combo tracking
│   │   ├── PowerUpSystem.js     # Power-up logic
│   │   ├── AchievementSystem.js # Achievement tracking
│   │   ├── DailyChallenge.js    # Daily challenges
│   │   └── SpacedRepetition.js  # SRS algorithm
│   │
│   ├── utils/                   # Utility functions
│   │   ├── math.js              # Math helpers
│   │   ├── random.js            # Random utilities
│   │   ├── animation.js         # Animation helpers
│   │   ├── storage.js           # Storage wrappers
│   │   ├── audio.js             # Audio generation
│   │   └── japanese.js          # Japanese-specific utils
│   │
│   └── constants.js             # Game constants
│
├── assets/
│   ├── fonts/                   # Typography
│   │   ├── JP-Font-Regular.woff2
│   │   └── JP-Font-Bold.woff2
│   ├── sounds/                  # Sound effects
│   │   ├── sfx/                 # Generated sounds
│   │   │   ├── correct.mp3
│   │   │   ├── wrong.mp3
│   │   │   ├── combo.mp3
│   │   │   ├── powerup.mp3
│   │   │   └── gameover.mp3
│   │   └── music/               # Background music
│   │       ├── calm.mp3
│   │       ├── energetic.mp3
│   │       └── boss.mp3
│   ├── images/                  # Static images
│   │   ├── icons/
│   │   ├── backgrounds/
│   │   └── particles/
│   └── sprites/                 # Game sprites
│       ├── characters/
│       ├── powerups/
│       └── effects/
│
├── tests/
│   ├── unit/                    # Unit tests
│   ├── integration/             # Integration tests
│   └── e2e/                     # End-to-end tests
│
└── docs/
    ├── API.md                   # API documentation
    ├── CONTRIBUTING.md          # Contributing guidelines
    └── DEPLOYMENT.md            # Deployment guide
```

### Core Classes

```javascript
// core/BaseGame.js
export class BaseGame {
  constructor(config) {
    this.config = config;
    this.score = 0;
    this.lives = config.startingLives;
    this.combo = 0;
    this.isPlaying = false;
    this.isPaused = false;
  }

  init() {
    // Initialize game
  }

  start() {
    this.isPlaying = true;
    this.gameLoop();
  }

  pause() {
    this.isPaused = true;
  }

  resume() {
    this.isPaused = false;
  }

  gameOver() {
    this.isPlaying = false;
    this.saveScore();
    this.showGameOverScreen();
  }

  update(deltaTime) {
    // Override in subclass
  }

  render() {
    // Override in subclass
  }

  gameLoop() {
    if (!this.isPlaying || this.isPaused) return;

    const deltaTime = this.getDeltaTime();
    this.update(deltaTime);
    this.render();

    requestAnimationFrame(() => this.gameLoop());
  }

  addScore(points) {
    this.combo++;
    const multiplier = this.getComboMultiplier();
    this.score += points * multiplier;
  }

  loseLife() {
    this.lives--;
    this.combo = 0;
    if (this.lives <= 0) {
      this.gameOver();
    }
  }

  getComboMultiplier() {
    if (this.combo >= 20) return 3.0;
    if (this.combo >= 10) return 2.0;
    if (this.combo >= 5) return 1.5;
    return 1.0;
  }
}
```

```javascript
// systems/HintSystem.js
export class HintSystem {
  constructor() {
    this.hintQueue = [];
    this.currentHint = null;
  }

  showHint(item, tier) {
    const cost = this.getHintCost(tier);

    if (!this.canAffordHint(cost)) {
      this.showInsufficientCoins();
      return;
    }

    const hint = this.generateHint(item, tier);
    this.deductCoins(cost);
    this.displayHint(hint);
    this.trackHintUsage(item, tier);
  }

  generateHint(item, tier) {
    switch(tier) {
      case 1:
        return {
          tier: 1,
          content: `Reading: ${item.reading || item.romaji}`,
          cost: 0
        };

      case 2:
        return {
          tier: 2,
          content: `Meaning: ${item.english || item.meanings[0]}`,
          cost: 2
        };

      case 3:
        return {
          tier: 3,
          content: this.generateComponentHint(item),
          cost: 5
        };

      case 4:
        return {
          tier: 4,
          content: item.mnemonicStory,
          cost: 10
        };

      case 5:
        return {
          tier: 5,
          content: 'Stroke animation...',
          animation: item.strokeOrder,
          cost: 15
        };

      case 6:
        return {
          tier: 6,
          content: this.generateLookalikeHint(item),
          cost: 20
        };

      default:
        return null;
    }
  }

  generateComponentHint(item) {
    if (!item.components) {
      return 'This character has no component breakdown.';
    }

    const components = item.components.map(comp =>
      `${comp.radical} (${comp.meaning})`
    ).join(' + ');

    return `Components: ${components}`;
  }

  generateLookalikeHint(item) {
    if (!item.lookalikes || item.lookalikes.length === 0) {
      return 'No similar characters found.';
    }

    let hint = `Don't confuse with:\n`;
    item.lookalikes.forEach(lookalike => {
      hint += `${lookalike.kanji} (${lookalike.reading}): ${lookalike.meaning}\n`;
      hint += `   Difference: ${lookalike.difference}\n`;
    });

    return hint;
  }

  getHintCost(tier) {
    const costs = {1: 0, 2: 2, 3: 5, 4: 10, 5: 15, 6: 20};
    return costs[tier] || 0;
  }

  canAffordHint(cost) {
    const coins = ProgressManager.getCoins();
    return coins >= cost;
  }

  deductCoins(amount) {
    ProgressManager.spendCoins(amount);
  }

  displayHint(hint) {
    HintUI.show(hint);
  }

  trackHintUsage(item, tier) {
    Analytics.trackHintUsed(item, tier);
  }
}
```

```javascript
// systems/MasterySystem.js
export class MasterySystem {
  constructor() {
    this.masteryLevels = {
      NEW: 0,
      SEEN: 1,
      RECOGNIZING: 2,
      FAMILIAR: 3,
      MASTERED: 4,
      EXPERT: 5
    };
  }

  recordResult(itemId, isCorrect, responseTime) {
    const mastery = this.getMasteryData(itemId);

    if (isCorrect) {
      mastery.correctCount++;
      mastery.masteryPoints = Math.min(
        mastery.masteryPoints + this.calculatePointsGain(mastery, responseTime),
        this.getMaxPointsForLevel(mastery.level)
      );
    } else {
      mastery.incorrectCount++;
      mastery.masteryPoints = Math.max(
        mastery.masteryPoints - 2,
        0
      );
    }

    mastery.lastSeen = new Date().toISOString();
    this.checkLevelUp(mastery);
    this.saveMasteryData(itemId, mastery);
  }

  calculatePointsGain(mastery, responseTime) {
    let points = 1;

    // Fast response = bonus point
    if (responseTime < 2000) {
      points += 0.5;
    }

    // High level = harder to gain points
    const levelMultiplier = 1 - (mastery.level * 0.1);
    points *= levelMultiplier;

    return Math.round(points);
  }

  getMaxPointsForLevel(level) {
    const thresholds = [0, 5, 10, 20, 40, 80];
    return thresholds[level] || 80;
  }

  checkLevelUp(mastery) {
    const maxPoints = this.getMaxPointsForLevel(mastery.level);

    if (mastery.masteryPoints >= maxPoints && mastery.level < 5) {
      mastery.level++;
      mastery.levelUpDate = new Date().toISOString();
      this.onLevelUp(mastery);
    }
  }

  onLevelUp(mastery) {
    EventBus.emit('mastery-level-up', {
      itemId: mastery.itemId,
      newLevel: mastery.level
    });
  }

  getMasteryLevel(itemId) {
    const mastery = this.getMasteryData(itemId);
    return mastery.level;
  }

  isMastered(itemId) {
    return this.getMasteryLevel(itemId) >= 4;
  }

  getItemsNeedingReview() {
    const allItems = this.getAllTrackedItems();
    const now = new Date();

    return allItems.filter(item => {
      const mastery = this.getMasteryData(item.id);
      if (!mastery.lastSeen) return true;

      const lastSeen = new Date(mastery.lastSeen);
      const daysSinceReview = (now - lastSeen) / (1000 * 60 * 60 * 24);

      // Spaced repetition intervals
      const intervals = [1, 3, 7, 14, 30]; // days per level
      const reviewInterval = intervals[mastery.level] || 30;

      return daysSinceReview >= reviewInterval;
    });
  }
}
```

---

## 11. Visual Design & Themes

### Design Philosophy

**"Clean, playful, Japanese-inspired"**

- Rounded corners on everything (8px-16px radius)
- Large, readable Japanese fonts
- Generous whitespace
- Smooth animations (200-300ms transitions)
- Particle effects for feedback
- Color palette changes per theme

### Theme Specifications

**Theme 1: Sakura Day (Default)**
```css
:root {
  /* Colors */
  --primary: #FFB7C5;      /* Cherry blossom pink */
  --secondary: #87CEEB;    /* Sky blue */
  --accent: #FF69B4;       /* Hot pink */
  --background: #FFF5F7;   /* Light pink white */
  --surface: #FFFFFF;      /* Pure white */
  --text: #4A4A4A;         /* Dark gray */
  --text-light: #8A8A8A;   /* Light gray */
  --success: #4CAF50;      /* Green */
  --error: #F44336;        /* Red */
  --warning: #FF9800;      /* Orange */

  /* Typography */
  --font-family: 'Noto Sans JP', sans-serif;
  --font-size-base: 16px;
  --font-size-large: 24px;
  --font-size-japanese: 48px;

  /* Spacing */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;

  /* Border Radius */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-full: 9999px;

  /* Effects */
  --shadow-sm: 0 2px 4px rgba(0,0,0,0.1);
  --shadow-md: 0 4px 8px rgba(0,0,0,0.15);
  --shadow-lg: 0 8px 16px rgba(0,0,0,0.2);
  --shadow-glow: 0 0 20px rgba(255, 183, 197, 0.5);
}
```

**Theme 2: Tokyo Night**
```css
:root {
  --primary: #9D4EDD;      /* Electric purple */
  --secondary: #00B4D8;    /* Cyan */
  --accent: #FF006E;       /* Neon red */
  --background: #0A0E27;   /* Deep space blue */
  --surface: #1A1F3A;      /* Lighter blue */
  --text: #E0E0FF;         /* Light blue-white */
  --text-light: #A0A0C0;   /* Dimmed blue */
  --success: #00FF9D;      /* Neon green */
  --error: #FF0055;        /* Neon red */
  --warning: #FFD600;      /* Neon yellow */

  /* Neon glow effects */
  --shadow-sm: 0 0 10px rgba(157, 78, 221, 0.3);
  --shadow-md: 0 0 20px rgba(157, 78, 221, 0.5);
  --shadow-lg: 0 0 30px rgba(157, 78, 221, 0.7);
  --shadow-glow: 0 0 40px rgba(157, 78, 221, 0.8);
}
```

**Theme 3: Zen Garden**
```css
:root {
  --primary: #5C4033;      /* Wood brown */
  --secondary: #8FBC8F;    /* Moss green */
  --accent: #D2691E;       /* Bronze */
  --background: #F5F5DC;   /* Beige */
  --surface: #FFFAF0;      /* Floral white */
  --text: #3E2723;         /* Dark brown */
  --text-light: #6D4C41;   /* Light brown */
  --success: #2E7D32;      /* Forest green */
  --error: #C62828;        /* Brick red */
  --warning: #F57C00;      /* Amber */

  /* Subtle effects */
  --shadow-sm: 0 2px 4px rgba(92, 64, 51, 0.1);
  --shadow-md: 0 4px 8px rgba(92, 64, 51, 0.15);
  --shadow-lg: 0 8px 16px rgba(92, 64, 51, 0.2);
  --shadow-glow: none;
}
```

**Theme 4: Onsen**
```css
:root {
  --primary: #4682B4;      /* Steam blue */
  --secondary: #DEB887;    /* Wood tone */
  --accent: #CD853F;       /* Peru */
  --background: #E6F3FF;   /* Light blue steam */
  --surface: #FAFAFA;      /* Nearly white */
  --text: #2C3E50;         /* Dark blue-gray */
  --text-light: #7F8C8D;   /* Gray */
  --success: #27AE60;      /* Emerald */
  --error: #E74C3C;        /* Alizarin */
  --warning: #F39C12;      /* Orange */

  /* Soft, misty effects */
  --shadow-sm: 0 2px 8px rgba(70, 130, 180, 0.15);
  --shadow-md: 0 4px 16px rgba(70, 130, 180, 0.2);
  --shadow-lg: 0 8px 24px rgba(70, 130, 180, 0.25);
  --shadow-glow: 0 0 30px rgba(70, 130, 180, 0.3);
}
```

### Animation Standards

```javascript
// utils/animation.js
export const animations = {
  // Duration standards
  fast: 150,
  normal: 300,
  slow: 500,

  // Easing functions
  easing: {
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)'
  },

  // Common animations
  fadeIn: {
    opacity: [0, 1],
    duration: 300
  },

  slideUp: {
    transform: ['translateY(20px)', 'translateY(0)'],
    opacity: [0, 1],
    duration: 300
  },

  scaleIn: {
    transform: ['scale(0.8)', 'scale(1)'],
    opacity: [0, 1],
    duration: 300
  },

  bounce: {
    transform: ['scale(1)', 'scale(1.1)', 'scale(1)'],
    duration: 300
  },

  shake: {
    transform: [
      'translateX(0)',
      'translateX(-10px)',
      'translateX(10px)',
      'translateX(-10px)',
      'translateX(10px)',
      'translateX(0)'
    ],
    duration: 500
  },

  pulse: {
    transform: ['scale(1)', 'scale(1.05)', 'scale(1)'],
    duration: 1000
  }
};
```

### Particle System

```javascript
// core/ParticleSystem.js
export class ParticleSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
  }

  emit(x, y, config) {
    const count = config.count || 10;
    const colors = config.colors || ['#FFB7C5', '#87CEEB'];

    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: x,
        y: y,
        vx: (Math.random() - 0.5) * config.speed,
        vy: (Math.random() - 0.5) * config.speed - 2,
        life: 1,
        decay: config.decay || 0.02,
        size: Math.random() * config.size + 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.2
      });
    }
  }

  update() {
    this.particles = this.particles.filter(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.1; // gravity
      p.life -= p.decay;
      p.rotation += p.rotationSpeed;

      return p.life > 0;
    });
  }

  render() {
    this.particles.forEach(p => {
      this.ctx.save();
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate(p.rotation);
      this.ctx.globalAlpha = p.life;
      this.ctx.fillStyle = p.color;
      this.ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
      this.ctx.restore();
    });
  }

  // Preset particle effects
  correct(x, y) {
    this.emit(x, y, {
      count: 20,
      speed: 8,
      decay: 0.03,
      size: 8,
      colors: ['#4CAF50', '#8BC34A', '#CDDC39']
    });
  }

  wrong(x, y) {
    this.emit(x, y, {
      count: 15,
      speed: 6,
      decay: 0.04,
      size: 6,
      colors: ['#F44336', '#FF5722', '#FF9800']
    });
  }

  combo(x, y) {
    this.emit(x, y, {
      count: 30,
      speed: 10,
      decay: 0.02,
      size: 10,
      colors: ['#FFD700', '#FFA500', '#FF69B4', '#00BFFF']
    });
  }

  levelUp(x, y) {
    this.emit(x, y, {
      count: 50,
      speed: 12,
      decay: 0.015,
      size: 12,
      colors: ['#FFD700', '#FFA500', '#FF69B4', '#00BFFF', '#4CAF50']
    });
  }
}
```

---

## 12. Audio & Sound Design

### Sound Philosophy

- **Short & Sweet:** All sounds under 1 second
- **Non-intrusive:** Can play for hours without annoyance
- **Instant Feedback:** Sounds fire within 50ms of action
- **Japanese-inspired:** Pentatonic scales, traditional instruments (digitally)

### Sound Effect Categories

```javascript
// assets/sounds/config.js
export const soundConfig = {
  // UI sounds
  ui: {
    click: {duration: 100, frequency: 800, type: 'sine'},
    hover: {duration: 50, frequency: 600, type: 'sine'},
    unlock: {duration: 500, frequencies: [523, 659, 784], type: 'triangle'},
    achievement: {duration: 1000, frequencies: [523, 659, 784, 1047], type: 'triangle'}
  },

  // Game sounds
  game: {
    correct: {
      duration: 200,
      frequencies: [523, 659],
      type: 'sine',
      volume: 0.3
    },
    wrong: {
      duration: 300,
      frequencies: [200, 150],
      type: 'sawtooth',
      volume: 0.2
    },
    combo: {
      duration: 150,
      frequencies: [659, 784, 1047],
      type: 'triangle',
      volume: 0.4
    },
    gameOver: {
      duration: 1000,
      frequencies: [400, 300, 200, 100],
      type: 'sine',
      volume: 0.3
    }
  },

  // Power-up sounds
  powerups: {
    shield: {duration: 500, frequencies: [400, 600, 800], type: 'sine'},
    freeze: {duration: 500, frequencies: [800, 600, 400], type: 'sine'},
    bomb: {duration: 300, frequencies: [100, 200, 100], type: 'square'},
    hint: {duration: 300, frequencies: [600, 700, 800], type: 'triangle'}
  }
};
```

### Audio Generator (Web Audio API)

```javascript
// utils/audio.js
export class AudioGenerator {
  constructor() {
    this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    this.masterGain = this.audioContext.createGain();
    this.masterGain.connect(this.audioContext.destination);
    this.masterGain.gain.value = 0.3;
  }

  playTone(frequency, duration, type = 'sine', startTime = 0) {
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.type = type;
    oscillator.frequency.value = frequency;

    gainNode.gain.setValueAtTime(0.5, this.audioContext.currentTime + startTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      this.audioContext.currentTime + startTime + (duration / 1000)
    );

    oscillator.connect(gainNode);
    gainNode.connect(this.masterGain);

    oscillator.start(this.audioContext.currentTime + startTime);
    oscillator.stop(this.audioContext.currentTime + startTime + (duration / 1000));
  }

  playSequence(frequencies, duration, type = 'sine') {
    frequencies.forEach((freq, index) => {
      this.playTone(freq, duration, type, index * (duration / frequencies.length * 1000));
    });
  }

  // Preset sounds
  playCorrect() {
    this.playSequence([523, 659], 200, 'sine');
  }

  playWrong() {
    this.playSequence([200, 150], 300, 'sawtooth');
  }

  playCombo() {
    this.playSequence([659, 784, 1047], 150, 'triangle');
  }

  playUnlock() {
    this.playSequence([523, 659, 784], 500, 'triangle');
  }
}
```

### Background Music

```javascript
// assets/music/config.js
export const musicConfig = {
  calm: {
    name: 'Zen Garden',
    bpm: 60,
    key: 'C major pentatonic',
    duration: 120, // seconds, loops
    mood: 'relaxed',
    volume: 0.2
  },
  energetic: {
    name: 'Tokyo Drift',
    bpm: 120,
    key: 'A minor pentatonic',
    duration: 90,
    mood: 'energetic',
    volume: 0.25
  },
  boss: {
    name: 'Final Challenge',
    bpm: 140,
    key: 'E minor',
    duration: 60,
    mood: 'intense',
    volume: 0.3
  }
};
```

### Japanese Speech Synthesis

```javascript
// utils/speech.js
export class JapaneseSpeech {
  constructor() {
    this.synth = window.speechSynthesis;
    this.voices = [];

    // Load voices
    if (speechSynthesis.onvoiceschanged !== undefined) {
      speechSynthesis.onvoiceschanged = () => this.loadVoices();
    }
    this.loadVoices();
  }

  loadVoices() {
    this.voices = this.synth.getVoices().filter(voice =>
      voice.lang.includes('ja') || voice.lang.includes('JP')
    );
  }

  speak(text, rate = 1.0, pitch = 1.0) {
    const utterance = new SpeechSynthesisUtterance(text);

    // Use Japanese voice if available
    if (this.voices.length > 0) {
      utterance.voice = this.voices[0];
    }

    utterance.lang = 'ja-JP';
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = 1.0;

    this.synth.speak(utterance);
  }

  speakCharacter(character) {
    this.speak(character.reading || character.romaji);
  }

  speakWord(word) {
    this.speak(word.kana || word.romaji);
  }
}
```

---

## 13. Monetization & Business Model

### Freemium Strategy

**Free Tier (Always Free):**
- All 6 mini-games
- First 50 hiragana + 50 katakana
- First 100 vocabulary words
- First 50 kanji with basic hints
- 2 visual themes (Sakura Day, Tokyo Night)
- Daily challenges
- Basic progress tracking

**Premium Tier ($4.99 one-time or $0.99/month):**
- All content (1000+ kanji, 5000+ vocab)
- All visual themes
- Offline mode
- No ads
- Advanced analytics
- Custom mnemonics editor
- Export progress data
- Priority support

### Ad Strategy (Free Tier Only)

**Ad Placements:**
- After every 3rd game (interstitial)
- Optional: Watch ad for extra life
- Optional: Watch ad for 2x coin bonus
- Optional: Watch ad for streak freeze

**Ad Types:**
- rewarded video (user choice)
- interstitial between games
- NO banner ads (too intrusive)

### In-App Purchases

**Coin Packs:**
```
100 coins  - $0.99
500 coins  - $3.99  (20% bonus)
1200 coins - $7.99  (50% bonus)
2600 coins - $15.99 (100% bonus)
```

**Theme Packs:**
```
Seasonal Pack (4 themes) - $1.99
Premium Pack (10 themes) - $4.99
```

**Hint Packs:**
```
Small Hint Pack  (10 hints) - $0.99
Medium Hint Pack (50 hints) - $2.99
Large Hint Pack  (200 hints) - $4.99
```

### Revenue Model Projections

**Year 1:**
- 100,000 downloads
- 5% conversion to premium (5,000 users × $4.99) = $24,950
- Ad revenue from 95,000 free users @ $0.50/month = $570,000
- In-app purchases: $50,000
- **Total Year 1: ~$645,000**

**Year 2:**
- 300,000 total downloads
- 8% conversion to premium (24,000 users × $4.99) = $119,760
- Ad revenue: $1,500,000
- In-app purchases: $150,000
- **Total Year 2: ~$1,770,000**

---

## 14. Analytics & Success Metrics

### Key Performance Indicators

**User Acquisition:**
```
Daily Active Users (DAU)
Monthly Active Users (MAU)
DAU/MAU ratio (stickiness)
Install conversion rate
Cost per install (CPI)
```

**User Engagement:**
```
Session duration
Games per session
Days played per week (target: 5+)
Feature usage (hints, powerups, themes)
Peak usage times
```

**Learning Effectiveness:**
```
Items mastered per week
Retention rate over time
Accuracy improvement
Hint usage trends
Review completion rates
```

**Monetization:**
```
Conversion rate (free → premium)
ARPU (average revenue per user)
LTV (lifetime value)
Ad revenue per user
Purchase conversion rate
```

### Funnel Analysis

```
Download → First Game → Day 1 Return → Day 7 Return → Day 30 Return
100%      80%          60%           30%            15%

Targets:
- First game: >70%
- Day 1: >50%
- Day 7: >25%
- Day 30: >10%
```

### A/B Testing Plan

**Week 1-2: Tutorial Flow**
- A: Interactive tutorial
- B: Skip option + popup hints

**Week 3-4: Hint Pricing**
- A: Current prices
- B: 50% off hints

**Week 5-6: Onboarding**
- A: Immediate game access
- B: Forced personality quiz for custom path

**Week 7-8: Notification Strategy**
- A: Daily reminder at fixed time
- B: Reminder when streak at risk

---

## 15. Development Roadmap

### Phase 1: Foundation (Weeks 1-2)

**Goal:** Playable Falling Kana demo

**Deliverables:**
- [x] Project structure set up
- [ ] HTML/Canvas skeleton
- [ ] Base game class
- [ ] Falling Kana core mechanics
- [ ] Hiragana data (a-no, ka-no lines)
- [ ] Basic scoring + lives
- [ ] Particle effects for correct/wrong
- [ ] Simple UI overlay
- [ ] LocalStorage for progress

**Success Criteria:**
- Playable 2-minute game session
- Correct/wrong detection working
- Basic score tracking

---

### Phase 2: Core Features (Weeks 3-4)

**Goal:** Complete Falling Kana + Card Match

**Deliverables:**
- [ ] Complete hiragana/katakana datasets
- [ ] Falling Kana: All difficulty modes
- [ ] Power-up system
- [ ] Hint system (Tier 1-3)
- [ ] Card Match game
- [ ] Progression system (XP, levels)
- [ ] Coin economy
- [ ] Unlock system
- [ ] Sound effects

**Success Criteria:**
- Two fully playable games
- Progression loop working
- Save/load system stable

---

### Phase 3: Content Expansion (Weeks 5-6)

**Goal:** Vocab Runner + Sentence Builder

**Deliverables:**
- [ ] Vocabulary dataset (200 words)
- [ ] Vocab Runner game
- [ ] Sentence Builder game
- [ ] Daily challenge system
- [ ] Achievement system
- [ ] Theme system (2 themes)
- [ ] Mastery system with spaced repetition
- [ ] Hint Tiers 4-6

**Success Criteria:**
- Four playable games
- Daily retention features working
- Theme switching functional

---

### Phase 4: Kanji Features (Weeks 7-8)

**Goal:** Kanji Memory Lab + Mnemonic Match

**Deliverables:**
- [ ] Kanji dataset (100 characters with full mnemonics)
- [ ] Kanji Memory Lab game
- [ ] Mnemonic Match game
- [ ] Stroke order animations
- [ ] Radical breakdown system
- [ ] Similar kanji warnings
- [ ] Japanese speech synthesis integration
- [ ] Advanced hint system

**Success Criteria:**
- All 6 games playable
- Kanji learning functional
- Full hint system working

---

### Phase 5: Polish & Launch (Weeks 9-10)

**Goal:** Production-ready build

**Deliverables:**
- [ ] Performance optimization
- [ ] Mobile responsiveness
- [ ] Touch controls
- [ ] Accessibility features
- [ ] Bug fixes
- [ ] User testing feedback integration
- [ ] Analytics integration
- [ ] Error tracking
- [ ] Documentation
- [ ] App store listings

**Success Criteria:**
- <3% crash rate
- 60fps on mid-range devices
- Accessibility score >90

---

### Phase 6: Post-Launch (Ongoing)

**Week 11-12:**
- [ ] Monitor analytics
- [ ] Fix critical bugs
- [ ] User feedback collection
- [ ] Balance adjustments

**Week 13-16:**
- [ ] Content expansion (500 kanji, 1000 vocab)
- [ ] New features based on feedback
- [ ] A/B testing optimizations
- [ ] Seasonal events

---

## 16. Stretch Features & Future Plans

### Near-Term (3-6 months)

**Social Features:**
- Friend leaderboards
- Weekly challenges
- Share progress on social media
- Multiplayer races (real-time)

**Content Expansion:**
- JLPT N4 content
- 1000 kanji with mnemonics
- 5000 vocabulary words
- Grammar pattern lessons

**Platform:**
- iOS app
- Android app
- Desktop app (Electron)

---

### Medium-Term (6-12 months)

**Advanced Learning:**
- Voice input (pronunciation practice)
- Writing practice (touchpad/DS4)
- Reading comprehension passages
- Listening exercises with native audio

**Community Features:**
- User-created mnemonics marketplace
- Kanji discussion forums
- Study groups
- Live events

**AI Integration:**
- Personalized learning paths
- Adaptive difficulty
- Weakness targeting
- Custom mnemonic generation

---

### Long-Term (12+ months)

**Platform Ecosystem:**
- Teacher dashboard
- Classroom management
- LMS integration
- White-label version for schools

**Advanced Features:**
- VR/AR mode (immersive Japanese environments)
- Chatbot practice partner
- Story mode (RPG with Japanese dialogue)
- Integration with Japanese media (anime, manga)

**Localization:**
- UI translations (Spanish, Chinese, Korean)
- Locale-specific content
- Regional leaderboards

---

## Appendix A: Content Roadmap

### Hiragana (46 characters)
```
Complete set available in Phase 1
```

### Katakana (46 characters)
```
Complete set available in Phase 1
```

### Vocabulary (5000 words target)
```
Phase 1: 0 words
Phase 2: 0 words
Phase 3: 200 words
Phase 4: 500 words
Phase 5: 1000 words
Year 1: 2500 words
Year 2: 5000 words
```

### Kanji (3000 target)
```
Phase 1-3: 0 kanji
Phase 4: 100 kanji (N5 level)
Phase 5: 300 kanji (N5 + N4)
Year 1: 800 kanji (N5 + N4 + partial N3)
Year 2: 1500 kanji (N5 + N4 + N3)
Year 3: 3000 kanji (all jouyou kanji)
```

---

## Appendix B: Technical Standards

### Browser Support
```
Minimum:
- Chrome 90+
- Safari 14+
- Firefox 88+
- Edge 90+

Target:
- Mobile iOS 14+
- Mobile Android 10+
```

### Performance Targets
```
First Contentful Paint: <1.5s
Time to Interactive: <3s
Lighthouse Score: >90
Frame rate: 60fps stable
Memory: <100MB per session
Storage: <50MB total
```

### Accessibility
```
WCAG 2.1 AA compliant
Keyboard navigation
Screen reader support
Color contrast ratios >4.5:1
Text resizing support
Reduced motion mode
```

---

## Appendix C: Risk Mitigation

### Technical Risks

**Risk:** Web Speech API Japanese voice quality
**Mitigation:** Provide fallback to recorded audio for premium users

**Risk:** Canvas performance on low-end devices
**Mitigation:** Quality settings, fallback to DOM rendering

**Risk:** LocalStorage limits (5MB)
**Mitigation:** IndexedDB for large datasets, cloud sync

### Business Risks

**Risk:** Duolingo launches Japanese games
**Mitigation:** Focus on kanji mnemonics (Duolingo's weak spot)

**Risk:** Low monetization conversion
**Mitigation:** Value-packed premium, generous free tier

**Risk:** User churn after initial curiosity
**Mitigation:** Streak system, daily challenges, social features

### Content Risks

**Risk:** Mnemonic quality inconsistency
**Mitigation:** Editorial guidelines, community voting system

**Risk:** Japanese errors in content
**Mitigation:** Native speaker review, user reporting system

---

## Conclusion

Kana Master represents a unique opportunity to combine:

1. **Effective learning** (spaced repetition, mnemonics, active recall)
2. **Engaging gameplay** (variety of mechanics, progression, feedback)
3. **Beautiful design** (Japanese aesthetics, smooth animations)
4. **Sustainable business** (freemium, ads, IAP)

The market gap is clear: existing apps are either too boring (flashcards) or too shallow (casual games). Kana Master bridges the gap with arcade-style gameplay that makes learning genuinely fun.

**Next Steps:**
1. Approve PRD
2. Assign development team
3. Begin Phase 1 (Foundation)
4. Target: Playable demo in 2 weeks

---

**Document Status:** ✅ Complete
**Last Updated:** 2026-05-10
**Version:** 2.0
**Author:** Kana Master Product Team

---

Made with ❤️ for Japanese learners everywhere

**Start your Japanese journey today!**

---

## Quick Start

### Prerequisites
- Modern web browser (Chrome 90+, Safari 14+, Firefox 88+, Edge 90+)
- Node.js 16+ (for development)
- No build step required for playing!

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/kana-master.git
cd kana-master

# Install development dependencies (optional)
npm install

# Start a local server
python -m http.server 8000
# OR
npx serve
```

### Play

Open your browser to `http://localhost:8000`

No account required! Progress is saved to your browser's local storage.

---

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](docs/CONTRIBUTING.md) for guidelines.

### Ways to Contribute

1. **Content** - Add mnemonics, vocabulary, kanji data
2. **Code** - Fix bugs, add features, optimize performance
3. **Design** - Create new themes, improve UI/UX
4. **Translation** - Help translate the interface
5. **Testing** - Report bugs, test new features

---

## License

MIT License - see [LICENSE](LICENSE) for details

---

## Acknowledgments

- **Japanese font**: Noto Sans JP by Google Fonts
- **Sound design**: Generated using Web Audio API
- **Inspiration**: WaniKani, Duolingo, Tae Kim's Guide

---

## Support

- 📧 Email: support@kanamaster.com
- 💬 Discord: [Join our community](https://discord.gg/kanamaster)
- 🐦 Twitter: [@KanaMasterGame](https://twitter.com/KanaMasterGame)
- 📖 Docs: [Full documentation](https://docs.kanamaster.com)
