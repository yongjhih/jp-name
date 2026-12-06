---
name: jp-name
description: Uncoated design-annual plate system for side-by-side Chinese-to-Japanese name conversion.
colors:
  ink: "#16181a"
  seal: "#dcddf3"
  ground: "#f5f4f6"
  ground-warm: "#faf6f5"
  ground-cool: "#eef3ef"
  ink-muted: "#52555a"
  ink-subtle: "#686b70"
  hairline: "#c9c7c4"
  hairline-soft: "#dedcd9"
  dark-ground: "#141618"
  dark-ink: "#ecebe8"
  dark-hairline: "#33363a"
  dark-seal: "#2f3254"
  dark-seal-ink: "#e4e5fb"
typography:
  display:
    fontFamily: "Archivo, Noto Sans TC, Noto Sans JP, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(26px, 2.6vw, 34px)"
    fontWeight: 500
    lineHeight: 1.25
  headline:
    fontFamily: "Archivo, Noto Sans TC, Noto Sans JP, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(22px, 2vw, 28px)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Archivo, Noto Sans TC, Noto Sans JP, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(19px, 1.55vw, 23px)"
    fontWeight: 500
    lineHeight: 1.3
  body:
    fontFamily: "Archivo, Noto Sans TC, Noto Sans JP, system-ui, -apple-system, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Roboto Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "11px"
    fontWeight: 500
    letterSpacing: "0.14em"
  romaji:
    fontFamily: "Roboto Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "clamp(16px, 1.35vw, 20px)"
    fontWeight: 500
    letterSpacing: "0.05em"
rounded:
  none: "0px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "20px"
  lg: "28px"
  xl: "44px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.none}"
    padding: "8px 14px"
    height: "36px"
  button-secondary:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "8px 14px"
    height: "36px"
  seal-tag:
    backgroundColor: "{colors.seal}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "5px 9px"
---

# Design System: jp-name

## Overview

**Creative North Star: "The Uncoated Annual Plate Sheet"**

jp-name treats Chinese-to-Japanese name conversion as a single continuous uncoated paper plate sheet divided by 1px registration hairlines. Rather than wrapping forms and outputs in rounded SaaS cards or drop-shadowed panels, every functional zone—header controls, full-name input with manual boundary controls, side-by-side Mandarin and On'yomi reading tables, and CLI/Docker/Skill references—sits flush on the same architectural grid.

Color is deliberately restrained to deep graphite ink on near-white uncoated stock that drifts subtly from warm to cool across the sheet, paired with a single periwinkle seal accent reserved for active selection, reading badges, and copy confirmation. Precision registration target reticles mark the vertical junction between the two reading plates and rotate cleanly when synchronized rows highlight across both tables.

**Key Characteristics:**
- Continuous uncoated near-white sheet with subtle paper grain and edge temperature drift
- Strict 1px hairline grid with zero rounded corners (`0px`) and zero drop shadows
- Crisp inverted `#16181a` / `#f5f4f6` primary controls and 1px outline secondary controls
- Single periwinkle seal accent (`#dcddf3`) for reading badges, selected presets, synchronized row washes, and the rotating letterpress footer stamp
- Paired grotesque CJK/Latin typography (`Archivo`, `Noto Sans TC`, `Noto Sans JP`) with tracked uppercase `Roboto Mono` tokens and tabular Romaji

## Colors

An uncoated print palette built from warm-to-cool near-white stock, deep graphite ink, 1px archival hairlines, and one periwinkle seal accent.

### Primary
- **Graphite Ink** (`#16181a`): Primary text, active toggle fills, 1px primary button borders, focused input underlines, and hover inversions. Never pure black.
- **Periwinkle Seal** (`#dcddf3`): Reading badges (`MANDARIN`, `ON'YOMI`), selected preset highlight, auto-detected surname tokens, copied confirmation state, synchronized cross-plate row wash (`rgba(220, 221, 243, 0.42)`), and the circular footer stamp.

