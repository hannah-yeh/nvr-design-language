// 網站語言：網址第一層是語言（/en/logo、/zh/logo）
export const locales = ["en", "zh"] as const;

export type Locale = (typeof locales)[number];

// <html lang>：zh-Hant 才會用台灣的標點和字形
export const htmlLang: Record<Locale, string> = {
  en: "en",
  zh: "zh-Hant",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

// withLang("zh", "/logo") → "/zh/logo"
export function withLang(lang: string, path: string) {
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}
