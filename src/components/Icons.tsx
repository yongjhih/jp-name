import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

export function CopyIcon(props: IconProps) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      {...props}
    >
      <rect x="5.5" y="5.5" width="8" height="8" />
      <path d="M10.5 5.5V2.5H2.5V10.5H5.5" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      {...props}
    >
      <path d="M3 8.5L6.5 12L13 4.5" />
    </svg>
  );
}

export function SpeakerIcon(props: IconProps) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      {...props}
    >
      <path d="M2.5 6H5.5L9 3V13L5.5 10H2.5V6Z" />
      <path d="M11.5 5.5C12.3 6.2 12.75 7.05 12.75 8C12.75 8.95 12.3 9.8 11.5 10.5" />
    </svg>
  );
}

export function LinkIcon(props: IconProps) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      {...props}
    >
      <path d="M6.5 9.5L9.5 6.5" />
      <path d="M8.5 4.5L10 3C11.1 1.9 12.9 1.9 14 3C15.1 4.1 15.1 5.9 14 7L12.5 8.5" />
      <path d="M7.5 11.5L6 13C4.9 14.1 3.1 14.1 2 13C0.9 11.9 0.9 10.1 2 9L3.5 7.5" />
    </svg>
  );
}

export function ClearIcon(props: IconProps) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="square"
      aria-hidden="true"
      {...props}
    >
      <path d="M4 4L12 12M12 4L4 12" />
    </svg>
  );
}

export function SunIcon(props: IconProps) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="square"
      aria-hidden="true"
      {...props}
    >
      <circle cx="8" cy="8" r="3" />
      <path d="M8 1.5V3M8 13V14.5M1.5 8H3M13 8H14.5M3.4 3.4L4.5 4.5M11.5 11.5L12.6 12.6M12.6 3.4L11.5 4.5M4.5 11.5L3.4 12.6" />
    </svg>
  );
}

export function MoonIcon(props: IconProps) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      {...props}
    >
      <path d="M13 9.8A5.5 5.5 0 0 1 6.2 3a5.5 5.5 0 1 0 6.8 6.8Z" />
    </svg>
  );
}

export function ChevronIcon(props: IconProps) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="square"
      aria-hidden="true"
      {...props}
    >
      <path d="M6 3.5L10.5 8L6 12.5" />
    </svg>
  );
}

export function CrosshairMark({ active = false }: { active?: boolean }) {
  return (
    <svg
      className={`crosshair-mark${active ? ' is-active' : ''}`}
      width="17"
      height="17"
      viewBox="0 0 17 17"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
    >
      <circle cx="8.5" cy="8.5" r="3.5" />
      <path d="M8.5 0V17M0 8.5H17" />
    </svg>
  );
}

export function AnnualSealStamp() {
  return (
    <svg
      className="annual-stamp"
      width="84"
      height="84"
      viewBox="0 0 100 100"
      aria-hidden="true"
    >
      <defs>
        <path
          id="jp-name-stamp-circle"
          d="M 50,50 m -34,0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0"
        />
      </defs>
      <circle cx="50" cy="50" r="46" fill="var(--seal)" />
      <circle
        cx="50"
        cy="50"
        r="45.5"
        fill="none"
        stroke="var(--seal-ink)"
        strokeOpacity="0.22"
        strokeWidth="1"
      />
      <text className="annual-stamp-ring" fill="var(--seal-ink)" fontSize="7.6" letterSpacing="2.1">
        <textPath href="#jp-name-stamp-circle">
          JP-NAME · MANDARIN · ONYOMI ·
        </textPath>
      </text>
      <text
        x="50"
        y="53"
        textAnchor="middle"
        fill="var(--seal-ink)"
        fontSize="11"
        fontFamily="var(--font-mono)"
        fontWeight="500"
      >
        漢字
      </text>
    </svg>
  );
}
