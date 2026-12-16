import { messages, resolveLocale } from "../../shared/i18n/index.js";

export const locale = resolveLocale(process.env.APP_LOCALE);
export const copy = messages(locale);
