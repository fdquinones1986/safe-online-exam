import { messages, resolveLocale } from "../../shared/i18n/index.js";
import { readBootstrap } from "./bootstrap.js";
export { interpolate } from "../../shared/i18n/index.js";

export const copy = messages(resolveLocale(typeof document === "undefined" ? undefined : readBootstrap().locale));
