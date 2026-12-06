import { createInterface } from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { convertChineseName } from '../core/converter.ts';
import { fetchMoedictForChars, type MoedictEntry } from '../core/moedict.ts';
import {
  isLatinNameInput,
  splitChineseName,
  splitChineseNameAt,
} from '../core/splitName.ts';
import type { ConversionResult, ReadingTable, WidthMode } from '../core/types.ts';

type OutputFormat = 'table' | 'markdown' | 'json';
type ReadingFilter = 'both' | 'mandarin' | 'onyomi';

interface CliArgs {
  last: string;
  first: string;
  splitIndex?: number;
  width: WidthMode;
  format: OutputFormat;
  reading: ReadingFilter;
  moedict: boolean;
  interactive: boolean;
  help: boolean;
  version: boolean;
}

const VERSION = '1.0.0';

function printHelp(): void {
  const text = `jp-name v${VERSION} — 中文姓名轉換成日文姓名（國語式音讀 × 日文漢字音讀）

用法:
  jp-name <中文全名> [選項]           # 自動偵測單姓與複姓
  jp-name <姓> <名> [選項]            # 手動以空白分隔姓與名
  jp-name --last <姓> --first <名> [選項]
  jp-name -i

選項:
  -l, --last <姓>             中文姓氏
  -f, --first <名>            中文名字
  -s, --split <index>         手動指定姓氏字數（如 --split 2）
  -w, --width <full|half>     片假名寬度（預設: full）
      --half                  快捷切換為半形片假名（等同 --width half）
  -o, --format <type>         輸出格式: table | markdown | json（預設: table）
      --markdown              快捷輸出 Markdown 表格
      --json                  快捷輸出 JSON
  -r, --reading <mode>        讀音顯示: both | mandarin | onyomi（預設: both）
      --moedict               查詢萌典（Moedict）注音、破音字與釋義
  -i, --interactive           啟動互動輸入模式
  -v, --version               顯示版本號
  -h, --help                  顯示說明

範例:
  jp-name 林明軒
  jp-name 歐陽國榮 --markdown
  jp-name 林王美惠 --split 2
  jp-name 陳 怡君 --half --json
`;
  output.write(text);
}

function parseArgs(argv: string[]): CliArgs {
  const parsed: CliArgs = {
    last: '',
    first: '',
    width: 'full',
    format: 'table',
    reading: 'both',
    moedict: false,
    interactive: false,
    help: false,
    version: false,
  };

  const positionals: string[] = [];

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    switch (arg) {
      case '-h':
      case '--help':
        parsed.help = true;
        break;
      case '-v':
      case '--version':
        parsed.version = true;
        break;
      case '-i':
      case '--interactive':
        parsed.interactive = true;
        break;
      case '--half':
        parsed.width = 'half';
        break;
      case '--json':
        parsed.format = 'json';
        break;
      case '--markdown':
      case '--md':
        parsed.format = 'markdown';
        break;
      case '--moedict':
        parsed.moedict = true;
        break;
      case '-l':
      case '--last':
      case '--surname':
        parsed.last = argv[++i] ?? '';
        break;
      case '-f':
      case '--first':
      case '--given':
        parsed.first = argv[++i] ?? '';
        break;
      case '-s':
      case '--split': {
        const n = Number.parseInt(argv[++i] ?? '', 10);
        if (!Number.isNaN(n) && n >= 0) {
          parsed.splitIndex = n;
        }
        break;
      }
      case '-w':
      case '--width': {
        const w = argv[++i];
        parsed.width = w === 'half' ? 'half' : 'full';
        break;
      }
      case '-o':
      case '--format': {
        const fmt = argv[++i];
        if (fmt === 'json' || fmt === 'markdown' || fmt === 'table') {
          parsed.format = fmt;
        }
        break;
      }
      case '-r':
      case '--reading': {
        const r = argv[++i];
        if (r === 'both' || r === 'mandarin' || r === 'onyomi') {
          parsed.reading = r;
        }
        break;
      }
      default:
        if (!arg.startsWith('-')) {
          positionals.push(arg);
        }
        break;
    }
  }

  if (!parsed.last && !parsed.first && positionals.length === 1) {
    const split =
      parsed.splitIndex !== undefined
        ? splitChineseNameAt(positionals[0], parsed.splitIndex)
        : splitChineseName(positionals[0]);
    parsed.last = split.last;
    parsed.first = split.first;
  } else if (
    !parsed.last &&
    !parsed.first &&
    positionals.length >= 2 &&
    isLatinNameInput(positionals.join(' '))
  ) {
    const split = splitChineseName(positionals.join(' '));
    parsed.last = split.last;
    parsed.first = split.first;
  } else {
    if (!parsed.last && positionals.length >= 1) {
      parsed.last = positionals[0];
    }
    if (!parsed.first && positionals.length >= 2) {
      parsed.first = positionals.slice(1).join('');
    }
  }

  return parsed;
}

function formatMarkdownSection(title: string, table: ReadingTable): string {
  return [
    `### ${title}`,
    '',
    '| 欄位 | 姓 | 名 |',
    '| --- | --- | --- |',
    `| 日文漢字 | ${table.kanji.last} | ${table.kanji.first} |`,
    `| 平假名（ひらがな） | ${table.hiragana.last} | ${table.hiragana.first} |`,
    `| 片假名（カタカナ） | ${table.katakana.last} | ${table.katakana.first} |`,
    `| 日文羅馬字（ローマ字） | ${table.romaji.last} | ${table.romaji.first} |`,
  ].join('\n');
}