### Neutral
- **Uncoated Neutral Ground** (`#f5f4f6`): Base sheet background, sticky header fill, and cell copy button surface.
- **Warm Edge Drift** (`#faf6f5`): Subtle top-left radial tint across the sheet.
- **Cool Edge Drift** (`#eef3ef`): Subtle bottom-right radial tint across the sheet.
- **Muted Graphite** (`#52555a`): Table row labels, mono field labels, subtitles, and footer metadata (≥ 6.5:1 contrast on ground).
- **Subtle Graphite** (`#686b70`): Input placeholders, empty `-` table cells, and resting registration reticles.
- **Archival Hairline** (`#c9c7c4`): 1px structural borders dividing header, input strip, twin plates, and ecosystem columns.
- **Soft Hairline** (`#dedcd9`): 1px interior table row rules and inline command dividers.

### Dark Theme (`[data-theme="dark"]`)
- **Charcoal Stock Ground** (`#141618`, drifting warm `#1a1718` to cool `#131817`): Uncoated dark archival ground without blue-black slate tint.
- **Off-White Ink** (`#ecebe8`) & **Muted Ink** (`#a3a6ab`): High-contrast primary and secondary text.
- **Dark Hairline** (`#33363a`) & **Dark Soft Hairline** (`#25282c`): 1px structural grid rules.
- **Dark Periwinkle Seal** (`#2f3254` with `#e4e5fb` seal ink): Preserves the single-accent seal identity at WCAG AAA contrast on dark stock.

### Named Rules
**The One Seal Rule.** Periwinkle (`#dcddf3`) is the only chromatic accent on the sheet; it marks active state, reading identity, and copy confirmation while all structural chrome stays in graphite ink and hairlines.

## Typography

**Display & Body Font:** `Archivo`, `Noto Sans TC`, `Noto Sans JP` (with `system-ui, -apple-system, sans-serif` fallback)
**Label & Romaji Font:** `Roboto Mono` (with `ui-monospace, SFMono-Regular, Menlo, monospace` fallback)

**Character:** Unadorned neo-grotesque clarity without italics, letting CJK characters, Hiragana, and Katakana read at full legibility while tracked monospace handles structural metadata and tabular Romaji.

### Hierarchy
- **Display** (500, `clamp(26px, 2.6vw, 34px)`, 1.25): Full-name Chinese input field.
- **Headline** (500, `clamp(22px, 2vw, 28px)`, 1.2, `-0.015em`): Side-by-side plate headings (`國語式音讀`, `日文漢字音讀`).
- **Title** (500, `clamp(19px, 1.55vw, 23px)`, 1.3): Converted Kanji, Hiragana, and Katakana table cell values.
- **Romaji** (500, `clamp(16px, 1.35vw, 20px)`, `0.05em`, `tabular-nums`): Monospace Hepburn Romaji table values.
- **Body** (400, `13px–14px`, 1.5): Row labels, plate subtitles, and ecosystem descriptions (`max-width: 44ch`).
- **Label** (500, `11px`, `0.14em` uppercase): Monospace field labels, table column headers, and reading badges.

### Named Rules
**The No-Kicker Rule.** Headings (`國語式音讀`, `日文漢字音讀`, `CLI 指令列`) stand directly without eyebrow or kicker labels above them.

## Layout

The page is one full-width fluid sheet (`min-height: 100dvh`, `overflow-x: clip`) divided by 1px vertical and horizontal hairlines with `clamp(20px, 3vw, 44px)` horizontal cell padding:
- **Top bar**: 64px sticky opaque header containing brand mark, full-width/half-width toggle, and share button.
- **Input strip**: 3-column desktop grid (`1.35fr / 1fr / 1.05fr`) collapsing to 2 columns at `≤ 1024px` and 1 column at `≤ 600px`, every track using `minmax(0, 1fr)` and `min-width: 0`.
- **Twin plates**: 2 equal columns (`repeat(2, minmax(0, 1fr))`) separated by a 1px hairline with top/bottom registration reticles, stacking to 1 column at `≤ 1024px`. Each table uses fixed column widths (`28% / 25% / 47%`) on desktop and transforms via `@container (width < 460px)` and `@media (max-width: 600px)` into a stacked mobile list with `data-col` labels.
- **Ecosystem strip & footer**: 3-column hairline strip collapsing to 1 column at `≤ 1024px`, anchored directly above the footer metadata and circular stamp with no empty vertical void.

