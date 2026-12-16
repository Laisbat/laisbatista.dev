import { en } from "./en";
import { pt } from "./pt";
import type { Content, Locale } from "./types";

export const locales = ["en", "pt"] as const satisfies readonly Locale[];
export const defaultLocale: Locale = "en";

const dictionaries: Record<Locale, Content> = { en, pt };

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const getContent = (locale: Locale): Content => dictionaries[locale];

export type { Content, Locale } from "./types";
