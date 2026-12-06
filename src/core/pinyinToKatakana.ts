/**
 * Complete Mandarin Pinyin (tone-less) to Japanese Katakana transliteration table
 * (國語式音讀 / Mandarin phonetic reading for Japanese forms & reservations).
 */
export const PINYIN_TO_KATAKANA: Record<string, string> = {
  // Vowel-initial syllables
  a: 'アー', ai: 'アイ', an: 'アン', ang: 'アン', ao: 'アオ',
  e: 'アー', ei: 'エイ', en: 'エン', eng: 'エン', er: 'アル',
  o: 'オー', ou: 'オウ',

  // b-
  ba: 'バー', bai: 'バイ', ban: 'バン', bang: 'バン', bao: 'バオ',
  bei: 'ベイ', ben: 'ベン', beng: 'ベン',
  bi: 'ビー', bian: 'ビエン', biao: 'ビャオ', bie: 'ビエ', bin: 'ビン', bing: 'ビン',
  bo: 'ボー', bu: 'ブー',

  // p-
  pa: 'パー', pai: 'パイ', pan: 'パン', pang: 'パン', pao: 'パオ',
  pei: 'ペイ', pen: 'ペン', peng: 'ポン',
  pi: 'ピー', pian: 'ピエン', piao: 'ピャオ', pie: 'ピエ', pin: 'ピン', ping: 'ピン',
  po: 'ポー', pou: 'ポウ', pu: 'プー',

  // m-
  ma: 'マー', mai: 'マイ', man: 'マン', mang: 'マン', mao: 'マオ',
  me: 'マー', mei: 'メイ', men: 'メン', meng: 'モン',
  mi: 'ミー', mian: 'ミエン', miao: 'ミャオ', mie: 'ミエ', min: 'ミン', ming: 'ミン', miu: 'ミュウ',
  mo: 'モー', mou: 'モウ', mu: 'ムー',

  // f-
  fa: 'ファー', fan: 'ファン', fang: 'ファン',
  fei: 'フェイ', fen: 'フェン', feng: 'フォン',
  fo: 'フォー', fou: 'フォウ', fu: 'フー',

  // d-
  da: 'ダー', dai: 'ダイ', dan: 'ダン', dang: 'ダン', dao: 'ダオ',
  de: 'ダー', dei: 'デイ', den: 'デン', deng: 'ドン',
  di: 'ディー', dia: 'ディア', dian: 'ディエン', diao: 'ディアオ', die: 'ディエ', ding: 'ディン', diu: 'ディウ',
  dong: 'ドン', dou: 'ドウ',
  du: 'ドゥー', duan: 'ドゥアン', dui: 'ドゥイ', dun: 'ドゥン', duo: 'ドゥオ',

  // t-
  ta: 'ター', tai: 'タイ', tan: 'タン', tang: 'タン', tao: 'タオ',
  te: 'ター', teng: 'トン',
  ti: 'ティー', tian: 'ティエン', tiao: 'ティアオ', tie: 'ティエ', ting: 'ティン',
  tong: 'トン', tou: 'トウ',
  tu: 'トゥー', tuan: 'トゥアン', tui: 'トゥイ', tun: 'トゥン', tuo: 'トゥオ',

  // n-
  na: 'ナー', nai: 'ナイ', nan: 'ナン', nang: 'ナン', nao: 'ナオ',
  ne: 'ナー', nei: 'ネイ', nen: 'ネン', neng: 'ノン',
  ni: 'ニー', nian: 'ニエン', niang: 'ニャン', niao: 'ニャオ', nie: 'ニエ', nin: 'ニン', ning: 'ニン', niu: 'ニュウ',
  nong: 'ノン', nou: 'ノウ',
  nu: 'ヌー', nuan: 'ヌアン', nuo: 'ヌオ',
  nv: 'ニュー', nyu: 'ニュー', nue: 'ニュエ', nve: 'ニュエ',

  // l-
  la: 'ラー', lai: 'ライ', lan: 'ラン', lang: 'ラン', lao: 'ラオ',
  le: 'ラー', lei: 'レイ', leng: 'ロン',
  li: 'リー', lia: 'リア', lian: 'リエン', liang: 'リャン', liao: 'リャオ', lie: 'リエ', lin: 'リン', ling: 'リン', liu: 'リュウ',
  lo: 'ロー', long: 'ロン', lou: 'ロウ',
  lu: 'ルー', luan: 'ルアン', lun: 'ルン', luo: 'ルオ',
  lv: 'リュー', lyu: 'リュー', lue: 'リュエ', lve: 'リュエ',

  // g-
  ga: 'ガー', gai: 'ガイ', gan: 'ガン', gang: 'ガン', gao: 'ガオ',
  ge: 'ガー', gei: 'ゲイ', gen: 'ゲン', geng: 'ゴン',
  gong: 'ゴン', gou: 'ゴウ',
  gu: 'グー', gua: 'グア', guai: 'グアイ', guan: 'グアン', guang: 'グアン', gui: 'グイ', gun: 'グン', guo: 'グオ',

  // k-
  ka: 'カー', kai: 'カイ', kan: 'カン', kang: 'カン', kao: 'カオ',
  ke: 'カー', kei: 'ケイ', ken: 'ケン', keng: 'コン',
  kong: 'コン', kou: 'コウ',
  ku: 'クー', kua: 'クア', kuai: 'クアイ', kuan: 'クアン', kuang: 'クアン', kui: 'クイ', kun: 'クン', kuo: 'クオ',

  // h-
  ha: 'ハー', hai: 'ハイ', han: 'ハン', hang: 'ハン', hao: 'ハオ',
  he: 'ハー', hei: 'ヘイ', hen: 'ヘン', heng: 'ホン',
  hong: 'ホン', hou: 'ホウ',
  hu: 'フー', hua: 'ホア', huai: 'ホアイ', huan: 'ホアン', huang: 'ホアン', hui: 'フイ', hun: 'フン', huo: 'ホオ',

  // j-
  ji: 'ジー', jia: 'ジア', jian: 'ジエン', jiang: 'ジアン', jiao: 'ジアオ', jie: 'ジエ', jin: 'ジン', jing: 'ジン', jiong: 'ジオン', jiu: 'ジウ',
  ju: 'ジュー', juan: 'ジュエン', jue: 'ジュエ', jun: 'ジュン',

  // q-
  qi: 'チー', qia: 'チア', qian: 'チエン', qiang: 'チアン', qiao: 'チアオ', qie: 'チエ', qin: 'チン', qing: 'チン', qiong: 'チオン', qiu: 'チウ',
  qu: 'チュー', quan: 'チュエン', que: 'チュエ', qun: 'チュン',

  // x-
  xi: 'シー', xia: 'シア', xian: 'シエン', xiang: 'シアン', xiao: 'シアオ', xie: 'シエ', xin: 'シン', xing: 'シン', xiong: 'シオン', xiu: 'シウ',
  xu: 'シュー', xuan: 'シュエン', xue: 'シュエ', xun: 'シュン',

  // zh-
  zha: 'ジャー', zhai: 'ジャイ', zhan: 'ジャン', zhang: 'チャン', zhao: 'ジャオ',
  zhe: 'ジャー', zhei: 'ジェイ', zhen: 'ジェン', zheng: 'ジョン',
  zhi: 'ジー', zhong: 'ジョン', zhou: 'ジョウ',
  zhu: 'ジュー', zhua: 'ジュア', zhuai: 'ジュアイ', zhuan: 'ジュアン', zhuang: 'ジュアン', zhui: 'ジュイ', zhun: 'ジュン', zhuo: 'ジュオ',

  // ch-
  cha: 'チャー', chai: 'チャイ', chan: 'チャン', chang: 'チャン', chao: 'チャオ',
  che: 'チャー', chen: 'チェン', cheng: 'チョン',
  chi: 'チー', chong: 'チョン', chou: 'チョウ',
  chu: 'チュー', chua: 'チュア', chuai: 'チュアイ', chuan: 'チュアン', chuang: 'チュアン', chui: 'チュイ', chun: 'チュン', chuo: 'チュオ',

  // sh-
  sha: 'シャー', shai: 'シャイ', shan: 'シャン', shang: 'シャン', shao: 'シャオ',
  she: 'シャー', shei: 'シェイ', shen: 'シェン', sheng: 'ション',
  shi: 'シー', shou: 'ショウ',
  shu: 'シュー', shua: 'シュア', shuai: 'シュアイ', shuan: 'シュアン', shuang: 'シュアン', shui: 'シュイ', shun: 'シュン', shuo: 'シュオ',

  // r-
  ran: 'ラン', rang: 'ラン', rao: 'ラオ',
  re: 'ラー', ren: 'レン', reng: 'ロン',
  ri: 'リー', rong: 'ロン', rou: 'ロウ',
  ru: 'ルー', rua: 'ルア', ruan: 'ルアン', rui: 'ルイ', run: 'ルン', ruo: 'ルオ',

  // z-
  za: 'ザー', zai: 'ザイ', zan: 'ザン', zang: 'ザン', zao: 'ザオ',
  ze: 'ザー', zei: 'ゼイ', zen: 'ゼン', zeng: 'ゾン',
  zi: 'ジー', zong: 'ゾン', zou: 'ゾウ',
  zu: 'ズー', zuan: 'ズアン', zui: 'ズイ', zun: 'ズン', zuo: 'ズオ',

  // c-
  ca: 'ツァー', cai: 'ツァイ', can: 'ツァン', cang: 'ツァン', cao: 'ツァオ',
  ce: 'ツァー', cen: 'ツェン', ceng: 'ツォン',
  ci: 'ツー', cong: 'ツォン', cou: 'ツォウ',
  cu: 'ツー', cuan: 'ツアン', cui: 'ツイ', cun: 'ツン', cuo: 'ツオ',

  // s-
  sa: 'サー', sai: 'サイ', san: 'サン', sang: 'サン', sao: 'サオ',
  se: 'サー', sen: 'セン', seng: 'ソン',
  si: 'スー', song: 'ソン', sou: 'ソウ',
  su: 'スー', suan: 'スアン', sui: 'スイ', sun: 'スン', suo: 'スオ',

  // y-
  ya: 'ヤー', yan: 'イエン', yang: 'ヤン', yao: 'ヤオ',
  ye: 'イエ', yi: 'イー', yin: 'イン', ying: 'イン',
  yo: 'ヨー', yong: 'ヨン', you: 'ヨウ',
  yu: 'ユー', yuan: 'ユエン', yue: 'ユエ', yun: 'ユン',

  // w-
  wa: 'ワー', wai: 'ワイ', wan: 'ワン', wang: 'ワン',
  wei: 'ウェイ', wen: 'ウェン', weng: 'ウォン',
  wo: 'ウォー', wu: 'ウー',
};

export function pinyinToKatakana(syllable: string): string {
  const normalized = syllable
    .toLowerCase()
    .replace(/ü/g, 'v')
    .replace(/[^a-z]/g, '');

  if (!normalized) return '';
  return PINYIN_TO_KATAKANA[normalized] ?? normalized.toUpperCase();
}
