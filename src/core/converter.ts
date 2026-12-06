import { pinyin } from 'pinyin-pro';
import {
  katakanaToHiragana,
  katakanaToRomaji,
  toHalfWidthKatakana,
} from './kana.ts';
import { lookupOnyomi } from './kanjiOnyomi.ts';
import { toJapaneseKanji } from './kanjiShinjitai.ts';
import { latinPhraseToKatakana } from './latinToKatakana.ts';
import { pinyinToKatakana } from './pinyinToKatakana.ts';
import { hasCjkChars } from './splitName.ts';
import type {
  ConversionResult,
  ConvertOptions,
  ReadingTable,
  WidthMode,
} from './types.ts';

const EMPTY = '-';

function cleanNamePart(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  return hasCjkChars(trimmed)
    ? trimmed.replace(/\s+/g, '')
    : trimmed.replace(/\s+/g, ' ');
}

function isCjkChar(ch: string): boolean {
  return /[\u3400-\u9FFF\uF900-\uFAFF]/.test(ch);
}

const SURNAME_PINYIN_OVERRIDES: Record<string, string[]> = {
  單: ['shan'],
  单: ['shan'],
  曾: ['zeng'],
  區: ['ou'],
  区: ['ou'],
  仇: ['qiu'],
  查: ['zha'],
  蓋: ['ge'],
  盖: ['ge'],
  解: ['xie'],
  朴: ['piao'],
  樂: ['yue'],
  乐: ['yue'],
  任: ['ren'],
  華: ['hua'],
  华: ['hua'],
  紀: ['ji'],
  纪: ['ji'],
  繆: ['miao'],
  缪: ['miao'],
  尉遲: ['yu', 'chi'],
  尉迟: ['yu', 'chi'],
  万俟: ['mo', 'qi'],
  單于: ['chan', 'yu'],
  单于: ['chan', 'yu'],
};

function getPhoneticKatakana(
  part: string,
  isSurname: boolean,
  pinyinOverrides?: Record<string, string>,
): string {
  if (!part) return '';
  if (!hasCjkChars(part)) {
    return latinPhraseToKatakana(part);
  }
  const hasOverrideInPart =
    pinyinOverrides && Array.from(part).some((ch) => Boolean(pinyinOverrides[ch]));
  if (isSurname && !hasOverrideInPart && SURNAME_PINYIN_OVERRIDES[part]) {
    return SURNAME_PINYIN_OVERRIDES[part].map((s) => pinyinToKatakana(s)).join('');
  }
  const syllables = pinyin(part, {
    toneType: 'none',
    type: 'array',
    mode: isSurname ? 'surname' : 'normal',
    v: true,
  });

  const chars = Array.from(part);
  return chars
    .map((ch, idx) => {
      if (!isCjkChar(ch)) {
        return /[A-Za-z]/.test(ch) ? latinPhraseToKatakana(ch) : ch;
      }
      const syl = pinyinOverrides?.[ch] || syllables[idx] || '';
      return pinyinToKatakana(syl);
    })
    .join('');
}

function getOnyomiKatakana(
  part: string,
  isSurname: boolean,
  fallbackSet: Set<string>,
): string {
  if (!part) return '';
  if (!hasCjkChars(part)) {
    return latinPhraseToKatakana(part);
  }
  const chars = Array.from(part);
  const mandarinSyllables = pinyin(part, {
    toneType: 'none',
    type: 'array',
    mode: isSurname ? 'surname' : 'normal',
    v: true,
  });

  return chars
    .map((ch, idx) => {
      if (!isCjkChar(ch)) {
        return /[A-Za-z]/.test(ch) ? latinPhraseToKatakana(ch) : ch;
      }
      const jpKanji = toJapaneseKanji(ch);
      const reading = lookupOnyomi(jpKanji) ?? lookupOnyomi(ch);
      if (reading) return reading;
      fallbackSet.add(ch);
      return pinyinToKatakana(mandarinSyllables[idx] ?? '');
    })
    .join('');
}

