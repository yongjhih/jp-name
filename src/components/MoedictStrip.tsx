import { useEffect, useState } from 'react';
import {
  fetchMoedictForChars,
  moedictCharUrl,
  type MoedictEntry,
} from '../core/moedict.ts';
import type { Locale, Messages } from '../i18n/translations.ts';

interface MoedictStripProps {
  chars: string[];
  pinyinOverrides: Record<string, string>;
  onSelectReading: (char: string, normalizedPinyin: string) => void;
  locale: Locale;
  t: Messages;
}

export function MoedictStrip({
  chars,
  pinyinOverrides,
  onSelectReading,
  locale,
  t,
}: MoedictStripProps) {
  const cjkChars = Array.from(
    new Set(chars.filter((ch) => /[\u3400-\u9FFF\uF900-\uFAFF]/.test(ch))),
  );
  const charsKey = cjkChars.join('');

  const [entries, setEntries] = useState<Record<string, MoedictEntry>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!charsKey) {
      setEntries({});
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    setLoading(true);

    fetchMoedictForChars(Array.from(charsKey), controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setEntries(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [charsKey]);

  if (cjkChars.length === 0) return null;

  return (
    <section className="moedict-section" aria-label={t.moedictTitle}>
      <div className="moedict-header">
        <span className="moedict-title">{t.moedictTitle}</span>
        <span className="moedict-hint">
          {loading ? t.moedictLoading : t.moedictHint}
        </span>
      </div>

      <div className="moedict-grid">
        {cjkChars.map((ch) => {
          const entry = entries[ch];
          const activeOverride = pinyinOverrides[ch];
          return (
            <div key={ch} className="moedict-cell">
              <div className="moedict-cell-top">
                <span className="moedict-char" lang="zh-Hant">
                  {ch}
                </span>
                <a
                  className="moedict-link"
                  href={entry?.url ?? moedictCharUrl(ch)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.moedictOpen}
                </a>
              </div>

              {entry && entry.heteronyms.length > 0 ? (
                <>
                  <div className="moedict-readings" role="group" aria-label={`${ch} ${t.moedictReadingsAria}`}>
                    {entry.heteronyms.slice(0, 4).map((h, idx) => {
                      const isSelected = activeOverride
                        ? activeOverride === h.normalizedPinyin
                        : idx === 0;
                      return (
                        <button
                          key={`${ch}-${h.bopomofo}-${h.normalizedPinyin}`}
                          type="button"
                          className={`moedict-pill${isSelected ? ' is-selected' : ''}`}
                          aria-pressed={isSelected}
                          onClick={() => onSelectReading(ch, h.normalizedPinyin)}
                          title={h.def || h.pinyin}
                        >
                          <span>{h.bopomofo || h.pinyin}</span>
                          {h.pinyin && h.bopomofo ? (
                            <span className="moedict-pinyin">{h.pinyin}</span>
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                  {locale === 'en' && entry.translations.en.length > 0 ? (
                    <p className="moedict-def" lang="en">
                      {entry.translations.en.slice(0, 3).join('; ')}
                    </p>
                  ) : entry.heteronyms[0]?.def ? (
                    <p className="moedict-def" lang="zh-Hant">
                      {entry.heteronyms[0].def}
                    </p>
                  ) : null}
                  {locale !== 'en' && entry.translations.en.length > 0 ? (
                    <p className="moedict-gloss" lang="en">
                      EN: {entry.translations.en.slice(0, 2).join('; ')}
                    </p>
                  ) : null}
                  {locale === 'en' &&
                  (entry.translations.fr.length > 0 || entry.translations.de.length > 0) ? (
                    <p className="moedict-gloss">
                      {[
                        entry.translations.fr.length > 0
                          ? `FR: ${entry.translations.fr.slice(0, 2).join(', ')}`
                          : '',
                        entry.translations.de.length > 0
                          ? `DE: ${entry.translations.de.slice(0, 1).join(', ')}`
                          : '',
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  ) : null}
                </>
              ) : (
                <p className="moedict-def">
                  {loading ? '…' : t.moedictOfflineHint}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
