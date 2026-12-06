export type Locale = 'zh-TW' | 'zh-CN' | 'ja' | 'en';

export interface LocaleOption {
  code: Locale;
  label: string;
}

export const LOCALE_OPTIONS: LocaleOption[] = [
  { code: 'zh-TW', label: '繁體中文' },
  { code: 'zh-CN', label: '简体中文' },
  { code: 'ja', label: '日本語' },
  { code: 'en', label: 'English' },
];

export interface Messages {
  docTitle: string;
  brandSubtitle: string;
  widthGroupLabel: string;
  widthFull: string;
  widthHalf: string;
  shareUrl: string;
  shareCopied: string;
  themeToDark: string;
  themeToLight: string;
  langLabel: string;
  inputSectionLabel: string;
  fullNameLabel: string;
  fullNamePlaceholder: string;
  splitAutoCompound: string;
  splitAutoWestern: string;
  splitManual: string;
  splitAuto: string;
  swapSurnameGiven: string;
  splitPickerLabel: string;
  splitPickerGroupAria: string;
  splitBoundaryTitle: string;
  splitBoundaryAria: (left: string, right: string) => string;
  resetAutoSplit: string;
  manualSectionLabel: string;
  surnameShort: string;
  givenShort: string;
  surnamePlaceholder: string;
  givenPlaceholder: string;
  presetsLabel: string;
  clear: string;
  resultsAria: string;
  mandarinTitle: string;
  mandarinSubtitle: string;
  mandarinCode: string;
  onyomiTitle: string;
  onyomiSubtitle: string;
  onyomiCode: string;
  latinTitle: string;
  latinSubtitle: string;
  latinCode: string;
  colField: string;
  colSurname: string;
  colGiven: string;
  rowKanji: string;
  rowHiragana: string;
  rowKatakana: string;
  rowRomaji: string;
  speak: string;
  speaking: string;
  speakAria: (title: string) => string;
  copyKatakana: string;
  copyKatakanaAria: (title: string) => string;
  copyCellAria: (title: string, rowLabel: string, part: string, value: string) => string;
  copied: string;
  copyFailed: string;
  fallbackNote: (chars: string[]) => string;
  devToggleLabel: string;
  devToggleHint: string;
  cliTitle: string;
  cliDesc: string;
  cliCopyAria: string;
  dockerTitle: string;
  dockerDesc: string;
  dockerCopyAria: string;
  skillTitle: string;
  skillDesc: string;
  skillCopyAria: string;
  footerOffline: string;
  footerUrlHint: string;
  moedictTitle: string;
  moedictHint: string;
  moedictLoading: string;
  moedictOpen: string;
  moedictReadingsAria: string;
  moedictOfflineHint: string;
}

