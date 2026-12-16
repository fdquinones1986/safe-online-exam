import { en } from "./en.js";

export const catalogs = { en };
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
