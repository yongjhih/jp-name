# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + TypeScript + React building static assets to `/docs` for GitHub Pages, sharing a TypeScript core conversion library with the Node.js CLI (`bin/jp-name`). Containerized and developer-ready via `.devcontainer`, `Dockerfile` + `docker-wrapper`, and an Agent Skill (`skills/jp-name/SKILL.md`).

## Users

Traditional Chinese and Chinese-speaking travelers, shoppers, and residents filling out Japanese hotel reservations, restaurant bookings, airline forms, memberships, and official Japanese web forms, as well as developers and AI agents invoking the converter via CLI or skill.

## Product Purpose

Convert a Chinese surname (`姓`) and given name (`名`) into Japanese name formats — Japanese Kanji (`日文漢字`), Hiragana (`平假名（ひらがな）`), Katakana (`片假名（カタカナ）`), and Romaji (`日文羅馬字（ローマ字）`) — displaying **國語式音讀** (Mandarin phonetic transliteration) and **日文漢字音讀** (Japanese Kanji On'yomi) side by side so users can immediately compare, verify, copy, pronounce, or share the exact form required by any Japanese service.

## Positioning

A zero-backend, deterministic, dual-reading (國語式音讀 + 日文漢字音讀 side by side) Chinese-to-Japanese name converter that ships both a fast static GitHub Pages web tool (`/docs`) and a unified CLI / Docker / DevContainer / Agent Skill ecosystem backed by the same conversion engine.

## Operating Context

- Users typically arrive with a specific Chinese name (surname + given name) while booking Japanese hotels/restaurants/services on mobile or desktop, needing immediate copy-ready full-width (`全形`) or half-width (`半形`) Kana and Romaji.
- Output always keeps surname (`姓`) and given name (`名`) clearly separated across the four standard Japanese form rows: `日文漢字`, `平假名（ひらがな）`, `片假名（カタカナ）`, and `日文羅馬字（ローマ字）`.
- Developers and AI agents run `jp-name` locally, inside `.devcontainer`, through `docker-wrapper`, or via `skills/jp-name/SKILL.md` with interactive, table, Markdown, or JSON output.

## Capabilities and Constraints

- **Dual reading side by side**: Always show both `國語式音讀` and `日文漢字音讀` simultaneously for immediate comparison.
- **Core fields**: Surname (`姓`) and Given Name (`名`) mapped to `日文漢字` (Traditional/Simplified to Japanese Shinjitai where applicable), `平假名（ひらがな）`, `片假名（カタカナ）`, and `日文羅馬字（ローマ字）`.
- **Web capabilities**: One-click copy per cell and per combined name, full-width / half-width (`全形` / `半形`) toggle for Katakana and Romaji, Japanese pronunciation playback via Web Speech API (`ja-JP`), and URL query parameter sharing (e.g. `?last=王&first=小明`).
- **CLI capabilities**: `bin/jp-name` supporting positional/flag arguments, interactive prompt mode, human-readable table, Markdown table, and JSON output.
- **Deployment & distribution**: Static GitHub Pages served from `/docs` (must work cleanly under a repository subpath like `/jp-name/` using relative base `./`).
- **Environment & agent support**: `.devcontainer/devcontainer.json`, `Dockerfile` + `docker-wrapper` script, and `skills/jp-name/SKILL.md`.
- **No backend / offline-capable**: All conversion dictionaries and rules run client-side in the browser and locally in Node.js with no external API calls.

## Evidence on Hand

- Clean repository `github.com/yongjhih/jp-name` with only `README.md`.
- No pre-existing branding, testimonials, or external datasets; conversion dictionaries (Traditional/Simplified to Japanese Kanji Shinjitai, Mandarin Pinyin/Bopomofo-to-Katakana phonetic mapping, and Japanese Kanji On'yomi readings) will be bundled locally.

## Product Principles

1. **Immediate utility first**: Typing a surname and given name produces side-by-side 國語式音讀 and 日文漢字音讀 results live with zero friction.
2. **Form-ready precision**: Keep `姓` and `名` distinctly copyable, support full-width and half-width formats, and clearly distinguish placeholder (`-`) states from converted values.
3. **Single source of truth**: Web UI (`/docs`), CLI, Docker wrapper, and Agent Skill all execute the exact same conversion engine.
4. **Honest offline determinism**: Never fabricate API claims or rely on third-party servers; handle uncommon characters transparently and gracefully.

## Accessibility & Inclusion

- Semantic HTML tables with proper `<th>` scopes for `姓` / `名` and row headers so screen readers announce each reading unambiguously.
- Full keyboard navigation, clear focus states, accessible copy feedback (`aria-live`), and responsive usability on both mobile phones (common when booking in Japan) and desktop browsers.
