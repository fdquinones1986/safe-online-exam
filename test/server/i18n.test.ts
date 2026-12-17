import { describe, expect, it } from "vitest";
import { interpolate, messages, resolveLocale, withEnglishFallback } from "../../src/shared/i18n/index.js";
import { en } from "../../src/shared/i18n/en.js";
import { esEC } from "../../src/shared/i18n/es-EC.js";
import { renderAppShell, renderFallbackHtml } from "../../src/server/http/app-shell.js";
import { StaticJsController } from "../../src/server/controllers/static-js.controller.js";
import type { Request } from "express";

describe("Ecuadorian Spanish", () => {
  it("preserves every key and placeholder, including repetitions", () => {
    const signature = (catalog: typeof en) =>
      Object.fromEntries(
        Object.entries(catalog).map(([section, entries]) => [
          section,
          Object.fromEntries(
            Object.entries(entries).map(([key, value]) => [
              key,
              value.trim() ? (value.match(/\{\w+\}/gu) ?? []).sort() : null
            ])
          )
        ])
      );
    expect(signature(esEC)).toEqual(signature(en));
    expect(messages(resolveLocale("es-EC")).sebAuthorization.connectCanvas).toBe("Conectar con Canvas");
  });

  it("keeps translated siblings when a key is missing", () => {
    const partial = withEnglishFallback({ componentsFeedback: { dismissGuidance: "Cerrar instrucciones" } });
    expect(partial.componentsFeedback.dismissGuidance).toBe("Cerrar instrucciones");
    expect(partial.componentsFeedback.dismissNotification).toBe("Dismiss notification");
    expect(partial.detector).toEqual(en.detector);
  });
});

describe("English presentation", () => {
  it("defaults to English and falls back for unsupported locales", () => {
    expect(resolveLocale()).toBe("en");
    expect(resolveLocale("en")).toBe("en");
    expect(resolveLocale("es")).toBe("en");
    expect(messages(resolveLocale("unsupported")).sebAuthorization.connectCanvas).toBe("Connect Canvas");
  });
  it("substitutes values literally without recursively expanding them", () => {
    expect(interpolate("{name}: {count} / {count}", { name: "$& {count}", count: 0 })).toBe("$& {count}: 0 / 0");
  });
  it("uses the same locale in the bootstrap and HTML", () => {
    const html = renderAppShell({ view: "student", title: "Exam" });
    expect(html).toContain('lang="en"');
    expect(html).toContain('"locale":"en"');
    expect(html).toContain('aria-label="Loading Safe Online Exam"');
    expect(renderFallbackHtml("Exam", "")).toContain('lang="en"');
  });
  it("delivers the standalone English detector with the locale resolved", async () => {
    const script = await new StaticJsController().canvasDetector({
      protocol: "https",
      header: () => undefined,
      hostname: "example.org",
      socket: { localPort: 443 }
    } as unknown as Request);
    expect(script).not.toContain("__APP_LOCALE__");
    expect(script).toContain("Open Safe Exam Browser");
    expect(script).toContain("Submitting your quiz");
  });
});