## Elevation & Depth

This system uses zero drop shadows (`box-shadow: none`) and zero frosted glass (`backdrop-filter: none`). Spatial separation is conveyed exclusively by 1px `#c9c7c4` hairlines, subtle uncoated paper grain (`feTurbulence` at `0.032` opacity), and subtle warm-to-cool ground temperature drift.

### Named Rules
**The Opaque Paper Rule.** Sticky bars and controls sit on opaque uncoated ground (`#f5f4f6`), never translucent glass or blur.

## Shapes

Strict architectural geometry: every button, toggle, input, preset chip, and code container uses sharp square corners (`0px` radius). The sole circular forms are the precision registration reticles (`+` with centered circle) and the rotating letterpress footer seal (`84px` SVG `textPath` stamp).

## Components

### Buttons & Segmented Toggle
- **Shape:** Sharp rectangle (`0px` radius).
- **Primary / Active:** Filled Graphite Ink (`#16181a`) with Uncoated Ground (`#f5f4f6`) text, `8px 14px` padding, `36px` min-height.
- **Secondary / Inactive:** Transparent fill with `1px solid #16181a` (or `#c9c7c4` for inline/table actions), inverting to `#16181a` background and `#f5f4f6` text on `:hover` in `0.1s ease`.
- **Copy Button:** `28px × 28px` minimum target; quiet `0.48` resting opacity on desktop cells rising to `1` on hover/focus/copied, and `1` at rest on narrow/touch viewports. Swaps icon to checkmark with `#dcddf3` fill and external `role="status"` live announcement on copy.

### Inputs & Manual Split Picker
- **Style:** Transparent background, bottom-only `1px solid #c9c7c4` underline, `0px` radius, `caret-color: #16181a`.
- **Focus:** `2px solid #16181a` bottom underline; keyboard focus rings use `2px solid #16181a` with `2px` offset.
- **Split Picker:** Inline character tokens with `#dcddf3` wash on detected surname characters and clickable `24px × 26px` `|` divider buttons (`#16181a` filled when active) for one-click manual surname/given-name boundary override.

### Navigation (Sticky Top Bar)
- Opaque `#f5f4f6` surface, `64px` minimum height, `1px solid #c9c7c4` bottom border, wrapping cleanly on 390px mobile viewports.

### Reading Plates & Synchronized Row Crosshair
- Side-by-side semantic `<table>` containers with `<thead>` (`欄位`, `姓`, `名`) and four `<tbody>` rows (`日文漢字`, `平假名（ひらがな）`, `片假名（カタカナ）`, `日文羅馬字（ローマ字）`). Hovering or focusing any row washes that row across both plates in `rgba(220, 221, 243, 0.42)` and rotates the center junction target reticles 90 degrees (`0.25s cubic-bezier(0.19, 1, 0.22, 1)`).

## Do's and Don'ts

### Do:
- **Do** preserve the continuous 1px `#c9c7c4` hairline grid and `0px` square geometry across every new section or control.
- **Do** keep `minmax(0, 1fr)` and `min-width: 0` on all grid tracks and flex children so 390px mobile viewports never clip horizontally.
- **Do** theme browser surfaces (`::selection`, `caret-color`, `:focus-visible`, scrollbars) from `#dcddf3` and `#16181a`.

### Don't:
- **Don't** introduce rounded cards, drop shadows, or `backdrop-filter` blur onto the uncoated paper sheet.
- **Don't** add eyebrow/kicker labels above headings or decorative section numbers (`01 / 02 / 03`).
- **Don't** hide copy controls completely (`opacity: 0`) on mobile or touch screens.
