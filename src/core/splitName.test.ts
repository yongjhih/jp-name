import { describe, expect, it } from 'vitest';
import { splitChineseName, splitChineseNameAt } from './splitName.ts';

describe('splitChineseName', () => {
  it('auto-splits standard 3-character and 2-character Chinese names', () => {
    expect(splitChineseName('林明軒')).toEqual({
      last: '林',
      first: '明軒',
      splitIndex: 1,
      method: 'default',
    });

    expect(splitChineseName('王明')).toEqual({
      last: '王',
      first: '明',
      splitIndex: 1,
      method: 'default',
    });
  });

  it('auto-detects Traditional, Simplified, and Taiwanese compound surnames', () => {
    expect(splitChineseName('歐陽國榮')).toEqual({
      last: '歐陽',
      first: '國榮',
      splitIndex: 2,
      method: 'compound',
    });

    expect(splitChineseName('诸葛亮')).toEqual({
      last: '诸葛',
      first: '亮',
      splitIndex: 2,
      method: 'compound',
    });

    expect(splitChineseName('張簡詩涵')).toEqual({
      last: '張簡',
      first: '詩涵',
      splitIndex: 2,
      method: 'compound',
    });

    expect(splitChineseName('范姜明軒')).toEqual({
      last: '范姜',
      first: '明軒',
      splitIndex: 2,
      method: 'compound',
    });
  });

  it('respects explicit whitespace separation', () => {
    expect(splitChineseName('陳林 怡君')).toEqual({
      last: '陳林',
      first: '怡君',
      splitIndex: 2,
      method: 'space',
    });
  });

  it('allows manual split override at any character boundary', () => {
    expect(splitChineseNameAt('林王美惠', 2)).toEqual({
      last: '林王',
      first: '美惠',
      splitIndex: 2,
      method: 'manual',
    });

    expect(splitChineseNameAt('歐陽明', 1)).toEqual({
      last: '歐',
      first: '陽明',
      splitIndex: 1,
      method: 'manual',
    });
  });
});
