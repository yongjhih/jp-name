import { useEffect, useMemo, useState } from 'react';
import { CopyButton, copyTextToClipboard } from './components/CopyButton.tsx';
import {
  AnnualSealStamp,
  CheckIcon,
  ChevronIcon,
  ClearIcon,
  CrosshairMark,
  LinkIcon,
  MoonIcon,
  SunIcon,
} from './components/Icons.tsx';
import { ReadingPlate, type RowKey } from './components/ReadingPlate.tsx';
import { convertChineseName } from './core/converter.ts';
import {
  splitChineseName,
  splitChineseNameAt,
  type SplitMethod,
} from './core/splitName.ts';
import type { WidthMode } from './core/types.ts';
import {
  detectInitialLocale,
  LOCALE_OPTIONS,
  TRANSLATIONS,
  type Locale,
} from './i18n/translations.ts';

type ThemeMode = 'light' | 'dark';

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

function detectInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  const attr = document.documentElement.dataset.theme;
  if (attr === 'dark' || attr === 'light') return attr;
  try {
    const saved = window.localStorage.getItem('jp-name-theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage errors
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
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
  const [locale, setLocale] = useState<Locale>(() => detectInitialLocale());
  const [theme, setTheme] = useState<ThemeMode>(() => detectInitialTheme());
  const [fullInput, setFullInput] = useState(initial.fullInput);
  const [lastName, setLastName] = useState(initial.lastName);
  const [firstName, setFirstName] = useState(initial.firstName);
  const [manualSplit, setManualSplit] = useState(initial.manualSplit);
  const [splitMethod, setSplitMethod] = useState<SplitMethod>(initial.splitMethod);
  const [widthMode, setWidthMode] = useState<WidthMode>(initial.width);
  const [activeRow, setActiveRow] = useState<RowKey | null>(null);
  const [shareState, setShareState] = useState<'idle' | 'copied'>('idle');

  const t = TRANSLATIONS[locale];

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
    if (typeof document === 'undefined') return;
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem('jp-name-theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = locale;
    document.title = t.docTitle;
    try {
      window.localStorage.setItem('jp-name-locale', locale);
    } catch {
      // Ignore storage errors
    }
  }, [locale, t.docTitle]);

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
    const url = new URL(window.location.href);
    url.searchParams.set('lang', locale);
    const ok = await copyTextToClipboard(url.toString());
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
      ? t.splitAutoCompound
      : splitMethod === 'manual' || splitMethod === 'space'
        ? t.splitManual
        : t.splitAuto;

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
            <span>{t.brandSubtitle}</span>
          </h1>
        </div>

        <div className="top-controls" role="toolbar" aria-label={t.widthGroupLabel}>
          <div className="width-toggle" role="group" aria-label={t.widthGroupLabel}>
            <button
              type="button"
              className={`seg-btn${widthMode === 'full' ? ' is-active' : ''}`}
              aria-pressed={widthMode === 'full'}
              onClick={() => setWidthMode('full')}
            >
              {t.widthFull}
            </button>
            <button
              type="button"
              className={`seg-btn${widthMode === 'half' ? ' is-active' : ''}`}
              aria-pressed={widthMode === 'half'}
              onClick={() => setWidthMode('half')}
            >
              {t.widthHalf}
            </button>
          </div>

          <button
            type="button"
            className="toolbar-btn"
            onClick={handleShareUrl}
          >
            {shareState === 'copied' ? <CheckIcon /> : <LinkIcon />}
            <span>{shareState === 'copied' ? t.shareCopied : t.shareUrl}</span>
          </button>

          <select
            className="lang-select"
            value={locale}
            onChange={(e) => setLocale(e.target.value as Locale)}
            aria-label={t.langLabel}
          >
            {LOCALE_OPTIONS.map((opt) => (
              <option key={opt.code} value={opt.code}>
                {opt.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="icon-toolbar-btn"
            onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            aria-label={theme === 'dark' ? t.themeToLight : t.themeToDark}
            title={theme === 'dark' ? t.themeToLight : t.themeToDark}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </header>

      <main className="main-content">
        <section className="input-strip" aria-label={t.inputSectionLabel}>
          <div className="input-cell input-cell--full">
            <div className="preset-head">
              <label htmlFor="fullname-input" className="field-label">
                {t.fullNameLabel}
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
              placeholder={t.fullNamePlaceholder}
              autoComplete="name"
              spellCheck={false}
            />

            {compactChars.length >= 2 ? (
              <div className="split-picker" role="group" aria-label={t.splitPickerGroupAria}>
                <span className="split-picker-label">{t.splitPickerLabel}</span>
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
                          aria-label={t.splitBoundaryAria(
                            compactChars.slice(0, idx + 1).join(''),
                            compactChars.slice(idx + 1).join(''),
                          )}
                          title={t.splitBoundaryTitle}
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
                    {t.resetAutoSplit}
                  </button>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className="input-cell input-cell--manual">
            <span className="field-label">{t.manualSectionLabel}</span>
            <div className="manual-pair">
              <div className="manual-field">
                <label htmlFor="surname-input" className="mini-label">
                  {t.surnameShort}
                </label>
                <input
                  id="surname-input"
                  type="text"
                  className="name-input name-input--sub"
                  value={lastName}
                  onChange={(e) => handleManualLastChange(e.target.value)}
                  placeholder={t.surnamePlaceholder}
                  autoComplete="family-name"
                  spellCheck={false}
                />
              </div>
              <div className="manual-field">
                <label htmlFor="given-input" className="mini-label">
                  {t.givenShort}
                </label>
                <input
                  id="given-input"
                  type="text"
                  className="name-input name-input--sub"
                  value={firstName}
                  onChange={(e) => handleManualFirstChange(e.target.value)}
                  placeholder={t.givenPlaceholder}
                  autoComplete="given-name"
                  spellCheck={false}
                />
              </div>
            </div>
          </div>

          <div className="input-cell input-cell--presets">
            <div className="preset-head">
              <span className="field-label">{t.presetsLabel}</span>
              {result.hasInput ? (
                <button
                  type="button"
                  className="clear-link"
                  onClick={handleClear}
                >
                  <ClearIcon />
                  <span>{t.clear}</span>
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
          aria-label={t.resultsAria}
        >
          <span className="junction-mark junction-mark--top" aria-hidden="true">
            <CrosshairMark active={activeRow !== null} />
          </span>

          <ReadingPlate
            title={t.mandarinTitle}
            subtitle={t.mandarinSubtitle}
            plateCode={t.mandarinCode}
            reading={result.mandarin}
            hasInput={result.hasInput}
            activeRow={activeRow}
            onRowFocus={setActiveRow}
            t={t}
          />

          <ReadingPlate
            title={t.onyomiTitle}
            subtitle={t.onyomiSubtitle}
            plateCode={t.onyomiCode}
            reading={result.onyomi}
            hasInput={result.hasInput}
            activeRow={activeRow}
            onRowFocus={setActiveRow}
            fallbackChars={result.onyomiFallbackChars}
            t={t}
          />

          <span
            className="junction-mark junction-mark--bottom"
            aria-hidden="true"
          >
            <CrosshairMark active={activeRow !== null} />
          </span>
        </section>

        <details className="dev-disclosure">
          <summary className="dev-summary">
            <span className="dev-summary-left">
              <ChevronIcon className="dev-chevron" />
              <span>{t.devToggleLabel}</span>
            </span>
            <span className="dev-summary-hint">{t.devToggleHint}</span>
          </summary>

          <section className="ecosystem-strip" aria-label={t.devToggleLabel}>
            <div className="eco-cell">
              <h2 className="eco-title">{t.cliTitle}</h2>
              <p className="eco-desc">{t.cliDesc}</p>
              <div className="code-row">
                <code>jp-name 歐陽國榮 --format markdown</code>
                <CopyButton
                  value="jp-name 歐陽國榮 --format markdown"
                  ariaLabel={t.cliCopyAria}
                  copiedText={t.copied}
                  failedText={t.copyFailed}
                  variant="inline"
                />
              </div>
            </div>

            <div className="eco-cell">
              <h2 className="eco-title">{t.dockerTitle}</h2>
              <p className="eco-desc">{t.dockerDesc}</p>
              <div className="code-row">
                <code>./docker-wrapper 林明軒 --json</code>
                <CopyButton
                  value="./docker-wrapper 林明軒 --json"
                  ariaLabel={t.dockerCopyAria}
                  copiedText={t.copied}
                  failedText={t.copyFailed}
                  variant="inline"
                />
              </div>
            </div>

            <div className="eco-cell">
              <h2 className="eco-title">{t.skillTitle}</h2>
              <p className="eco-desc">{t.skillDesc}</p>
              <div className="code-row">
                <code>skills/jp-name/SKILL.md</code>
                <CopyButton
                  value="skills/jp-name/SKILL.md"
                  ariaLabel={t.skillCopyAria}
                  copiedText={t.copied}
                  failedText={t.copyFailed}
                  variant="inline"
                />
              </div>
            </div>
          </section>
        </details>
      </main>

      <footer className="sheet-footer">
        <div className="footer-meta">
          <span>{t.footerOffline}</span>
          <span className="footer-sep" aria-hidden="true">
            ·
          </span>
          <span>{t.footerUrlHint}</span>
        </div>
        <div className="footer-stamp-wrap">
          <AnnualSealStamp />
        </div>
      </footer>
    </div>
  );
}
export default App;
