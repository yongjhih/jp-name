const KATAKANA_START = 0x30a1;
const KATAKANA_END = 0x30f6;
const HIRAGANA_OFFSET = 0x60;

export function katakanaToHiragana(input: string): string {
  let out = '';
  for (const ch of input) {
    const code = ch.charCodeAt(0);
    if (code >= KATAKANA_START && code <= KATAKANA_END) {
      out += String.fromCharCode(code - HIRAGANA_OFFSET);
    } else {
      out += ch;
    }
  }
  return out;
}

const DIGRAPH_ROMAJI: Record<string, string> = {
  キャ: 'KYA', キュ: 'KYU', キョ: 'KYO', キェ: 'KYE',
  シャ: 'SHA', シュ: 'SHU', シェ: 'SHE', ショ: 'SHO',
  チャ: 'CHA', チュ: 'CHU', チェ: 'CHE', チョ: 'CHO',
  ニャ: 'NYA', ニュ: 'NYU', ニェ: 'NYE', ニョ: 'NYO',
  ヒャ: 'HYA', ヒュ: 'HYU', ヒェ: 'HYE', ヒョ: 'HYO',
  ミャ: 'MYA', ミュ: 'MYU', ミェ: 'MYE', ミョ: 'MYO',
  リャ: 'RYA', リュ: 'RYU', リェ: 'RYE', リョ: 'RYO',
  ギャ: 'GYA', ギュ: 'GYU', ギョ: 'GYO',
  ジャ: 'JA',  ジュ: 'JU',  ジェ: 'JE',  ジョ: 'JO',
  ビャ: 'BYA', ビュ: 'BYU', ビョ: 'BYO',
  ピャ: 'PYA', ピュ: 'PYU', ピョ: 'PYO',
  ティ: 'TI',  ディ: 'DI',  トゥ: 'TU',  ドゥ: 'DU',
  テュ: 'TYU', デュ: 'DYU',
  ツァ: 'TSA', ツィ: 'TSI', ツェ: 'TSE', ツォ: 'TSO',
  ファ: 'FA',  フィ: 'FI',  フェ: 'FE',  フォ: 'FO',  フュ: 'FYU',
  ウィ: 'WI',  ウェ: 'WE',  ウォ: 'WO',
  ヴァ: 'VA',  ヴィ: 'VI',  ヴェ: 'VE',  ヴォ: 'VO',
  スィ: 'SI',  ズィ: 'ZI',  イェ: 'YE',
};

const SINGLE_ROMAJI: Record<string, string> = {
  ア: 'A',  イ: 'I',  ウ: 'U',  エ: 'E',  オ: 'O',
  カ: 'KA', キ: 'KI', ク: 'KU', ケ: 'KE', コ: 'KO',
  サ: 'SA', シ: 'SHI', ス: 'SU', セ: 'SE', ソ: 'SO',
  タ: 'TA', チ: 'CHI', ツ: 'TSU', テ: 'TE', ト: 'TO',
  ナ: 'NA', ニ: 'NI', ヌ: 'NU', ネ: 'NE', ノ: 'NO',
  ハ: 'HA', ヒ: 'HI', フ: 'FU', ヘ: 'HE', ホ: 'HO',
  マ: 'MA', ミ: 'MI', ム: 'MU', メ: 'ME', モ: 'MO',
  ヤ: 'YA', ユ: 'YU', ヨ: 'YO',
  ラ: 'RA', リ: 'RI', ル: 'RU', レ: 'RE', ロ: 'RO',
  ワ: 'WA', ヲ: 'O',  ン: 'N',
  ガ: 'GA', ギ: 'GI', グ: 'GU', ゲ: 'GE', ゴ: 'GO',
  ザ: 'ZA', ジ: 'JI', ズ: 'ZU', ゼ: 'ZE', ゾ: 'ZO',
  ダ: 'DA', ヂ: 'JI', ヅ: 'ZU', デ: 'DE', ド: 'DO',
  バ: 'BA', ビ: 'BI', ブ: 'BU', ベ: 'BE', ボ: 'BO',
  パ: 'PA', ピ: 'PI', プ: 'PU', ペ: 'PE', ポ: 'PO',
  ヴ: 'VU',
  ァ: 'A',  ィ: 'I',  ゥ: 'U',  ェ: 'E',  ォ: 'O',
  ャ: 'YA', ュ: 'YU', ョ: 'YO',
};

