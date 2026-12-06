export type SplitMethod =
  | 'empty'
  | 'space'
  | 'compound'
  | 'western'
  | 'default'
  | 'manual';

export interface SplitNameResult {
  last: string;
  first: string;
  splitIndex: number;
  method: SplitMethod;
  isLatin: boolean;
}

/**
 * Common Chinese & Taiwanese compound / double surnames (複姓與台灣常見雙姓).
 * Includes both Traditional and Simplified forms.
 */
export const COMPOUND_SURNAMES = new Set<string>([
  '歐陽', '欧阳', '司馬', '司马', '諸葛', '诸葛', '上官', '東方', '东方',
  '獨孤', '独孤', '南宮', '南宫', '萬俟', '万俟', '聞人', '闻人', '夏侯',
  '尉遲', '尉迟', '公羊', '赫連', '赫连', '澹臺', '澹台', '皇甫', '宗政',
  '濮陽', '濮阳', '公冶', '太叔', '申屠', '公孫', '公孙', '慕容', '仲孫', '仲孙',
  '鍾離', '钟离', '長孫', '长孙', '宇文', '司徒', '鮮于', '鲜于', '司空',
  '閭丘', '闾丘', '子車', '子车', '亓官', '司寇', '巫馬', '巫马', '公西',
  '顓孫', '颛孙', '壤駟', '壤驷', '公良', '漆雕', '樂正', '乐正', '宰父',
  '穀梁', '谷梁', '拓跋', '夾谷', '夹谷', '軒轅', '轩辕', '令狐', '段干',
  '百里', '呼延', '東郭', '东郭', '南門', '南门', '羊舌', '微生', '公戶', '公户',
  '公玉', '公儀', '公仪', '梁丘', '公仲', '公上', '公門', '公门', '公山',
  '公堅', '公坚', '左丘', '公伯', '西門', '西门', '公祖', '第五', '公乘',
  '貫丘', '贯丘', '公皙', '南榮', '南荣', '東里', '东里', '東宮', '东宫',
  '仲長', '仲长', '子書', '子书', '子桑', '即墨', '達奚', '达奚', '褚師', '褚师',
  '端木', '單于', '单于',
  // Common Taiwanese double surnames
  '范姜', '張簡', '张简', '周黃', '周黄', '陳林', '陈林', '林陳', '林陈',
  '郭李', '蔡林', '黃陳', '黄陈', '王林', '林王',
]);

export function hasCjkChars(text: string): boolean {
  return /[\u3400-\u9FFF\uF900-\uFAFF]/.test(text);
}

export function isLatinNameInput(text: string): boolean {
  const trimmed = text.trim();
  return trimmed.length > 0 && !hasCjkChars(trimmed) && /[A-Za-z]/.test(trimmed);
}

export function splitChineseName(rawInput: string): SplitNameResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { last: '', first: '', splitIndex: 0, method: 'empty', isLatin: false };
  }

  // Handle Latin / Western international names:
  // - "Chen, Andrew" -> last: Chen, first: Andrew
  // - "Andrew Chen" -> last: Chen, first: Andrew (Western order: Given Surname)
  // - "John Michael Smith" -> last: Smith, first: John Michael
  if (isLatinNameInput(trimmed)) {
    if (trimmed.includes(',')) {
      const [lastPart, ...rest] = trimmed.split(',').map((s) => s.trim()).filter(Boolean);
      const firstPart = rest.join(' ');
      return {
        last: lastPart ?? '',
        first: firstPart,
        splitIndex: 1,
        method: 'western',
        isLatin: true,
      };
    }

    const words = trimmed.split(/[\s　]+/).filter(Boolean);
    if (words.length === 1) {
      return {
        last: '',
        first: words[0],
        splitIndex: 0,
        method: 'western',
        isLatin: true,
      };
    }

    const last = words[words.length - 1];
    const first = words.slice(0, -1).join(' ');
    return {
      last,
      first,
      splitIndex: words.length - 1,
      method: 'western',
      isLatin: true,
    };
  }

  // If the user explicitly typed whitespace between CJK surname and given name
  const spaceParts = trimmed.split(/[\s　]+/).filter(Boolean);
  if (spaceParts.length >= 2) {
    const last = spaceParts[0];
    const first = spaceParts.slice(1).join('');
    return {
      last,
      first,
      splitIndex: Array.from(last).length,
      method: 'space',
      isLatin: false,
    };
  }

  const chars = Array.from(trimmed);
  if (chars.length === 1) {
    return { last: chars[0], first: '', splitIndex: 1, method: 'default', isLatin: false };
  }

  // Check 2-character compound surname when total length >= 3
  if (chars.length >= 3) {
    const firstTwo = chars.slice(0, 2).join('');
    if (COMPOUND_SURNAMES.has(firstTwo)) {
      return {
        last: firstTwo,
        first: chars.slice(2).join(''),
        splitIndex: 2,
        method: 'compound',
        isLatin: false,
      };
    }
  }

  // Default: 1-character surname + remaining characters as given name
  return {
    last: chars[0],
    first: chars.slice(1).join(''),
    splitIndex: 1,
    method: 'default',
    isLatin: false,
  };
}

export function splitChineseNameAt(
  rawInput: string,
  splitIndex: number,
): SplitNameResult {
  const compact = rawInput.trim().replace(/[\s　]+/g, '');
  const chars = Array.from(compact);
  if (chars.length === 0) {
    return { last: '', first: '', splitIndex: 0, method: 'empty', isLatin: false };
  }

  const clamped = Math.max(0, Math.min(splitIndex, chars.length));
  return {
    last: chars.slice(0, clamped).join(''),
    first: chars.slice(clamped).join(''),
    splitIndex: clamped,
    method: 'manual',
    isLatin: false,
  };
}
