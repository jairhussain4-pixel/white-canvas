import { describe, expect, it } from "vitest";

import { funnelHtmlForPath, normalizeFunnelPath } from "@/lib/funnel";

describe("Funnel pages", () => {
  it("normalizes trailing slashes on nested funnel routes", () => {
    expect(normalizeFunnelPath("/offer/")).toBe("/offer");
    expect(normalizeFunnelPath("/quiz/")).toBe("/quiz");
    expect(normalizeFunnelPath("/upsell/")).toBe("/upsell");
    expect(normalizeFunnelPath("/upsell-2/")).toBe("/upsell-2");
    expect(normalizeFunnelPath("/upsell-3/")).toBe("/upsell-3");
    expect(normalizeFunnelPath("/")).toBe("/");
  });

  it("serves the Spanish quiz and offer documents for slash and non-slash paths", () => {
    for (const path of ["/", "/quiz", "/quiz/", "/offer", "/offer/"]) {
      const html = funnelHtmlForPath(path);
      expect(html).toBeDefined();
      expect(html).toContain('lang="es"');
    }

    expect(funnelHtmlForPath("/")).toContain("TIEMPO DE PROSPERAR");
    expect(funnelHtmlForPath("/offer/")).toContain("Plan de Fe");
    expect(funnelHtmlForPath("/privacy/")).toContain("Privacidad");
  });

  it("serves the Spanish upsell documents with Offer 1 checkout paths and reveal timers", () => {
    for (const path of ["/upsell", "/upsell/", "/upsell-2", "/upsell-2/", "/upsell-3", "/upsell-3/"]) {
      const html = funnelHtmlForPath(path);
      expect(html).toBeDefined();
      expect(html).toContain('lang="es"');
      expect(html).toContain("Haz clic para activar el sonido");
      expect(html).toContain("Activa el sonido y mira este breve mensaje hasta el final.");
      expect(html).toContain('preload="metadata"');
      expect(html).toContain("playsinline");
    }

    const upsell = funnelHtmlForPath("/upsell") ?? "";
    expect(upsell).toContain("/videos/upsell-1-vsl-ES.mp4");
    expect(upsell).toContain("var REVEAL_SECONDS=80");
    expect(upsell).toContain("ttp_up_seen");
    expect(upsell).toContain('href="/checkout/97"');
    expect(upsell).toContain('href="/checkout/147"');
    expect(upsell).toContain("FREE50");
    expect(upsell).toContain('href="/upsell-2"');

    const upsell2 = funnelHtmlForPath("/upsell-2") ?? "";
    expect(upsell2).toContain("/videos/upsell-2-vsl-ES.mp4");
    expect(upsell2).toContain("var REVEAL_SECONDS=85");
    expect(upsell2).toContain("ttp_up2_seen");
    expect(upsell2).toContain('href="/checkout/sanctuary"');
    expect(upsell2).toContain("$19 USD/mes");
    expect(upsell2).toContain('href="/upsell-3"');
    expect(upsell2).toContain("Santuario Diario");

    const upsell3 = funnelHtmlForPath("/upsell-3") ?? "";
    expect(upsell3).toContain("/videos/upsell-3-vsl-ES.mp4");
    expect(upsell3).toContain("var REVEAL_SECONDS=80");
    expect(upsell3).toContain("ttp_up3_seen");
    expect(upsell3).toContain('href="/checkout/seals"');
    expect(upsell3).toContain("Los 7 Sellos Sagrados");
    expect(upsell3).toContain('href="/members"');
  });
});
