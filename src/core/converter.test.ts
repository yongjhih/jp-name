import { describe, expect, it } from 'vitest';
import { convertChineseName } from './converter.ts';

describe('convertChineseName', () => {
  it('returns "-" placeholders when both inputs are empty', () => {
    const res = convertChineseName('', '');
    expect(res.hasInput).toBe(false);
    expect(res.mandarin.kanji).toEqual({ last: '-', first: '-' });
    expect(res.mandarin.hiragana).toEqual({ last: '-', first: '-' });
    expect(res.mandarin.katakana).toEqual({ last: '-', first: '-' });
    expect(res.mandarin.romaji).toEqual({ last: '-', first: '-' });
    expect(res.onyomi.katakana).toEqual({ last: '-', first: '-' });
  });

  it('converts 林 明軒 into both 國語式音讀 and 日文漢字音讀 side by side', () => {
    const res = convertChineseName('林', '明軒');
    expect(res.hasInput).toBe(true);

    expect(res.mandarin.kanji).toEqual({ last: '林', first: '明軒' });
    expect(res.mandarin.katakana).toEqual({ last: 'リン', first: 'ミンシュエン' });
    expect(res.mandarin.hiragana).toEqual({ last: 'りん', first: 'みんしゅえん' });
    expect(res.mandarin.romaji).toEqual({ last: 'RIN', first: 'MINSHUEN' });

    expect(res.onyomi.kanji).toEqual({ last: '林', first: '明軒' });
    expect(res.onyomi.katakana).toEqual({ last: 'リン', first: 'メイケン' });
    expect(res.onyomi.hiragana).toEqual({ last: 'りん', first: 'めいけん' });
    expect(res.onyomi.romaji).toEqual({ last: 'RIN', first: 'MEIKEN' });
    expect(res.onyomiFallbackChars).toEqual([]);
  });

  it('converts Traditional and Simplified characters to Japanese Shinjitai Kanji', () => {
    const trad = convertChineseName('歐陽', '國榮');
    expect(trad.mandarin.kanji).toEqual({ last: '欧陽', first: '国栄' });
    expect(trad.onyomi.katakana).toEqual({ last: 'オウヨウ', first: 'コクエイ' });

    const simp = convertChineseName('张', '伟');
    expect(simp.mandarin.kanji).toEqual({ last: '張', first: '偉' });
    expect(simp.mandarin.katakana).toEqual({ last: 'チャン', first: 'ウェイ' });
    expect(simp.onyomi.katakana).toEqual({ last: 'チョウ', first: 'イ' });
  });

  it('handles polyphonic Chinese surnames accurately (曾, 單)', () => {
    const zeng = convertChineseName('曾', '志豪');
    expect(zeng.mandarin.katakana.last).toBe('ゾン');
    expect(zeng.onyomi.katakana.last).toBe('ソウ');

    const shan = convertChineseName('單', '怡君');
    expect(shan.mandarin.katakana.last).toBe('シャン');
    expect(shan.onyomi.kanji.last).toBe('単');
  });

  it('supports half-width katakana output mode (半形)', () => {
    const res = convertChineseName('陳', '怡君', { width: 'half' });
    expect(res.mandarin.katakana).toEqual({ last: 'ﾁｪﾝ', first: 'ｲｰｼﾞｭﾝ' });
    expect(res.onyomi.katakana).toEqual({ last: 'ﾁﾝ', first: 'ｲｸﾝ' });
  });
});
