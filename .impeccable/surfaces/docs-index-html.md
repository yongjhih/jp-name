---
version: 1
slug: "docs-index-html"
primary_target: "docs/index.html"
related_targets: ["src/App.tsx"]
---

# Surface Brief: jp-name Web Converter (`/docs`)

## Scope & Mode

- **Surface**: Primary single-page Chinese-to-Japanese name converter built with Vite + React + TypeScript and deployed to GitHub Pages (`/docs`).
- **Visitor Mode**: `operate` (code-led).

## Audience, Job & Constraints

- **Audience**: Chinese-speaking travelers, shoppers, and residents filling out Japanese hotel/restaurant/membership forms, plus developers referencing the CLI/Docker/Skill ecosystem.
- **Job**: Enter surname (`姓`) and given name (`名`), compare `國語式音讀` and `日文漢字音讀` side by side across all four rows (`日文漢字`, `平假名（ひらがな）`, `片假名（カタカナ）`, `日文羅馬字（ローマ字）`), switch full-width (`全形`) / half-width (`半形`), play Japanese TTS pronunciation, copy individual cells or combined full names, and share via URL parameters.
- **Constraints**: 100% client-side/offline, relative asset base `./` for GitHub Pages `/docs`, WCAG AA contrast, responsive stacked layout on mobile, shares the exact same TypeScript conversion engine as `bin/jp-name`.

## Direction contract

- **THESIS**: Present dual-reading Chinese-to-Japanese name conversion as one continuous uncoated annual plate sheet divided by 1px registration hairlines, refusing generic rounded SaaS cards and washed-out gray utility boxes.
- **OWN-WORLD**: Uncoated near-white ground (`#F5F4F6`) drifting subtly from warm (`#FAF6F5`) to cool (`#EEF3EF`), deep graphite ink (`#16181A`), 1px `#C9C7C4` hairline grid, registration crosshairs (`+`) at plate junctions, periwinkle seal accent (`#DCDDF3`), sharp 0px-radius inverted `#16181A` primary controls and 1px outline secondary controls, grotesque CJK/Latin typography paired with tracked uppercase monospace tokens and tabular Romaji.
- **STORY**: Visitors immediately see the `姓` / `名` input strip and both `國語式音讀` and `日文漢字音讀` four-row tables side by side, trust the precision of every Kana and Romaji cell, and copy, pronounce, toggle width, or share in one click.
- **FIRST VIEWPORT**: 64px sticky mono token header with brand mark, full-width/half-width toggle, and share link button; 116px hairline-divided 3-column input strip (`姓`, `名`, quick presets); below, two equal side-by-side plates separated by a 1px vertical rule with crosshair corner marks, each holding the four-row semantic table (`日文漢字`, `平假名（ひらがな）`, `片假名（カタカナ）`, `日文羅馬字（ローマ字）`) plus TTS and copy-full-name actions. Below the fold: concise CLI / Docker / DevContainer / Agent Skill usage reference in the same hairline grid.
- **FORM**: Design Annual Plate Section (`design-annual-s-plate-section`), chosen competitive challenger from the roll, `seed:c7c4e2c7fd9234c7`.
- **FINISH**: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
