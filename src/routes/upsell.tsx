import { createFileRoute } from "@tanstack/react-router";

import { funnelHtmlForPath, funnelHtmlResponse } from "../lib/funnel";

const UPSELL_HTML = funnelHtmlForPath("/upsell") ?? "";

export const Route = createFileRoute("/upsell")({
  server: {
    handlers: {
      GET: () => funnelHtmlResponse(UPSELL_HTML),
      HEAD: () => funnelHtmlResponse(UPSELL_HTML, "HEAD"),
    },
  },
});
