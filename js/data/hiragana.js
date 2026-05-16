/**
 * Complete Hiragana Data Set (46 characters)
 * With mnemonics for easy learning
 */

export const hiraganaData = [
  // A-line (vowels)
  { character: 'あ', romaji: 'a', line: 'a', order: 1, mnemonic: 'Ah! (looks like a mouth open in surprise)', strokeCount: 3 },
  { character: 'い', romaji: 'i', line: 'a', order: 2, mnemonic: 'Ee! (looks like the letter E with two lines)', strokeCount: 2 },
  { character: 'う', romaji: 'u', line: 'a', order: 3, mnemonic: 'Ooh! (looks like the letter U)', strokeCount: 2 },
  { character: 'え', romaji: 'e', line: 'a', order: 4, mnemonic: 'Eh? (looks like a capital E with a stroke through)', strokeCount: 2 },
  { character: 'お', romaji: 'o', line: 'a', order: 5, mnemonic: 'Oh! (looks like a capital O)', strokeCount: 3 },

  // K-line
  { character: 'か', romaji: 'ka', line: 'ka', order: 6, mnemonic: 'Ka! (like the letter Ka with a tail)', strokeCount: 3 },
  { character: 'き', romaji: 'ki', line: 'ka', order: 7, mnemonic: 'Key! (looks like a key)', strokeCount: 4 },
  { character: 'く', romaji: 'ku', line: 'ka', order: 8, mnemonic: 'Coo! (looks like a birds beak)', strokeCount: 1 },
  { character: 'け', romaji: 'ke', line: 'ka', order: 9, mnemonic: 'Keh! (looks like the letter Ke with a hat)', strokeCount: 3 },
  { character: 'こ', romaji: 'ko', line: 'ka', order: 10, mnemonic: 'Ko! (two lines for the two "o" sounds)', strokeCount: 2 },

  // S-line
  { character: 'さ', romaji: 'sa', line: 'sa', order: 11, mnemonic: 'Sa! (looks like a sit-in chair)', strokeCount: 3 },
  { character: 'し', romaji: 'shi', line: 'sa', order: 12, mnemonic: 'She! (looks like a sheaf of wheat)', strokeCount: 2 },
  { character: 'す', romaji: 'su', line: 'sa', order: 13, mnemonic: 'Sue! (looks like the word Sue swimming)', strokeCount: 2 },
  { character: 'せ', romaji: 'se', line: 'sa', order: 14, mnemonic: 'Seh! (looks like the word Say with a hat)', strokeCount: 3 },
  { character: 'そ', romaji: 'so', line: 'sa', order: 15, mnemonic: 'So! (looks like the word So with a loop)', strokeCount: 2 },

  // T-line
  { character: 'た', romaji: 'ta', line: 'ta', order: 16, mnemonic: 'Ta! (looks like Ta-da! with a hat)', strokeCount: 4 },
  { character: 'ち', romaji: 'chi', line: 'ta', order: 17, mnemonic: 'Chee! (looks like cheese)', strokeCount: 2 },
  { character: 'つ', romaji: 'tsu', line: 'ta', order: 18, mnemonic: 'Tsu! (looks like a tsunami wave)', strokeCount: 1 },
  { character: 'て', romaji: 'te', line: 'ta', order: 19, mnemonic: 'Teh! (looks like Ta without the hat)', strokeCount: 3 },
  { character: 'と', romaji: 'to', line: 'ta', order: 20, mnemonic: 'Toe! (looks like a toe pointing right)', strokeCount: 2 },

  // N-line
  { character: 'な', romaji: 'na', line: 'na', order: 21, mnemonic: 'Na! (looks like the word Knotted with a loop)', strokeCount: 5 },
  { character: 'に', romaji: 'ni', line: 'na', order: 22, mnemonic: 'Knee! (looks like a knee bent)', strokeCount: 3 },
  { character: 'ぬ', romaji: 'nu', line: 'na', order: 23, mnemonic: 'New! (looks like the word Nu with a tail)', strokeCount: 2 },
  { character: 'ね', romaji: 'ne', line: 'na', order: 24, mnemonic: 'Neh! (looks like a cat sitting)', strokeCount: 2 },
  { character: 'の', romaji: 'no', line: 'na', order: 25, mnemonic: 'No! (looks like the letter No with a loop)', strokeCount: 1 },

  // H-line
  { character: 'は', romaji: 'ha', line: 'ha', order: 26, mnemonic: 'Ha! (looks like Ha-ha with two lines)', strokeCount: 3 },
  { character: 'ひ', romaji: 'hi', line: 'ha', order: 27, mnemonic: 'He! (looks like a person pointing)', strokeCount: 2 },
  { character: 'ふ', romaji: 'fu', line: 'ha', order: 28, mnemonic: 'Fu! (looks like Mt Fuji)', strokeCount: 2 },
  { character: 'へ', romaji: 'he', line: 'ha', order: 29, mnemonic: 'Heh! (looks like the word He with a mountain)', strokeCount: 2 },
  { character: 'ほ', romaji: 'ho', line: 'ha', order: 30, mnemonic: 'Ho! (looks like two people holding hands)', strokeCount: 4 },

  // M-line
  { character: 'ま', romaji: 'ma', line: 'ma', order: 31, mnemonic: 'Ma! (looks like Ma with a cross)', strokeCount: 3 },
  { character: 'み', romaji: 'mi', line: 'ma', order: 32, mnemonic: 'Me! (looks like a mirror)', strokeCount: 2 },
  { character: 'む', romaji: 'mu', line: 'ma', order: 33, mnemonic: 'Moo! (looks like a cow face)', strokeCount: 3 },
  { character: 'め', romaji: 'me', line: 'ma', order: 34, mnemonic: 'Meh! (looks like an eye looking down)', strokeCount: 2 },
  { character: 'も', romaji: 'mo', line: 'ma', order: 35, mnemonic: 'More! (looks like the word Mo with three lines)', strokeCount: 3 },

  // Y-line
  { character: 'や', romaji: 'ya', line: 'ya', order: 36, mnemonic: 'Ya! (looks like the letter Ya)', strokeCount: 2 },
  { character: 'ゆ', romaji: 'yu', line: 'ya', order: 37, mnemonic: 'You! (looks like a finger pointing)', strokeCount: 2 },
  { character: 'よ', romaji: 'yo', line: 'ya', order: 38, mnemonic: 'Yo! (looks like Yo with a long tail)', strokeCount: 2 },

  // R-line
  { character: 'ら', romaji: 'ra', line: 'ra', order: 39, mnemonic: 'Ra! (looks like Ra with a kick)', strokeCount: 3 },
  { character: 'り', romaji: 'ri', line: 'ra', order: 40, mnemonic: 'Re! (looks like a Reaping hook)', strokeCount: 2 },
  { character: 'る', romaji: 'ru', line: 'ra', order: 41, mnemonic: 'Ru! (looks like the word Loop with a jump)', strokeCount: 2 },
  { character: 'れ', romaji: 're', line: 'ra', order: 42, mnemonic: 'Reh! (looks like a person waving)', strokeCount: 2 },
  { character: 'ろ', romaji: 'ro', line: 'ra', order: 43, mnemonic: 'Ro! (looks like a yo-yo)', strokeCount: 2 },

  // W-line
  { character: 'わ', romaji: 'wa', line: 'wa', order: 44, mnemonic: 'Wa! (looks like Wa with a hat)', strokeCount: 2 },
  { character: 'を', romaji: 'wo', line: 'wa', order: 45, mnemonic: 'Woah! (looks like a whoosh)', strokeCount: 3 },
  { character: 'ん', romaji: 'n', line: 'wa', order: 46, mnemonic: 'Nn! (looks like the letter N with a face)', strokeCount: 2 }
];

// Helper functions
export function getHiraganaByLine(line) {
  return hiraganaData.filter(k => k.line === line);
}

export function getRandomHiragana(count = 1) {
  const shuffled = [...hiraganaData].sort(() => Math.random() - 0.5);
  return count === 1 ? shuffled[0] : shuffled.slice(0, count);
}

export function findHiraganaByRomaji(romaji) {
  return hiraganaData.find(k => k.romaji === romaji);
}

export default hiraganaData;
