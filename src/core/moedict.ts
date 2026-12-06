export interface MoedictHeteronym {
  bopomofo: string;
  pinyin: string;
  normalizedPinyin: string;
  def: string;
}

export interface MoedictTranslations {
  en: string[];
  de: string[];
  fr: string[];
}

export interface MoedictEntry {
  char: string;
  url: string;
  heteronyms: MoedictHeteronym[];
  translations: MoedictTranslations;
}

interface RawMoedictAJson {
  t?: string;
  h?: Array<{
    b?: string;
    p?: string;
    d?: Array<{
      f?: string;
    }>;
  }>;
  translation?: {
    English?: string[];
    Deutsch?: string[];
    francais?: string[];
  };
}

const cache = new Map<string, MoedictEntry | null>();

export function cleanMoedictMarkup(text: string): string {
  return text
    .replace(/`([^~]+)~/g, '$1')
    .replace(/\|[^\s[\]]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function normalizeTonePinyin(rawPinyin: string): string {
  return rawPinyin
    .trim()
    .toLowerCase()
    .replace(/[ǖǘǚǜü]/g, 'v')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z]/g, '');
}

export function moedictCharUrl(char: string): string {
  return `https://www.moedict.tw/${encodeURIComponent(char)}`;
}

function cleanTranslationList(list?: string[]): string[] {
  if (!Array.isArray(list)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of list) {
    const cleaned = cleanMoedictMarkup(item);
    if (!cleaned || /^Taiwan pr\./i.test(cleaned)) continue;
    if (seen.has(cleaned)) continue;
    seen.add(cleaned);
    out.push(cleaned);
  }
  return out;
}

export async function fetchMoedictChar(
  char: string,
  signal?: AbortSignal,
): Promise<MoedictEntry | null> {
  if (!char) return null;
  if (cache.has(char)) {
    return cache.get(char) ?? null;
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4500);
    const onAbort = () => controller.abort();
    signal?.addEventListener('abort', onAbort, { once: true });

    const res = await fetch(
      `https://www.moedict.tw/a/${encodeURIComponent(char)}.json`,
      { signal: controller.signal },
    );
    clearTimeout(timeout);
    signal?.removeEventListener('abort', onAbort);

    if (!res.ok) {
      cache.set(char, null);
      return null;
    }

    const data = (await res.json()) as RawMoedictAJson;
    const seen = new Set<string>();
    const heteronyms: MoedictHeteronym[] = [];

    for (const h of data.h ?? []) {
      const bopomofo = (h.b ?? '').replace(/（[語讀又]音）/g, '').trim();
      const pinyinRaw = (h.p ?? '').replace(/（[語讀又]音）/g, '').trim();
      const normalizedPinyin = normalizeTonePinyin(pinyinRaw);
      if (!bopomofo && !normalizedPinyin) continue;
      const key = `${bopomofo}|${normalizedPinyin}`;
      if (seen.has(key)) continue;
      seen.add(key);

      const def = cleanMoedictMarkup(h.d?.[0]?.f ?? '');
      heteronyms.push({
        bopomofo,
        pinyin: pinyinRaw,
        normalizedPinyin,
        def,
      });
    }

    const translations: MoedictTranslations = {
      en: cleanTranslationList(data.translation?.English),
      de: cleanTranslationList(data.translation?.Deutsch),
      fr: cleanTranslationList(data.translation?.francais),
    };

    const entry: MoedictEntry = {
      char,
      url: moedictCharUrl(char),
      heteronyms,
      translations,
    };
    cache.set(char, entry);
    return entry;
  } catch {
    return null;
  }
}

export async function fetchMoedictForChars(
  chars: string[],
  signal?: AbortSignal,
): Promise<Record<string, MoedictEntry>> {
  const unique = Array.from(
    new Set(chars.filter((c) => /[\u3400-\u9FFF\uF900-\uFAFF]/.test(c))),
  );
  const results = await Promise.all(
    unique.map(async (ch) => [ch, await fetchMoedictChar(ch, signal)] as const),
  );
  const out: Record<string, MoedictEntry> = {};
  for (const [ch, entry] of results) {
    if (entry) out[ch] = entry;
  }
  return out;
}
