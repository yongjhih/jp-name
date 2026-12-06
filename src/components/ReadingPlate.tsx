import { useState } from 'react';
import type { ReadingTable } from '../core/types.ts';
import type { Messages } from '../i18n/translations.ts';
import { CopyButton } from './CopyButton.tsx';
import { SpeakerIcon } from './Icons.tsx';

export type RowKey = 'kanji' | 'hiragana' | 'katakana' | 'romaji';

interface ReadingPlateProps {
  title: string;
  subtitle: string;
  plateCode: string;
  reading: ReadingTable;
  hasInput: boolean;
  activeRow: RowKey | null;
  onRowFocus: (row: RowKey | null) => void;
  fallbackChars?: string[];
  t: Messages;
}

export function ReadingPlate({
  title,
  subtitle,
  plateCode,
  reading,
  hasInput,
  activeRow,
  onRowFocus,
  fallbackChars = [],
  t,
}: ReadingPlateProps) {
  const [speaking, setSpeaking] = useState(false);
  const canSpeak =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    hasInput &&
    reading.fullHiragana !== '-';

  const rows: Array<{ key: RowKey; label: string; isRomaji?: boolean }> = [
    { key: 'kanji', label: t.rowKanji },
    { key: 'hiragana', label: t.rowHiragana },
    { key: 'katakana', label: t.rowKatakana },
    { key: 'romaji', label: t.rowRomaji, isRomaji: true },
  ];

  function handleSpeak() {
    if (!canSpeak) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      `${reading.hiragana.last === '-' ? '' : reading.hiragana.last} ${reading.hiragana.first === '-' ? '' : reading.hiragana.first}`.trim(),
    );
    utterance.lang = 'ja-JP';
    utterance.rate = 0.9;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
  }

  const captionId = `plate-caption-${reading.system}`;

  return (
    <section className="plate" aria-labelledby={captionId}>
      <header className="plate-header">
        <div className="plate-heading-group">
          <h2 id={captionId} className="plate-title">
            {title}
          </h2>
          <p className="plate-subtitle">{subtitle}</p>
        </div>
        <div className="plate-actions">
          <span className="plate-code" aria-hidden="true">
            {plateCode}
          </span>
          <button
            type="button"
            className={`action-btn${speaking ? ' is-speaking' : ''}`}
            onClick={handleSpeak}
            disabled={!canSpeak}
            aria-label={t.speakAria(title)}
          >
            <SpeakerIcon />
            <span>{speaking ? t.speaking : t.speak}</span>
          </button>
          <CopyButton
            value={reading.fullKatakana}
            ariaLabel={t.copyKatakanaAria(title)}
            label={t.copyKatakana}
            copiedText={t.copied}
            failedText={t.copyFailed}
            variant="toolbar"
            disabled={!hasInput}
          />
        </div>
      </header>

      <div
        className="table-wrapper"
        tabIndex={0}
        role="region"
        aria-labelledby={captionId}
      >
        <table className="reading-table">
          <thead>
            <tr>
              <th scope="col" className="col-field">
                {t.colField}
              </th>
              <th scope="col" className="col-last">
                {t.colSurname}
              </th>
              <th scope="col" className="col-first">
                {t.colGiven}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const pair = reading[row.key];
              const isHighlighted = activeRow === row.key;
              return (
                <tr
                  key={row.key}
                  className={`reading-row${isHighlighted ? ' is-synced' : ''}${row.isRomaji ? ' is-romaji' : ''}`}
                  onMouseEnter={() => onRowFocus(row.key)}
                  onMouseLeave={() => onRowFocus(null)}
                  onFocus={() => onRowFocus(row.key)}
                  onBlur={() => onRowFocus(null)}
                >
                  <th scope="row" className="row-label">
                    {row.label}
                  </th>
                  <td className="value-cell" data-col={t.colSurname}>
                    <div className="cell-inner">
                      <span
                        className={`cell-value${pair.last === '-' ? ' is-empty' : ''}`}
                        lang={row.key === 'romaji' ? 'ja-Latn' : 'ja'}
                      >
                        {pair.last}
                      </span>
                      {pair.last !== '-' ? (
                        <CopyButton
                          value={pair.last}
                          ariaLabel={t.copyCellAria(title, row.label, t.colSurname, pair.last)}
                          copiedText={t.copied}
                          failedText={t.copyFailed}
                          variant="cell"
                        />
                      ) : null}
                    </div>
                  </td>
                  <td className="value-cell" data-col={t.colGiven}>
                    <div className="cell-inner">
                      <span
                        className={`cell-value${pair.first === '-' ? ' is-empty' : ''}`}
                        lang={row.key === 'romaji' ? 'ja-Latn' : 'ja'}
                      >
                        {pair.first}
                      </span>
                      {pair.first !== '-' ? (
                        <CopyButton
                          value={pair.first}
                          ariaLabel={t.copyCellAria(title, row.label, t.colGiven, pair.first)}
                          copiedText={t.copied}
                          failedText={t.copyFailed}
                          variant="cell"
                        />
                      ) : null}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {fallbackChars.length > 0 ? (
        <p className="plate-footnote" role="note">
          {t.fallbackNote(fallbackChars)}
        </p>
      ) : null}
    </section>
  );
}
