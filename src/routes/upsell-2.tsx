import { createFileRoute } from "@tanstack/react-router";

import { funnelHtmlForPath, funnelHtmlResponse } from "../lib/funnel";

const UPSELL_2_HTML = funnelHtmlForPath("/upsell-2") ?? "";

export const Route = createFileRoute("/upsell-2")({
  server: {
    handlers: {
      GET: () => funnelHtmlResponse(UPSELL_2_HTML),
      HEAD: () => funnelHtmlResponse(UPSELL_2_HTML, "HEAD"),
    },
  },
});
