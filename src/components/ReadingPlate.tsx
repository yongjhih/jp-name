import { useState } from 'react';
import type { ReadingTable } from '../core/types.ts';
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
}

const ROWS: Array<{
  key: RowKey;
  label: string;
  isRomaji?: boolean;
}> = [
  { key: 'kanji', label: '日文漢字' },
  { key: 'hiragana', label: '平假名（ひらがな）' },
  { key: 'katakana', label: '片假名（カタカナ）' },
  { key: 'romaji', label: '日文羅馬字（ローマ字）', isRomaji: true },
];

export function ReadingPlate({
  title,
  subtitle,
  plateCode,
  reading,
  hasInput,
  activeRow,
  onRowFocus,
  fallbackChars = [],
}: ReadingPlateProps) {
  const [speaking, setSpeaking] = useState(false);
  const canSpeak =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    hasInput &&
    reading.fullHiragana !== '-';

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
            aria-label={`朗讀${title}日文發音`}
          >
            <SpeakerIcon />
            <span>{speaking ? '朗讀中' : '朗讀'}</span>
          </button>
          <CopyButton
            value={reading.fullKatakana}
            ariaLabel={`複製${title}完整片假名`}
            label="複製片假名"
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
                欄位
              </th>
              <th scope="col" className="col-last">
                姓
              </th>
              <th scope="col" className="col-first">
                名
              </th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => {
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
                  <td className="value-cell" data-col="姓">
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
                          ariaLabel={`複製${title}${row.label}姓氏：${pair.last}`}
                          variant="cell"
                        />
                      ) : null}
                    </div>
                  </td>
                  <td className="value-cell" data-col="名">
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
                          ariaLabel={`複製${title}${row.label}名字：${pair.first}`}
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
          備註：「{fallbackChars.join('、')}」未收錄於常用日文漢字音讀表，已自動以國語式音讀補齊。
        </p>
      ) : null}
    </section>
  );
}