export const TRANSLATIONS: Record<Locale, Messages> = {
  'zh-TW': {
    docTitle: 'jp-name — 中文姓名轉日文姓名（國語式音讀 × 日文漢字音讀）',
    brandSubtitle: '中文姓名轉日文姓名',
    widthGroupLabel: '片假名寬度',
    widthFull: '全形',
    widthHalf: '半形',
    shareUrl: '分享連結',
    shareCopied: '已複製連結',
    themeToDark: '切換深色模式',
    themeToLight: '切換淺色模式',
    langLabel: '語言',
    inputSectionLabel: '輸入中文姓名與分隔設定',
    fullNameLabel: '姓名 / FULL NAME（支援中文與英文・自動偵測姓氏）',
    fullNamePlaceholder: '例如：林明軒、歐陽國榮、Andrew Chen',
    splitAutoCompound: '自動偵測複姓',
    splitAutoWestern: '英文姓名（名＋姓）',
    splitManual: '手動分隔',
    splitAuto: '自動偵測',
    swapSurnameGiven: '交換姓／名',
    splitPickerLabel: '點擊調整分隔：',
    splitPickerGroupAria: '點擊字元間的分隔點手動調整姓氏與名字',
    splitBoundaryTitle: '點擊此處分隔姓與名',
    splitBoundaryAria: (l, r) => `在「${l}」與「${r}」之間分隔`,
    resetAutoSplit: '恢復自動',
    manualSectionLabel: '手動微調 / SURNAME & GIVEN',
    surnameShort: '姓',
    givenShort: '名',
    surnamePlaceholder: '林',
    givenPlaceholder: '明軒',
    presetsLabel: '常用範例 / PRESETS',
    clear: '清空',
    resultsAria: '日文姓名轉換對照結果',
    mandarinTitle: '國語式音讀',
    mandarinSubtitle: '依中文發音轉寫・日本訂房、訂餐廳、旅遊表單常用',
    mandarinCode: 'MANDARIN',
    onyomiTitle: '日文漢字音讀',
    onyomiSubtitle: '依日文漢字音読み・正式戶籍與日本會員註冊常見',
    onyomiCode: "ON'YOMI",
    latinTitle: '外語日文片假名轉寫',
    latinSubtitle: '依英文／國際姓名發音轉寫・日本訂房、機票與會員表單專用',
    latinCode: 'KATAKANA',
    colField: '欄位',
    colSurname: '姓',
    colGiven: '名',
    rowKanji: '日文漢字',
    rowHiragana: '平假名（ひらがな）',
    rowKatakana: '片假名（カタカナ）',
    rowRomaji: '日文羅馬字（ローマ字）',
    speak: '朗讀',
    speaking: '朗讀中',
    speakAria: (t) => `朗讀${t}日文發音`,
    copyKatakana: '複製片假名',
    copyKatakanaAria: (t) => `複製${t}完整片假名`,
    copyCellAria: (t, row, part, val) => `複製${t}${row}${part}：${val}`,
    copied: '已複製',
    copyFailed: '複製失敗',
    fallbackNote: (chars) =>
      `備註：「${chars.join('、')}」未收錄於常用日文漢字音讀表，已自動以國語式音讀補齊。`,
    devToggleLabel: '開發者工具（CLI / Docker / Agent Skill）',
    devToggleHint: '展開指令參考',
    cliTitle: 'CLI 指令列',
    cliDesc: '與網頁版共用同一套離線轉換核心，支援自動偵測複姓與手動分隔、Markdown 與 JSON 輸出。',
    cliCopyAria: '複製 CLI 指令',
    dockerTitle: 'Docker Wrapper & DevContainer',
    dockerDesc: '免安裝本機 Node.js 直接以容器執行，並附完整 VS Code / GitHub Codespaces 設定。',
    dockerCopyAria: '複製 Docker Wrapper 指令',
    skillTitle: 'Agent Skill',
    skillDesc: '內建標準 SKILL.md 規範，讓 AI Agent 直接查詢或轉換中文姓名為日文假名與羅馬字。',
    skillCopyAria: '複製 Skill 路徑',
    footerOffline: '100% 離線運算・零外部 API・所有資料僅留存於本機瀏覽器',
    footerUrlHint: '支援 URL 參數 ?name=歐陽國榮 或 ?last=林&first=明軒',
    moedictTitle: '萌典注音與破音字參考（MOEDICT）',
    moedictHint: '點擊注音可即時切換該字國語式音讀',
    moedictLoading: '查詢萌典中…',
    moedictOpen: '萌典 ↗',
    moedictReadingsAria: '萌典讀音選擇',
    moedictOfflineHint: '離線模式・點右上角開啟萌典釋義',
  },
  'zh-CN': {
    docTitle: 'jp-name — 中文姓名转日文姓名（普通话音读 × 日文汉字音读）',
    brandSubtitle: '中文姓名转日文姓名',
    widthGroupLabel: '片假名宽度',
    widthFull: '全角',
    widthHalf: '半角',
    shareUrl: '分享链接',
    shareCopied: '已复制链接',
    themeToDark: '切换深色模式',
    themeToLight: '切换浅色模式',
    langLabel: '语言',
    inputSectionLabel: '输入中文姓名与分隔设置',
    fullNameLabel: '姓名 / FULL NAME（支持中文与英文・自动识别姓氏）',
    fullNamePlaceholder: '例如：林明轩、欧阳国荣、Andrew Chen',
    splitAutoCompound: '自动识别复姓',
    splitAutoWestern: '英文姓名（名＋姓）',
    splitManual: '手动分隔',
    splitAuto: '自动识别',
    swapSurnameGiven: '交换姓／名',
    splitPickerLabel: '点击调整分隔：',
    splitPickerGroupAria: '点击字符间的分隔点手动调整姓氏与名字',
    splitBoundaryTitle: '点击此处分隔姓与名',
    splitBoundaryAria: (l, r) => `在「${l}」与「${r}」之间分隔`,
    resetAutoSplit: '恢复自动',
    manualSectionLabel: '手动微调 / SURNAME & GIVEN',
    surnameShort: '姓',
    givenShort: '名',
    surnamePlaceholder: '林',
    givenPlaceholder: '明轩',
    presetsLabel: '常用示例 / PRESETS',
    clear: '清空',
    resultsAria: '日文姓名转换对照结果',
    mandarinTitle: '中文音译读音',
    mandarinSubtitle: '按中文发音转写・日本酒店、餐厅与旅行表单常用',
    mandarinCode: 'MANDARIN',
    onyomiTitle: '日文汉字音读',
    onyomiSubtitle: '按日文汉字音読み・正式登记与日本会员注册常见',
    onyomiCode: "ON'YOMI",
    latinTitle: '外语日文片假名转写',
    latinSubtitle: '按英文／国际姓名发音转写・日本酒店、机票与会员表单专用',
    latinCode: 'KATAKANA',
    colField: '字段',
    colSurname: '姓',
    colGiven: '名',
    rowKanji: '日文汉字',
    rowHiragana: '平假名（ひらがな）',
    rowKatakana: '片假名（カタカナ）',
    rowRomaji: '日文罗马字（ローマ字）',
    speak: '朗读',
    speaking: '朗读中',
    speakAria: (t) => `朗读${t}日文发音`,
    copyKatakana: '复制片假名',
    copyKatakanaAria: (t) => `复制${t}完整片假名`,
    copyCellAria: (t, row, part, val) => `复制${t}${row}${part}：${val}`,
    copied: '已复制',
    copyFailed: '复制失败',
    fallbackNote: (chars) =>
      `备注：「${chars.join('、')}」未收录于常用日文汉字音读表，已自动以中文音译补齐。`,
    devToggleLabel: '开发者工具（CLI / Docker / Agent Skill）',
    devToggleHint: '展开命令参考',
    cliTitle: 'CLI 命令行',
    cliDesc: '与网页版共用同一套离线转换核心，支持自动识别复姓与手动分隔、Markdown 与 JSON 输出。',
    cliCopyAria: '复制 CLI 命令',
    dockerTitle: 'Docker Wrapper & DevContainer',
    dockerDesc: '无需本机安装 Node.js 即可通过容器运行，并附带完整 VS Code / Codespaces 配置。',
    dockerCopyAria: '复制 Docker Wrapper 命令',
    skillTitle: 'Agent Skill',
    skillDesc: '内置标准 SKILL.md 规范，便于 AI Agent 直接调用转换中文姓名为日文假名与罗马字。',
    skillCopyAria: '复制 Skill 路径',
    footerOffline: '100% 离线计算・无外部 API・所有数据仅保留在本地浏览器',
    footerUrlHint: '支持 URL 参数 ?name=欧阳国荣 或 ?last=林&first=明轩',
    moedictTitle: '萌典注音与多音字参考（MOEDICT）',
    moedictHint: '点击读音可即时切换该字中文音译读音',
    moedictLoading: '查询萌典中…',
    moedictOpen: '萌典 ↗',
    moedictReadingsAria: '萌典读音选择',
    moedictOfflineHint: '离线模式・点击右上角查看萌典释义',
  },
  ja: {
    docTitle: 'jp-name — 中国語氏名→日本語表記変換（中国語発音 × 漢字音読み）',
    brandSubtitle: '中国語氏名→日本語表記変換',
    widthGroupLabel: 'カタカナ幅',
    widthFull: '全角',
    widthHalf: '半角',
    shareUrl: 'リンク共有',
    shareCopied: 'コピー済み',
    themeToDark: 'ダークモードに切替',
    themeToLight: 'ライトモードに切替',
    langLabel: '言語',
    inputSectionLabel: '中国語氏名の入力と姓名区切り設定',
    fullNameLabel: '氏名 / FULL NAME（漢字・英語対応・姓を自動判定）',
    fullNamePlaceholder: '例：林明軒、歐陽國榮、Andrew Chen',
    splitAutoCompound: '複姓を自動判定',
    splitAutoWestern: '英語表記（名＋姓）',
    splitManual: '手動区切り',
    splitAuto: '自動判定',
    swapSurnameGiven: '姓・名を入替',
    splitPickerLabel: '区切り位置を調整：',
    splitPickerGroupAria: '文字間の区切りをクリックして姓と名を手動調整',
    splitBoundaryTitle: 'ここをクリックして姓と名を区切る',
    splitBoundaryAria: (l, r) => `「${l}」と「${r}」の間で区切る`,
    resetAutoSplit: '自動に戻す',
    manualSectionLabel: '手動編集 / 姓・名',
    surnameShort: '姓',
    givenShort: '名',
    surnamePlaceholder: '林',
    givenPlaceholder: '明軒',
    presetsLabel: '入力例 / PRESETS',
    clear: 'クリア',
    resultsAria: '日本語表記の変換結果',
    mandarinTitle: '中国語式音読み',
    mandarinSubtitle: '中国語の発音に基づくカタカナ・ホテル予約や旅行手続きで一般的',
    mandarinCode: 'MANDARIN',
    onyomiTitle: '日本語漢字音読み',
    onyomiSubtitle: '日本の漢字音読み・公的書類や日本サービスの会員登録で一般的',
    onyomiCode: "ON'YOMI",
    latinTitle: '外国語カタカナ表記',
    latinSubtitle: '英語・国際氏名のカタカナ転写・日本のホテルや各種フォーム向け',
    latinCode: 'KATAKANA',
    colField: '項目',
    colSurname: '姓',
    colGiven: '名',
    rowKanji: '日本語漢字',
    rowHiragana: 'ひらがな',
    rowKatakana: 'カタカナ',
    rowRomaji: 'ローマ字',
    speak: '音声',
    speaking: '再生中',
    speakAria: (t) => `${t}の日本語音声を再生`,
    copyKatakana: 'カタカナをコピー',
    copyKatakanaAria: (t) => `${t}のフルネーム（カタカナ）をコピー`,
    copyCellAria: (t, row, part, val) => `${t}の${row}（${part}）をコピー：${val}`,
    copied: 'コピー済み',
    copyFailed: 'コピー失敗',
    fallbackNote: (chars) =>
      `備考：「${chars.join('、')}」は常用音読み辞書に未登録のため、中国語式発音で補完しました。`,
    devToggleLabel: '開発者ツール（CLI / Docker / Agent Skill）',
    devToggleHint: 'コマンドを表示',
    cliTitle: 'CLI コマンド',
    cliDesc: 'Web版と同一のオフライン変換エンジンを使用。自動複姓判定・Markdown・JSON出力に対応。',
    cliCopyAria: 'CLIコマンドをコピー',
    dockerTitle: 'Docker Wrapper & DevContainer',
    dockerDesc: 'ローカルに Node.js を入れずにコンテナ実行可能。VS Code / Codespaces 設定付き。',
    dockerCopyAria: 'Docker Wrapperコマンドをコピー',
    skillTitle: 'Agent Skill',
    skillDesc: '標準 SKILL.md を同梱し、AI エージェントから中国語氏名の日本語変換を呼び出せます。',
    skillCopyAria: 'Skillパスをコピー',
    footerOffline: '100% オフライン処理・外部API不要・入力データはブラウザ内のみで処理',
    footerUrlHint: 'URLパラメータ ?name=歐陽國榮 または ?last=林&first=明軒 に対応',
    moedictTitle: '萌典（Moedict）注音・多音字リファレンス',
    moedictHint: '注音をクリックすると中国語式音読みを切り替えられます',
    moedictLoading: '萌典を参照中…',
    moedictOpen: '萌典 ↗',
    moedictReadingsAria: '萌典の読み選択',
    moedictOfflineHint: 'オフライン中・右上のリンクから萌典を開けます',
  },
  en: {
    docTitle: 'jp-name — Chinese to Japanese Name Converter (Mandarin Phonetic × Kanji On\'yomi)',
    brandSubtitle: 'Chinese to Japanese Name',
    widthGroupLabel: 'Katakana width',
    widthFull: 'Full',
    widthHalf: 'Half',
    shareUrl: 'Share link',
    shareCopied: 'Link copied',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    langLabel: 'Language',
    inputSectionLabel: 'Enter Chinese name and surname split',
    fullNameLabel: 'FULL NAME (CHINESE OR ENGLISH · AUTO SURNAME SPLIT)',
    fullNamePlaceholder: 'e.g. Andrew Chen, 林明軒, 歐陽國榮',
    splitAutoCompound: 'Compound surname',
    splitAutoWestern: 'Western order (Given + Surname)',
    splitManual: 'Manual split',
    splitAuto: 'Auto split',
    swapSurnameGiven: 'Swap Surname / Given',
    splitPickerLabel: 'Adjust split:',
    splitPickerGroupAria: 'Click between characters to manually split surname and given name',
    splitBoundaryTitle: 'Click to split surname and given name here',
    splitBoundaryAria: (l, r) => `Split between ${l} and ${r}`,
    resetAutoSplit: 'Reset auto',
    manualSectionLabel: 'MANUAL EDIT / SURNAME & GIVEN',
    surnameShort: 'Surname',
    givenShort: 'Given',
    surnamePlaceholder: '林',
    givenPlaceholder: '明軒',
    presetsLabel: 'EXAMPLES / PRESETS',
    clear: 'Clear',
    resultsAria: 'Japanese name conversion comparison',
    mandarinTitle: 'Mandarin Phonetic',
    mandarinSubtitle: 'Transliterated from Mandarin pronunciation · common for Japan hotels & travel',
    mandarinCode: 'MANDARIN',
    onyomiTitle: "Japanese Kanji On'yomi",
    onyomiSubtitle: "Japanese Kanji readings · common for Japanese memberships & official forms",
    onyomiCode: "ON'YOMI",
    latinTitle: 'Japanese Katakana Transliteration',
    latinSubtitle: 'Phonetic Katakana & Hiragana for Japanese hotel, flight, and service forms',
    latinCode: 'KATAKANA',
    colField: 'Field',
    colSurname: 'Surname',
    colGiven: 'Given',
    rowKanji: 'Japanese Kanji',
    rowHiragana: 'Hiragana (ひらがな)',
    rowKatakana: 'Katakana (カタカナ)',
    rowRomaji: 'Romaji (ローマ字)',
    speak: 'Listen',
    speaking: 'Playing',
    speakAria: (t) => `Play Japanese pronunciation for ${t}`,
    copyKatakana: 'Copy Katakana',
    copyKatakanaAria: (t) => `Copy full Katakana for ${t}`,
    copyCellAria: (t, row, part, val) => `Copy ${t} ${row} (${part}): ${val}`,
    copied: 'Copied',
    copyFailed: 'Copy failed',
    fallbackNote: (chars) =>
      `Note: "${chars.join(', ')}" was not found in the Kanji On'yomi table and fell back to Mandarin phonetic reading.`,
    devToggleLabel: 'Developer Tools (CLI / Docker / Agent Skill)',
    devToggleHint: 'Show commands',
    cliTitle: 'CLI',
    cliDesc: 'Shares the exact offline engine with auto compound-surname split, Markdown, and JSON output.',
    cliCopyAria: 'Copy CLI command',
    dockerTitle: 'Docker Wrapper & DevContainer',
    dockerDesc: 'Run in a container without local Node.js, plus full VS Code / GitHub Codespaces support.',
    dockerCopyAria: 'Copy Docker Wrapper command',
    skillTitle: 'Agent Skill',
    skillDesc: 'Includes a standard SKILL.md so AI agents can convert Chinese names into Japanese Kana and Romaji.',
    skillCopyAria: 'Copy Skill path',
    footerOffline: '100% offline · zero external APIs · all data stays in your browser',
    footerUrlHint: 'Supports URL params ?name=歐陽國榮 or ?last=林&first=明軒',
    moedictTitle: 'Moedict (萌典) Bopomofo & Polyphone Reference',
    moedictHint: 'Click any reading to switch that character’s Mandarin phonetic output',
    moedictLoading: 'Querying Moedict…',
    moedictOpen: 'Moedict ↗',
    moedictReadingsAria: 'Moedict reading options',
    moedictOfflineHint: 'Offline · open Moedict via link above',
  },
};

const VALID_LOCALES = new Set<Locale>(['zh-TW', 'zh-CN', 'ja', 'en']);

export function detectInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'zh-TW';

  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang') as Locale | null;
  if (urlLang && VALID_LOCALES.has(urlLang)) return urlLang;

  try {
    const saved = window.localStorage.getItem('jp-name-locale') as Locale | null;
    if (saved && VALID_LOCALES.has(saved)) return saved;
  } catch {
    // Ignore storage errors
  }

  const nav = (window.navigator.language || '').toLowerCase();
  if (nav.startsWith('ja')) return 'ja';
  if (nav.startsWith('zh-cn') || nav.startsWith('zh-sg') || nav.includes('hans')) return 'zh-CN';
  if (nav.startsWith('zh')) return 'zh-TW';
  return 'en';
}
