import { describe, expect, it } from "vitest";

import { funnelHtmlForPath, normalizeFunnelPath } from "@/lib/funnel";

describe("Funnel pages", () => {
  it("normalizes trailing slashes on nested funnel routes", () => {
    expect(normalizeFunnelPath("/offer/")).toBe("/offer");
    expect(normalizeFunnelPath("/quiz/")).toBe("/quiz");
    expect(normalizeFunnelPath("/")).toBe("/");
  });

  it("serves the Spanish quiz and offer documents for slash and non-slash paths", () => {
    for (const path of ["/", "/quiz", "/quiz/", "/offer", "/offer/"]) {
      const html = funnelHtmlForPath(path);
      expect(html).toBeDefined();
      expect(html).toContain('lang="es"');
    }

    expect(funnelHtmlForPath("/")).toContain("TIEMPO DE PROSPERAR");
    expect(funnelHtmlForPath("/offer/")).toContain("Plan Faith");
    expect(funnelHtmlForPath("/privacy/")).toContain("Privacidad");
  });
});
