export type Lang = 'zh' | 'en';
export type Theme = 'dark' | 'light';

export interface BiText {
  zh: string;
  en: string;
}

export function t(value: BiText, lang: Lang): string {
  return lang === 'zh' ? value.zh : value.en;
}