function joinPair(last: string, first: string, sep: string): string {
  if (last === EMPTY && first === EMPTY) return EMPTY;
  if (last === EMPTY) return first;
  if (first === EMPTY) return last;
  return `${last}${sep}${first}`;
}

function buildReadingTable(
  system: 'mandarin' | 'onyomi',
  rawLast: string,
  rawFirst: string,
  kanjiLast: string,
  kanjiFirst: string,
  kataLastFull: string,
  kataFirstFull: string,
  width: WidthMode,
): ReadingTable {
  const kLast = kanjiLast || EMPTY;
  const kFirst = kanjiFirst || EMPTY;

  const hLast = kataLastFull ? katakanaToHiragana(kataLastFull) : EMPTY;
  const hFirst = kataFirstFull ? katakanaToHiragana(kataFirstFull) : EMPTY;

  const displayKataLast = kataLastFull
    ? width === 'half'
      ? toHalfWidthKatakana(kataLastFull)
      : kataLastFull
    : EMPTY;
  const displayKataFirst = kataFirstFull
    ? width === 'half'
      ? toHalfWidthKatakana(kataFirstFull)
      : kataFirstFull
    : EMPTY;

  // For Latin names, preserve passport-friendly uppercase Latin spelling for Romaji
  const rLast = rawLast
    ? hasCjkChars(rawLast)
      ? katakanaToRomaji(kataLastFull)
      : rawLast.toUpperCase()
    : EMPTY;
  const rFirst = rawFirst
    ? hasCjkChars(rawFirst)
      ? katakanaToRomaji(kataFirstFull)
      : rawFirst.toUpperCase()
    : EMPTY;

  const space = width === 'half' ? ' ' : '　';

  return {
    system,
    kanji: { last: kLast, first: kFirst },
    hiragana: { last: hLast, first: hFirst },
    katakana: { last: displayKataLast, first: displayKataFirst },
    romaji: { last: rLast, first: rFirst },
    fullKanji: joinPair(kLast, kFirst, ' '),
    fullHiragana: joinPair(hLast, hFirst, '　'),
    fullKatakana: joinPair(displayKataLast, displayKataFirst, space),
    fullRomaji: joinPair(rLast, rFirst, ' '),
  };
}

export function convertChineseName(
  lastNameRaw: string,
  firstNameRaw: string,
  options: ConvertOptions = {},
): ConversionResult {
  const width: WidthMode = options.width ?? 'full';
  const last = cleanNamePart(lastNameRaw);
  const first = cleanNamePart(firstNameRaw);
  const hasInput = last.length > 0 || first.length > 0;
  const hasCjk = hasCjkChars(last) || hasCjkChars(first);

  const kanjiLast = last && hasCjkChars(last) ? toJapaneseKanji(last) : '';
  const kanjiFirst = first && hasCjkChars(first) ? toJapaneseKanji(first) : '';

  const mandarinKataLast = getPhoneticKatakana(last, true, options.pinyinOverrides);
  const mandarinKataFirst = getPhoneticKatakana(first, false, options.pinyinOverrides);

  const fallbackSet = new Set<string>();
  const onyomiKataLast = getOnyomiKatakana(last, true, fallbackSet);
  const onyomiKataFirst = getOnyomiKatakana(first, false, fallbackSet);

  return {
    input: { last, first },
    width,
    hasInput,
    hasCjk,
    mandarin: buildReadingTable(
      'mandarin',
      last,
      first,
      kanjiLast,
      kanjiFirst,
      mandarinKataLast,
      mandarinKataFirst,
      width,
    ),
    onyomi: buildReadingTable(
      'onyomi',
      last,
      first,
      kanjiLast,
      kanjiFirst,
      onyomiKataLast,
      onyomiKataFirst,
      width,
    ),
    onyomiFallbackChars: Array.from(fallbackSet),
  };
}
