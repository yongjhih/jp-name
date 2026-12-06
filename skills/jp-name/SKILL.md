---
name: jp-name
description: Convert a Chinese surname (姓) and given name (名) into Japanese Kanji (日文漢字), Hiragana (平假名), Katakana (片假名, full-width or half-width), and Romaji (日文羅馬字) with both 國語式音讀 (Mandarin phonetic reading) and 日文漢字音讀 (Japanese Kanji On'yomi) side by side. Use when the user asks to translate or transliterate a Chinese name into Japanese for travel bookings, hotels, restaurants, memberships, or forms.
---

# jp-name Skill

Convert Chinese names (`姓` and `名`) offline into standard Japanese form fields across both **國語式音讀** (Mandarin phonetic reading) and **日文漢字音讀** (Japanese Kanji On'yomi).

## Quick Invocation

### 1. Local Node.js CLI

```bash
# Auto-detect single & compound surnames from full name
./bin/jp-name 林明軒
./bin/jp-name 歐陽國榮 --markdown

# Manual split via space or --split <index>
./bin/jp-name 林王 美惠 --markdown
./bin/jp-name 林王美惠 --split 2 --json

# Half-width Katakana (半形片假名)
./bin/jp-name 陳怡君 --half --markdown

# Filter to one reading system
./bin/jp-name 歐陽國榮 --reading mandarin --markdown
```

If `dist/cli.mjs` has not been built yet, build it once:

```bash
npm run build:cli
```

### 2. Docker Wrapper (No local Node.js required)

```bash
./docker-wrapper 林 明軒 --markdown
./docker-wrapper 陳 怡君 --half --json
```

### 3. Programmatic TypeScript / JavaScript API

```ts
import { convertChineseName } from './src/core/converter.ts';

const result = convertChineseName('林', '明軒', { width: 'full' });
console.log(result.mandarin.katakana); // { last: 'リン', first: 'ミンシュエン' }
console.log(result.onyomi.katakana);   // { last: 'リン', first: 'メイケン' }
```

## Output Schema

Each reading (`mandarin` and `onyomi`) returns:

- `kanji`: `{ last, first }` — Japanese Shinjitai Kanji (`日文漢字`)
- `hiragana`: `{ last, first }` — Hiragana (`平假名（ひらがな）`)
- `katakana`: `{ last, first }` — Full-width or half-width Katakana (`片假名（カタカナ）`)
- `romaji`: `{ last, first }` — Hepburn Romaji (`日文羅馬字（ローマ字）`)

If any Kanji character is absent from the On'yomi dictionary, `onyomiFallbackChars` lists it and the engine falls back to `國語式音讀` for that character.
