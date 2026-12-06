import { useEffect, useMemo, useState } from 'react';
import { CopyButton, copyTextToClipboard } from './components/CopyButton.tsx';
import {
  AnnualSealStamp,
  CheckIcon,
  ClearIcon,
  CrosshairMark,
  LinkIcon,
} from './components/Icons.tsx';
import { ReadingPlate, type RowKey } from './components/ReadingPlate.tsx';
import { convertChineseName } from './core/converter.ts';
import {
  splitChineseName,
  splitChineseNameAt,
  type SplitMethod,
} from './core/splitName.ts';
import type { WidthMode } from './core/types.ts';

interface Preset {
  full: string;
}

const PRESETS: Preset[] = [
  { full: '林明軒' },
  { full: '陳怡君' },
  { full: '張志豪' },
  { full: '歐陽國榮' },
  { full: '張簡詩涵' },
];

interface InitialNameState {
  fullInput: string;
  lastName: string;
  firstName: string;
  manualSplit: boolean;
  splitMethod: SplitMethod;
  width: WidthMode;
}

function readInitialState(): InitialNameState {
  if (typeof window === 'undefined') {
    return {
      fullInput: '',
      lastName: '',
      firstName: '',
      manualSplit: false,
      splitMethod: 'empty',
      width: 'full',
    };
  }

  const params = new URLSearchParams(window.location.search);
  const width: WidthMode = params.get('width') === 'half' ? 'half' : 'full';
  const nameParam = params.get('name');
  const lastParam = params.get('last') ?? params.get('surname');
  const firstParam = params.get('first') ?? params.get('given');

  if (lastParam !== null || firstParam !== null) {
    const last = (lastParam ?? '').trim();
    const first = (firstParam ?? '').trim();
    const full = `${last}${first}`;
    const auto = splitChineseName(full);
    const isManual = auto.last !== last || auto.first !== first;
    return {
      fullInput: full,
      lastName: last,
      firstName: first,
      manualSplit: isManual,
      splitMethod: isManual ? 'manual' : auto.method,
      width,
    };
  }

  if (nameParam) {
    const split = splitChineseName(nameParam);
    return {
      fullInput: nameParam,
      lastName: split.last,
      firstName: split.first,
      manualSplit: false,
      splitMethod: split.method,
      width,
    };
  }

  return {
    fullInput: '',
    lastName: '',
    firstName: '',
    manualSplit: false,
    splitMethod: 'empty',
    width,
  };
}

