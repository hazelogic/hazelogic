import "server-only";
import type { Locale } from "@/i18n/config";
import type enDict from "@/i18n/dictionaries/en.json";

export type Dictionary = typeof enDict;

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("@/i18n/dictionaries/en.json").then((m) => m.default),
  es: () => import("@/i18n/dictionaries/es.json").then((m) => m.default),
  fr: () => import("@/i18n/dictionaries/fr.json").then((m) => m.default),
  de: () => import("@/i18n/dictionaries/de.json").then((m) => m.default),
  hi: () => import("@/i18n/dictionaries/hi.json").then((m) => m.default),
  ml: () => import("@/i18n/dictionaries/ml.json").then((m) => m.default),
  ja: () => import("@/i18n/dictionaries/ja.json").then((m) => m.default),
};

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale]();
}