export function katakanaToRomaji(katakana: string): string {
  let result = '';
  let i = 0;

  while (i < katakana.length) {
    const ch = katakana[i];

    if (ch === 'ー') {
      // Standard Hepburn / passport-friendly Romaji omits macron on prolonged vowel
      i += 1;
      continue;
    }

    if (ch === 'ッ' && i + 1 < katakana.length) {
      const nextPair = katakana.slice(i + 1, i + 3);
      const nextRomaji = DIGRAPH_ROMAJI[nextPair] ?? SINGLE_ROMAJI[katakana[i + 1]] ?? '';
      if (nextRomaji) {
        result += nextRomaji.startsWith('CH') ? 'T' : nextRomaji[0];
      }
      i += 1;
      continue;
    }

    const pair = katakana.slice(i, i + 2);
    if (pair.length === 2 && DIGRAPH_ROMAJI[pair]) {
      result += DIGRAPH_ROMAJI[pair];
      i += 2;
      continue;
    }

    if (SINGLE_ROMAJI[ch]) {
      result += SINGLE_ROMAJI[ch];
    } else if (ch !== '・') {
      result += ch.toUpperCase();
    }
    i += 1;
  }

  return result;
}

const FULL_TO_HALF_KATAKANA: Record<string, string> = {
  ア: 'ｱ', イ: 'ｲ', ウ: 'ｳ', エ: 'ｴ', オ: 'ｵ',
  カ: 'ｶ', キ: 'ｷ', ク: 'ｸ', ケ: 'ｹ', コ: 'ｺ',
  サ: 'ｻ', シ: 'ｼ', ス: 'ｽ', セ: 'ｾ', ソ: 'ｿ',
  タ: 'ﾀ', チ: 'ﾁ', ツ: 'ﾂ', テ: 'ﾃ', ト: 'ﾄ',
  ナ: 'ﾅ', ニ: 'ﾆ', ヌ: 'ﾇ', ネ: 'ﾈ', ノ: 'ﾉ',
  ハ: 'ﾊ', ヒ: 'ﾋ', フ: 'ﾌ', ヘ: 'ﾍ', ホ: 'ﾎ',
  マ: 'ﾏ', ミ: 'ﾐ', ム: 'ﾑ', メ: 'ﾒ', モ: 'ﾓ',
  ヤ: 'ﾔ', ユ: 'ﾕ', ヨ: 'ﾖ',
  ラ: 'ﾗ', リ: 'ﾘ', ル: 'ﾙ', レ: 'ﾚ', ロ: 'ﾛ',
  ワ: 'ﾜ', ヲ: 'ｦ', ン: 'ﾝ',
  ァ: 'ｧ', ィ: 'ｨ', ゥ: 'ｩ', ェ: 'ｪ', ォ: 'ｫ',
  ッ: 'ｯ', ャ: 'ｬ', ュ: 'ｭ', ョ: 'ｮ',
  ガ: 'ｶﾞ', ギ: 'ｷﾞ', グ: 'ｸﾞ', ゲ: 'ｹﾞ', ゴ: 'ｺﾞ',
  ザ: 'ｻﾞ', ジ: 'ｼﾞ', ズ: 'ｽﾞ', ゼ: 'ｾﾞ', ゾ: 'ｿﾞ',
  ダ: 'ﾀﾞ', ヂ: 'ﾁﾞ', ヅ: 'ﾂﾞ', デ: 'ﾃﾞ', ド: 'ﾄﾞ',
  バ: 'ﾊﾞ', ビ: 'ﾋﾞ', ブ: 'ﾌﾞ', ベ: 'ﾍﾞ', ボ: 'ﾎﾞ',
  パ: 'ﾊﾟ', ピ: 'ﾋﾟ', プ: 'ﾌﾟ', ペ: 'ﾍﾟ', ポ: 'ﾎﾟ',
  ヴ: 'ｳﾞ', ー: 'ｰ', '・': '･', '　': ' ',
};

export function toHalfWidthKatakana(input: string): string {
  let out = '';
  for (const ch of input) {
    out += FULL_TO_HALF_KATAKANA[ch] ?? ch;
  }
  return out;
}
