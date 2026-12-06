export interface MoedictHeteronym {
  bopomofo: string;
  pinyin: string;
  normalizedPinyin: string;
  def: string;
}

export interface MoedictEntry {
  char: string;
  url: string;
  heteronyms: MoedictHeteronym[];
}

interface RawMoedictResponse {
  title?: string;
  heteronyms?: Array<{
    bopomofo?: string;
    pinyin?: string;
    definitions?: Array<{
      def?: string;
    }>;
  }>;
}

const cache = new Map<string, MoedictEntry | null>();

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
      `https://www.moedict.tw/uni/${encodeURIComponent(char)}`,
      { signal: controller.signal },
    );
    clearTimeout(timeout);
    signal?.removeEventListener('abort', onAbort);

    if (!res.ok) {
      cache.set(char, null);
      return null;
    }

    const data = (await res.json()) as RawMoedictResponse;
    const seen = new Set<string>();
    const heteronyms: MoedictHeteronym[] = [];

    for (const h of data.heteronyms ?? []) {
      const bopomofo = (h.bopomofo ?? '').replace(/（[語讀又]音）/g, '').trim();
      const pinyinRaw = (h.pinyin ?? '').replace(/（[語讀又]音）/g, '').trim();
      const normalizedPinyin = normalizeTonePinyin(pinyinRaw);
      if (!bopomofo && !normalizedPinyin) continue;
      const key = `${bopomofo}|${normalizedPinyin}`;
      if (seen.has(key)) continue;
      seen.add(key);

      const def = (h.definitions?.[0]?.def ?? '').trim();
      heteronyms.push({
        bopomofo,
        pinyin: pinyinRaw,
        normalizedPinyin,
        def,
      });
    }

    const entry: MoedictEntry = {
      char,
      url: moedictCharUrl(char),
      heteronyms,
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
  const unique = Array.from(new Set(chars.filter((c) => /[\u3400-\u9FFF\uF900-\uFAFF]/.test(c))));
  const results = await Promise.all(
    unique.map(async (ch) => [ch, await fetchMoedictChar(ch, signal)] as const),
  );
  const out: Record<string, MoedictEntry> = {};
  for (const [ch, entry] of results) {
    if (entry) out[ch] = entry;
  }
  return out;
}
