export const LOCALES = ["en", "es", "fr", "de", "hi", "ml", "ja"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE_NAME = "NEXT_LOCALE";

export interface LocaleOption {
  code: Locale;
  shortLabel: string;
  nativeName: string;
}

export const LOCALE_OPTIONS: readonly LocaleOption[] = [
  { code: "en", shortLabel: "EN", nativeName: "English" },
  { code: "es", shortLabel: "ES", nativeName: "Español" },
  { code: "fr", shortLabel: "FR", nativeName: "Français" },
  { code: "de", shortLabel: "DE", nativeName: "Deutsch" },
  { code: "hi", shortLabel: "HI", nativeName: "हिन्दी" },
  { code: "ml", shortLabel: "ML", nativeName: "മലയാളം" },
  { code: "ja", shortLabel: "JA", nativeName: "日本語" },
] as const;

export function hasLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}
