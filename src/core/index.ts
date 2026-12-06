export { convertChineseName } from './converter.ts';
export {
  COMPOUND_SURNAMES,
  hasCjkChars,
  isLatinNameInput,
  splitChineseName,
  splitChineseNameAt,
} from './splitName.ts';
export { latinPhraseToKatakana, latinWordToKatakana } from './latinToKatakana.ts';
export type { SplitMethod, SplitNameResult } from './splitName.ts';
export {
  katakanaToHiragana,
  katakanaToRomaji,
  toHalfWidthKatakana,
} from './kana.ts';
export { toJapaneseKanji } from './kanjiShinjitai.ts';
export { lookupOnyomi } from './kanjiOnyomi.ts';
export { pinyinToKatakana } from './pinyinToKatakana.ts';
export type {
  ConversionResult,
  ConvertOptions,
  NamePair,
  ReadingSystem,
  ReadingTable,
  WidthMode,
} from './types.ts';
