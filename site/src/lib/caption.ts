import type { Locale } from '../i18n/ui';

export function imageCaption(filename: string, locale: Locale): string {
  const rules: Array<[RegExp, Record<Locale, string>]> = [
    [
      /Front/,
      {
        en: 'Front View & Components',
        zh: '正面特寫與元件外觀',
        'zh-cn': '正面特写与元件外观',
        ja: '正面写真・部品構成',
        de: 'Frontansicht & Bauteile',
      },
    ],
    [
      /Back/,
      {
        en: 'Back View & Pinout Labels',
        zh: '背面電路與腳位絲印',
        'zh-cn': '背面电路与引脚丝印',
        ja: '背面回路・ピン表示',
        de: 'Rückansicht & Pinbeschriftung',
      },
    ],
    [
      /Angle/,
      {
        en: 'Perspective View',
        zh: '斜向立體視角',
        'zh-cn': '斜向立体视角',
        ja: '斜めアングル',
        de: 'Perspektivansicht',
      },
    ],
    [
      /CloseUp|Pinout/,
      {
        en: 'Pinout & Chip Detail',
        zh: '腳位與晶片細節特寫',
        'zh-cn': '引脚与芯片细节特写',
        ja: 'ピン・チップ拡大写真',
        de: 'Pinout- & Chip-Detail',
      },
    ],
    [
      /Sheet|Chart|Diagram|Guide/,
      {
        en: 'Reference Chart',
        zh: '規格對照參考圖表',
        'zh-cn': '规格对照参考图表',
        ja: 'リファレンス図表',
        de: 'Referenzdiagramm',
      },
    ],
  ];
  for (const [re, labels] of rules) {
    if (re.test(filename)) return labels[locale];
  }
  const fallback: Record<Locale, string> = {
    en: 'Module Photo',
    zh: '模組實體照片',
    'zh-cn': '模块实物照片',
    ja: 'モジュール写真',
    de: 'Modulfoto',
  };
  return fallback[locale];
}