export function App() {
  const initial = useMemo(() => readInitialState(), []);
  const [fullInput, setFullInput] = useState(initial.fullInput);
  const [lastName, setLastName] = useState(initial.lastName);
  const [firstName, setFirstName] = useState(initial.firstName);
  const [manualSplit, setManualSplit] = useState(initial.manualSplit);
  const [splitMethod, setSplitMethod] = useState<SplitMethod>(initial.splitMethod);
  const [widthMode, setWidthMode] = useState<WidthMode>(initial.width);
  const [activeRow, setActiveRow] = useState<RowKey | null>(null);
  const [shareState, setShareState] = useState<'idle' | 'copied'>('idle');

  const compactChars = useMemo(
    () => Array.from(`${lastName}${firstName}`.replace(/[\s　]+/g, '')),
    [lastName, firstName],
  );
  const currentSplitIndex = Array.from(lastName).length;

  const result = useMemo(
    () => convertChineseName(lastName, firstName, { width: widthMode }),
    [lastName, firstName, widthMode],
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.delete('name');
    if (lastName.trim()) {
      url.searchParams.set('last', lastName.trim());
    } else {
      url.searchParams.delete('last');
    }
    if (firstName.trim()) {
      url.searchParams.set('first', firstName.trim());
    } else {
      url.searchParams.delete('first');
    }
    if (widthMode === 'half') {
      url.searchParams.set('width', 'half');
    } else {
      url.searchParams.delete('width');
    }
    window.history.replaceState(null, '', url.toString());
  }, [lastName, firstName, widthMode]);

  function handleFullNameChange(value: string) {
    setFullInput(value);
    const split = splitChineseName(value);
    setLastName(split.last);
    setFirstName(split.first);
    setManualSplit(split.method === 'space');
    setSplitMethod(split.method);
  }

  function handleManualBoundary(index: number) {
    const combined = `${lastName}${firstName}`;
    const next = splitChineseNameAt(combined, index);
    setLastName(next.last);
    setFirstName(next.first);
    setFullInput(`${next.last}${next.first}`);
    setManualSplit(true);
    setSplitMethod('manual');
  }

  function handleManualLastChange(value: string) {
    setLastName(value);
    setFullInput(`${value}${firstName}`);
    setManualSplit(true);
    setSplitMethod('manual');
  }

  function handleManualFirstChange(value: string) {
    setFirstName(value);
    setFullInput(`${lastName}${value}`);
    setManualSplit(true);
    setSplitMethod('manual');
  }

  function handleResetAutoSplit() {
    const compact = `${lastName}${firstName}`.replace(/[\s　]+/g, '');
    const split = splitChineseName(compact);
    setFullInput(compact);
    setLastName(split.last);
    setFirstName(split.first);
    setManualSplit(false);
    setSplitMethod(split.method);
  }

  async function handleShareUrl() {
    const ok = await copyTextToClipboard(window.location.href);
    if (ok) {
      setShareState('copied');
      window.setTimeout(() => setShareState('idle'), 1800);
    }
  }

  function handleClear() {
    setFullInput('');
    setLastName('');
    setFirstName('');
    setManualSplit(false);
    setSplitMethod('empty');
  }

  const splitBadgeText =
    splitMethod === 'compound'
      ? '自動偵測複姓'
      : splitMethod === 'manual' || splitMethod === 'space'
        ? '手動分隔'
        : '自動偵測';

  return (
    <div className="sheet">
      <header className="top-bar">
        <div className="brand-group">
          <CrosshairMark />
          <h1 className="brand-title">
            <span className="brand-code">JP-NAME</span>
            <span className="brand-sep" aria-hidden="true">
              /
            </span>
            <span>中文姓名轉日文姓名</span>
          </h1>
        </div>

        <div className="top-controls" role="toolbar" aria-label="格式與分享控制">
          <div className="width-toggle" role="group" aria-label="片假名寬度">
            <button
              type="button"
              className={`seg-btn${widthMode === 'full' ? ' is-active' : ''}`}
              aria-pressed={widthMode === 'full'}
              onClick={() => setWidthMode('full')}
            >
              全形
            </button>
            <button
              type="button"
              className={`seg-btn${widthMode === 'half' ? ' is-active' : ''}`}
              aria-pressed={widthMode === 'half'}
              onClick={() => setWidthMode('half')}
            >
              半形
            </button>
          </div>

          <button
            type="button"
            className="toolbar-btn"
            onClick={handleShareUrl}
          >
            {shareState === 'copied' ? <CheckIcon /> : <LinkIcon />}
            <span>{shareState === 'copied' ? '已複製連結' : '分享連結'}</span>
          </button>
        </div>
      </header>

      <main className="main-content">
        <section className="input-strip" aria-label="輸入中文姓名與分隔設定">
          <div className="input-cell input-cell--full">
            <div className="preset-head">
              <label htmlFor="fullname-input" className="field-label">
                中文全名 / FULL NAME（自動偵測姓氏）
              </label>
              {result.hasInput ? (
                <span className={`split-badge${manualSplit ? ' is-manual' : ''}`}>
                  {splitBadgeText}
                </span>
              ) : null}
            </div>
            <input
              id="fullname-input"
              type="text"
              className="name-input"
              value={fullInput}
              onChange={(e) => handleFullNameChange(e.target.value)}
              placeholder="例如：林明軒、歐陽國榮"
              autoComplete="name"
              spellCheck={false}
            />

            {compactChars.length >= 2 ? (
              <div className="split-picker" role="group" aria-label="點擊字元間的分隔點手動調整姓氏與名字">
                <span className="split-picker-label">點擊調整分隔：</span>
                <div className="split-tokens">
                  {compactChars.map((ch, idx) => (
                    <span key={`${ch}-${idx}`} className="split-token-pair">
                      <span
                        className={`split-char${idx < currentSplitIndex ? ' is-last' : ' is-first'}`}
                      >
                        {ch}
                      </span>
                      {idx < compactChars.length - 1 ? (
                        <button
                          type="button"
                          className={`split-divider${currentSplitIndex === idx + 1 ? ' is-active' : ''}`}
                          onClick={() => handleManualBoundary(idx + 1)}
                          aria-pressed={currentSplitIndex === idx + 1}
                          aria-label={`在「${compactChars.slice(0, idx + 1).join('')}」與「${compactChars.slice(idx + 1).join('')}」之間分隔`}
                          title="點擊此處分隔姓與名"
                        >
                          |
                        </button>
                      ) : null}
                    </span>
                  ))}
                </div>
                {manualSplit ? (
                  <button
                    type="button"
                    className="reset-split-btn"
                    onClick={handleResetAutoSplit}
                  >
                    恢復自動
                  </button>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className="input-cell input-cell--manual">
            <span className="field-label">手動微調 / SURNAME &amp; GIVEN</span>
            <div className="manual-pair">
              <div className="manual-field">
                <label htmlFor="surname-input" className="mini-label">
                  姓
                </label>
                <input
                  id="surname-input"
                  type="text"
                  className="name-input name-input--sub"
                  value={lastName}
                  onChange={(e) => handleManualLastChange(e.target.value)}
                  placeholder="林"
                  autoComplete="family-name"
                  spellCheck={false}
                />
              </div>
              <div className="manual-field">
                <label htmlFor="given-input" className="mini-label">
                  名
                </label>
                <input
                  id="given-input"
                  type="text"
                  className="name-input name-input--sub"
                  value={firstName}
                  onChange={(e) => handleManualFirstChange(e.target.value)}
                  placeholder="明軒"
                  autoComplete="given-name"
                  spellCheck={false}
                />
              </div>
            </div>
          </div>

          <div className="input-cell input-cell--presets">
            <div className="preset-head">
              <span className="field-label">常用範例 / PRESETS</span>
              {result.hasInput ? (
                <button
                  type="button"
                  className="clear-link"
                  onClick={handleClear}
                >
                  <ClearIcon />
                  <span>清空</span>
                </button>
              ) : null}
            </div>
            <div className="preset-list">
              {PRESETS.map((preset) => {
                const isSelected = `${lastName}${firstName}` === preset.full;
                return (
                  <button
                    key={preset.full}
                    type="button"
                    className={`preset-btn${isSelected ? ' is-selected' : ''}`}
                    onClick={() => handleFullNameChange(preset.full)}
                  >
                    {preset.full}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section
          className="plates-grid"
          aria-label="日文姓名轉換對照結果"
        >
          <span className="junction-mark junction-mark--top" aria-hidden="true">
            <CrosshairMark active={activeRow !== null} />
          </span>

          <ReadingPlate
            title="國語式音讀"
            subtitle="依中文發音轉寫・日本訂房、訂餐廳、旅遊表單常用"
            plateCode="MANDARIN"
            reading={result.mandarin}
            hasInput={result.hasInput}
            activeRow={activeRow}
            onRowFocus={setActiveRow}
          />

          <ReadingPlate
            title="日文漢字音讀"
            subtitle="依日文漢字音読み・正式戶籍與日本會員註冊常見"
            plateCode="ON'YOMI"
            reading={result.onyomi}
            hasInput={result.hasInput}
            activeRow={activeRow}
            onRowFocus={setActiveRow}
            fallbackChars={result.onyomiFallbackChars}
          />

          <span
            className="junction-mark junction-mark--bottom"
            aria-hidden="true"
          >
            <CrosshairMark active={activeRow !== null} />
          </span>
        </section>

        <section className="ecosystem-strip" aria-label="CLI、Docker 與 Agent Skill 整合">
          <div className="eco-cell">
            <h2 className="eco-title">CLI 指令列</h2>
            <p className="eco-desc">
              與網頁版共用同一套離線轉換核心，支援自動偵測複姓與手動分隔、Markdown 與 JSON 輸出。
            </p>
            <div className="code-row">
              <code>jp-name 歐陽國榮 --format markdown</code>
              <CopyButton
                value="jp-name 歐陽國榮 --format markdown"
                ariaLabel="複製 CLI 指令"
                variant="inline"
              />
            </div>
          </div>

          <div className="eco-cell">
            <h2 className="eco-title">Docker Wrapper &amp; DevContainer</h2>
            <p className="eco-desc">
              免安裝本機 Node.js 直接以容器執行，並附完整 VS Code / GitHub Codespaces 設定。
            </p>
            <div className="code-row">
              <code>./docker-wrapper 林明軒 --json</code>
              <CopyButton
                value="./docker-wrapper 林明軒 --json"
                ariaLabel="複製 Docker Wrapper 指令"
                variant="inline"
              />
            </div>
          </div>

          <div className="eco-cell">
            <h2 className="eco-title">Agent Skill</h2>
            <p className="eco-desc">
              內建標準 SKILL.md 規範，讓 AI Agent 直接查詢或轉換中文姓名為日文假名與羅馬字。
            </p>
            <div className="code-row">
              <code>skills/jp-name/SKILL.md</code>
              <CopyButton
                value="skills/jp-name/SKILL.md"
                ariaLabel="複製 Skill 路徑"
                variant="inline"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="sheet-footer">
        <div className="footer-meta">
          <span>100% 離線運算・零外部 API・所有資料僅留存於本機瀏覽器</span>
          <span className="footer-sep" aria-hidden="true">
            ·
          </span>
          <span>支援 URL 參數 ?name=歐陽國榮 或 ?last=林&amp;first=明軒</span>
        </div>
        <div className="footer-stamp-wrap">
          <AnnualSealStamp />
        </div>
      </footer>
    </div>
  );
}
export default App;
