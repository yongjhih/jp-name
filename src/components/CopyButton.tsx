import { useEffect, useRef, useState } from 'react';
import { CheckIcon, CopyIcon } from './Icons.tsx';

let lastAnnouncedMessage = '';

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (!text || text === '-') return false;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const previousFocus = document.activeElement as HTMLElement | null;
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
    document.body.append(field);
    field.select();
    try {
      return document.execCommand('copy');
    } finally {
      field.remove();
      previousFocus?.focus({ preventScroll: true });
    }
  }
}

interface CopyButtonProps {
  value: string;
  ariaLabel: string;
  label?: string;
  copiedText?: string;
  failedText?: string;
  variant?: 'cell' | 'toolbar' | 'inline';
  disabled?: boolean;
}

export function CopyButton({
  value,
  ariaLabel,
  label,
  copiedText = '已複製',
  failedText = '複製失敗',
  variant = 'cell',
  disabled = false,
}: CopyButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [announcement, setAnnouncement] = useState('');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const isDisabled = disabled || !value || value === '-';

  async function handleCopy() {
    if (isDisabled) return;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    const ok = await copyTextToClipboard(value);
    setStatus(ok ? 'copied' : 'failed');

    let msg = ok ? copiedText : failedText;
    if (msg === lastAnnouncedMessage) {
      msg += '\u00A0';
    }
    lastAnnouncedMessage = msg;
    setAnnouncement('');
    requestAnimationFrame(() => setAnnouncement(msg));

    timerRef.current = window.setTimeout(() => {
      setStatus('idle');
      setAnnouncement('');
    }, 1800);
  }

  return (
    <span className={`copy-wrap copy-wrap--${variant}`}>
      <button
        type="button"
        className={`copy-btn copy-btn--${variant}`}
        onClick={handleCopy}
        disabled={isDisabled}
        aria-label={label ? undefined : ariaLabel}
        data-copied={status === 'copied' ? '' : undefined}
        data-failed={status === 'failed' ? '' : undefined}
      >
        {status === 'copied' ? <CheckIcon /> : <CopyIcon />}
        {label ? (
          <span>{status === 'copied' ? copiedText : status === 'failed' ? failedText : label}</span>
        ) : null}
      </button>
      <span className="copy-tip" role="status">
        {announcement}
      </span>
    </span>
  );
}
