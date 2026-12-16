import { describe, expect, it } from "vitest";
import { interpolate, messages, resolveLocale } from "../../src/shared/i18n/index.js";
import { renderAppShell, renderFallbackHtml } from "../../src/server/http/app-shell.js";
import { StaticJsController } from "../../src/server/controllers/static-js.controller.js";
import type { Request } from "express";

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
