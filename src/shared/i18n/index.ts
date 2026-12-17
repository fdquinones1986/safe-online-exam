import { en } from "./en.js";

import { esEC } from "./es-EC.js";

type Catalog = typeof en;
type Translation = { [K in keyof Catalog]?: Partial<Catalog[K]> };

export function withEnglishFallback(translation: Translation): Catalog {
  return Object.fromEntries(
    (Object.keys(en) as (keyof Catalog)[]).map((section) => [section, { ...en[section], ...translation[section] }])
  ) as Catalog;
}

export const catalogs = { en, "es-EC": withEnglishFallback(esEC) };
export type Locale = keyof typeof catalogs;
export const defaultLocale: Locale = "en";

function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && Object.hasOwn(catalogs, value);
}

export function resolveLocale(value?: unknown): Locale {
  return isLocale(value) ? value : defaultLocale;
}

export function messages(locale: Locale) {
  return catalogs[locale] ?? catalogs[defaultLocale];
}

export function interpolate(template: string, values: Record<string, unknown>): string {
  return template.replace(/\{(\w+)\}/gu, (token, name: string) =>
    Object.hasOwn(values, name) ? String(values[name]) : token
  );
}
