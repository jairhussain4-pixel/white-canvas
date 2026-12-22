import { createFileRoute } from "@tanstack/react-router";

import { funnelHtmlForPath, funnelHtmlResponse } from "../lib/funnel";

const INDEX_HTML = funnelHtmlForPath("/") ?? "";

export const Route = createFileRoute("/")({
  server: {
    handlers: {
      GET: () => funnelHtmlResponse(INDEX_HTML),
      HEAD: () => funnelHtmlResponse(INDEX_HTML, "HEAD"),
    },
  },
  component: FunnelIndexFallback,
});

function FunnelIndexFallback() {
  return (
    <main>
      <a href="/index.html">Tiempo de Prosperar</a>
    </main>
  );
}
