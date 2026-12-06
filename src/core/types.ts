export type WidthMode = 'full' | 'half';

export type ReadingSystem = 'mandarin' | 'onyomi';

export interface NamePair {
  last: string;
  first: string;
}

export interface ReadingTable {
  system: ReadingSystem;
  kanji: NamePair;
  hiragana: NamePair;
  katakana: NamePair;
  romaji: NamePair;
  fullKanji: string;
  fullHiragana: string;
  fullKatakana: string;
  fullRomaji: string;
}

export interface ConversionResult {
  input: NamePair;
  width: WidthMode;
  hasInput: boolean;
  hasCjk: boolean;
  mandarin: ReadingTable;
  onyomi: ReadingTable;
  onyomiFallbackChars: string[];
}

export interface ConvertOptions {
  width?: WidthMode;
  pinyinOverrides?: Record<string, string>;
}