function formatPlainSection(title: string, table: ReadingTable): string {
  const rows: Array<[string, string, string]> = [
    ['欄位', '姓', '名'],
    ['日文漢字', table.kanji.last, table.kanji.first],
    ['平假名（ひらがな）', table.hiragana.last, table.hiragana.first],
    ['片假名（カタカナ）', table.katakana.last, table.katakana.first],
    ['日文羅馬字（ローマ字）', table.romaji.last, table.romaji.first],
  ];

  const lines = [`=== ${title} ===`];
  for (const [label, last, first] of rows) {
    lines.push(`${label}\t${last}\t${first}`);
  }
  return lines.join('\n');
}

function renderResult(
  result: ConversionResult,
  format: OutputFormat,
  reading: ReadingFilter,
  moedict?: Record<string, MoedictEntry>,
): string {
  if (format === 'json') {
    const extra = moedict ? { moedict } : {};
    if (reading === 'mandarin') {
      return JSON.stringify(
        { input: result.input, width: result.width, mandarin: result.mandarin, ...extra },
        null,
        2,
      );
    }
    if (reading === 'onyomi') {
      return JSON.stringify(
        {
          input: result.input,
          width: result.width,
          onyomi: result.onyomi,
          onyomiFallbackChars: result.onyomiFallbackChars,
          ...extra,
        },
        null,
        2,
      );
    }
    return JSON.stringify({ ...result, ...extra }, null, 2);
  }

  const blocks: string[] = [];
  if (!result.hasCjk && result.hasInput) {
    blocks.push(
      format === 'markdown'
        ? formatMarkdownSection('外語日文片假名轉寫', result.mandarin)
        : formatPlainSection('外語日文片假名轉寫', result.mandarin),
    );
    return blocks.join('\n\n');
  }

  if (reading === 'both' || reading === 'mandarin') {
    blocks.push(
      format === 'markdown'
        ? formatMarkdownSection('國語式音讀', result.mandarin)
        : formatPlainSection('國語式音讀', result.mandarin),
    );
  }
  if (reading === 'both' || reading === 'onyomi') {
    blocks.push(
      format === 'markdown'
        ? formatMarkdownSection('日文漢字音讀', result.onyomi)
        : formatPlainSection('日文漢字音讀', result.onyomi),
    );
  }

  if (result.onyomiFallbackChars.length > 0 && reading !== 'mandarin') {
    blocks.push(
      `備註：「${result.onyomiFallbackChars.join('、')}」未收錄於常用日文漢字音讀表，已以國語式音讀補齊。`,
    );
  }

  if (moedict && Object.keys(moedict).length > 0) {
    if (format === 'markdown') {
      const rows = [
        '### 萌典（Moedict）注音與多語釋義',
        '',
        '| 字 | 注音／拼音 | 中文釋義 | English |',
        '| --- | --- | --- | --- |',
      ];
      for (const entry of Object.values(moedict)) {
        const readings = entry.heteronyms
          .slice(0, 3)
          .map((h) => `${h.bopomofo} (${h.pinyin})`)
          .join(' / ');
        const def = (entry.heteronyms[0]?.def ?? '-').replace(/\|/g, '｜');
        const en =
          entry.translations.en.length > 0
            ? entry.translations.en.slice(0, 2).join('; ').replace(/\|/g, '｜')
            : '-';
        rows.push(`| [${entry.char}](${entry.url}) | ${readings} | ${def} | ${en} |`);
      }
      blocks.push(rows.join('\n'));
    } else {
      const lines = ['=== 萌典（Moedict） ==='];
      for (const entry of Object.values(moedict)) {
        const readings = entry.heteronyms
          .slice(0, 3)
          .map((h) => `${h.bopomofo} (${h.pinyin})`)
          .join(' / ');
        lines.push(`${entry.char}\t${readings}\t${entry.url}`);
      }
      blocks.push(lines.join('\n'));
    }
  }

  return blocks.join('\n\n');
}

async function runInteractive(args: CliArgs): Promise<void> {
  const rl = createInterface({ input, output });
  try {
    const raw = (
      await rl.question('請輸入中文姓名（可直接輸入全名，或以空白分隔姓與名）: ')
    ).trim();
    let split = splitChineseName(raw);
    if (split.last || split.first) {
      const confirm = (
        await rl.question(
          `偵測為「姓：${split.last || '-'}／名：${split.first || '-'}」，直接按 Enter 確認，或輸入手動分隔（例如：${split.last} ${split.first}）: `,
        )
      ).trim();
      if (confirm) {
        split = splitChineseName(confirm);
      }
    }
    const widthInput = (
      await rl.question(`片假名寬度 [full/half] (預設 ${args.width}): `)
    ).trim();
    const width: WidthMode =
      widthInput === 'half' ? 'half' : widthInput === 'full' ? 'full' : args.width;

    const result = convertChineseName(split.last, split.first, { width });
    output.write(`\n${renderResult(result, args.format, args.reading)}\n`);
  } finally {
    rl.close();
  }
}

async function main(): Promise<void> {
  const args = parseArgs(process.argv.slice(2));

  if (args.help) {
    printHelp();
    return;
  }

  if (args.version) {
    output.write(`${VERSION}\n`);
    return;
  }

  if (args.interactive || (!args.last && !args.first && input.isTTY)) {
    await runInteractive(args);
    return;
  }

  const result = convertChineseName(args.last, args.first, { width: args.width });
  const moedict =
    args.moedict && result.hasCjk
      ? await fetchMoedictForChars(Array.from(`${result.input.last}${result.input.first}`))
      : undefined;
  output.write(`${renderResult(result, args.format, args.reading, moedict)}\n`);
}

main().catch((err: unknown) => {
  process.stderr.write(`Error: ${err instanceof Error ? err.message : String(err)}\n`);
  process.exitCode = 1;
});
