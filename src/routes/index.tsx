import { createFileRoute } from "@tanstack/react-router";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Página Branca" },
      { name: "description", content: "Uma página branca, sem conteúdo visual." },
      { property: "og:title", content: "Página Branca" },
      { property: "og:description", content: "Uma página branca, sem conteúdo visual." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return <main aria-label="Página branca" className="min-h-screen bg-background" />;
}
