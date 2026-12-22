import { createFileRoute } from "@tanstack/react-router";

import { funnelHtmlForPath, funnelHtmlResponse } from "../lib/funnel";

const UPSELL_3_HTML = funnelHtmlForPath("/upsell-3") ?? "";

export const Route = createFileRoute("/upsell-3")({
  server: {
    handlers: {
      GET: () => funnelHtmlResponse(UPSELL_3_HTML),
      HEAD: () => funnelHtmlResponse(UPSELL_3_HTML, "HEAD"),
    },
  },
});
