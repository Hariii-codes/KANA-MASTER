/**
 * Complete Katakana Data Set (46 characters)
 * With mnemonics and hiragana equivalents
 */

export const katakanaData = [
  // A-line (vowels)
  { character: 'ア', romaji: 'a', hiragana: 'あ', line: 'a', order: 1, mnemonic: 'Ah! (looks like a cross with a hat)', strokeCount: 3 },
  { character: 'イ', romaji: 'i', hiragana: 'い', line: 'a', order: 2, mnemonic: 'Ee! (looks like the letter I)', strokeCount: 2 },
  { character: 'ウ', romaji: 'u', hiragana: 'う', line: 'a', order: 3, mnemonic: 'Ooh! (looks like the letter U with a line)', strokeCount: 3 },
  { character: 'エ', romaji: 'e', hiragana: 'え', line: 'a', order: 4, mnemonic: 'Eh? (looks like a pointing arrow)', strokeCount: 3 },
  { character: 'オ', romaji: 'o', hiragana: 'お', line: 'a', order: 5, mnemonic: 'Oh! (looks like a sword guard)', strokeCount: 4 },

  // K-line
  { character: 'カ', romaji: 'ka', hiragana: 'か', line: 'ka', order: 6, mnemonic: 'Ka! (looks like the letter Ka)', strokeCount: 3 },
  { character: 'キ', romaji: 'ki', hiragana: 'き', line: 'ka', order: 7, mnemonic: 'Key! (looks like a key with ridges)', strokeCount: 3 },
  { character: 'ク', romaji: 'ku', hiragana: 'く', line: 'ka', order: 8, mnemonic: 'Coo! (looks like a beak)', strokeCount: 2 },
  { character: 'ケ', romaji: 'ke', hiragana: 'け', line: 'ka', order: 9, mnemonic: 'Keh! (looks like the letter Ke sideways)', strokeCount: 3 },
  { character: 'コ', romaji: 'ko', hiragana: 'こ', line: 'ka', order: 10, mnemonic: 'Ko! (looks like two segments)', strokeCount: 2 },

  // S-line
  { character: 'サ', romaji: 'sa', hiragana: 'さ', line: 'sa', order: 11, mnemonic: 'Sa! (looks like aSit)', strokeCount: 3 },
  { character: 'シ', romaji: 'shi', hiragana: 'し', line: 'sa', order: 12, mnemonic: 'She! (looks like sheaf of wheat)', strokeCount: 3 },
  { character: 'ス', romaji: 'su', hiragana: 'す', line: 'sa', order: 13, mnemonic: 'Sue! (looks like S swimming)', strokeCount: 2 },
  { character: 'セ', romaji: 'se', hiragana: 'せ', line: 'sa', order: 14, mnemonic: 'Seh! (looks like the word Say)', strokeCount: 3 },
  { character: 'ソ', romaji: 'so', hiragana: 'そ', line: 'sa', order: 15, mnemonic: 'So! (looks like the word So double)', strokeCount: 4 },

  // T-line
  { character: 'タ', romaji: 'ta', hiragana: 'た', line: 'ta', order: 16, mnemonic: 'Ta! (looks like Ta-da!)', strokeCount: 4 },
  { character: 'チ', romaji: 'chi', hiragana: 'ち', line: 'ta', order: 17, mnemonic: 'Chee! (looks like cheese)', strokeCount: 2 },
  { character: 'ツ', romaji: 'tsu', hiragana: 'つ', line: 'ta', order: 18, mnemonic: 'Tsu! (looks like two tsunami waves)', strokeCount: 3 },
  { character: 'テ', romaji: 'te', hiragana: 'て', line: 'ta', order: 19, mnemonic: 'Teh! (looks like the letter Te)', strokeCount: 4 },
  { character: 'ト', romaji: 'to', hiragana: 'と', line: 'ta', order: 20, mnemonic: 'Toe! (looks like a toe with a nail)', strokeCount: 3 },

  // N-line
  { character: 'ナ', romaji: 'na', hiragana: 'な', line: 'na', order: 21, mnemonic: 'Na! (looks like the letter Na)', strokeCount: 3 },
  { character: 'ニ', romaji: 'ni', hiragana: 'に', line: 'na', order: 22, mnemonic: 'Knee! (looks like two vertical lines)', strokeCount: 3 },
  { character: 'ヌ', romaji: 'nu', hiragana: 'ぬ', line: 'na', order: 23, mnemonic: 'New! (looks like the word Nu)', strokeCount: 2 },
  { character: 'ネ', romaji: 'ne', hiragana: 'ね', line: 'na', order: 24, mnemonic: 'Neh! (looks like the letter Ne)', strokeCount: 4 },
  { character: 'ノ', romaji: 'no', hiragana: 'の', line: 'na', order: 25, mnemonic: 'No! (looks like a musical note)', strokeCount: 2 },

  // H-line
  { character: 'ハ', romaji: 'ha', hiragana: 'は', line: 'ha', order: 26, mnemonic: 'Ha! (looks like Ha with two lines)', strokeCount: 2 },
  { character: 'ヒ', romaji: 'hi', hiragana: 'ひ', line: 'ha', order: 27, mnemonic: 'He! (looks like He pointing)', strokeCount: 3 },
  { character: 'フ', romaji: 'fu', hiragana: 'ふ', line: 'ha', order: 28, mnemonic: 'Fu! (looks like Mt Fuji)', strokeCount: 3 },
  { character: 'ヘ', romaji: 'he', hiragana: 'へ', line: 'ha', order: 29, mnemonic: 'Heh! (looks like the letter He)', strokeCount: 2 },
  { character: 'ホ', romaji: 'ho', hiragana: 'ほ', line: 'ha', order: 30, mnemonic: 'Ho! (looks like four sides)', strokeCount: 5 },

  // M-line
  { character: 'マ', romaji: 'ma', hiragana: 'ま', line: 'ma', order: 31, mnemonic: 'Ma! (looks like the letter Ma)', strokeCount: 3 },
  { character: 'ミ', romaji: 'mi', hiragana: 'み', line: 'ma', order: 32, mnemonic: 'Me! (looks like three fingers)', strokeCount: 2 },
  { character: 'ム', romaji: 'mu', hiragana: 'む', line: 'ma', order: 33, mnemonic: 'Moo! (looks like a cows face)', strokeCount: 3 },
  { character: 'メ', romaji: 'me', hiragana: 'め', line: 'ma', order: 34, mnemonic: 'Meh! (looks like the letter Me)', strokeCount: 3 },
  { character: 'モ', romaji: 'mo', hiragana: 'も', line: 'ma', order: 35, mnemonic: 'More! (looks like three lines)', strokeCount: 3 },

  // Y-line
  { character: 'ヤ', romaji: 'ya', hiragana: 'や', line: 'ya', order: 36, mnemonic: 'Ya! (looks like the letter Ya)', strokeCount: 3 },
  { character: 'ユ', romaji: 'yu', hiragana: 'ゆ', line: 'ya', order: 37, mnemonic: 'You! (looks like a hook)', strokeCount: 3 },
  { character: 'ヨ', romaji: 'yo', hiragana: 'よ', line: 'ya', order: 38, mnemonic: 'Yo! (looks like Yo upside down)', strokeCount: 3 },

  // R-line
  { character: 'ラ', romaji: 'ra', hiragana: 'ら', line: 'ra', order: 39, mnemonic: 'Ra! (looks like the letter Ra)', strokeCount: 3 },
  { character: 'リ', romaji: 'ri', hiragana: 'り', line: 'ra', order: 40, mnemonic: 'Re! (looks like a walking person)', strokeCount: 2 },
  { character: 'ル', romaji: 'ru', hiragana: 'る', line: 'ra', order: 41, mnemonic: 'Ru! (looks like Loop with a tail)', strokeCount: 3 },
  { character: 'レ', romaji: 're', hiragana: 'れ', line: 'ra', order: 42, mnemonic: 'Reh! (looks like the letter Re)', strokeCount: 2 },
  { character: 'ロ', romaji: 'ro', hiragana: 'ろ', line: 'ra', order: 43, mnemonic: 'Ro! (looks like a yo-yo sideways)', strokeCount: 3 },

  // W-line
  { character: 'ワ', romaji: 'wa', hiragana: 'わ', line: 'wa', order: 44, mnemonic: 'Wa! (looks like the letter Wa)', strokeCount: 3 },
  { character: 'ヲ', romaji: 'wo', hiragana: 'を', line: 'wa', order: 45, mnemonic: 'Woah! (looks like a whoosh)', strokeCount: 3 },
  { character: 'ン', romaji: 'n', hiragana: 'ん', line: 'wa', order: 46, mnemonic: 'Nn! (looks like a music note)', strokeCount: 2 }
];

// Helper functions
export function getKatakanaByLine(line) {
  return katakanaData.filter(k => k.line === line);
}

export function getRandomKatakana(count = 1) {
  const shuffled = [...katakanaData].sort(() => Math.random() - 0.5);
  return count === 1 ? shuffled[0] : shuffled.slice(0, count);
}

export function findKatakanaByRomaji(romaji) {
  return katakanaData.find(k => k.romaji === romaji);
}

export default katakanaData;
