import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useState } from "react";

// The original website (src/site) is rendered unchanged, client-side, just like its own main.tsx.
// Loaded via glob so the project's strict type checks skip the original (unmodified) site code.
const siteModules = import.meta.glob<{ default: React.ComponentType }>("/src/site/SiteRoot.tsx");
const SiteApp = lazy(() => siteModules["/src/site/SiteRoot.tsx"]!());

const TITLE = "SMD Nexa Solution | Web Development, Performance Marketing & SEO Agency";
const DESC =
  "Modern digital marketing and web solutions agency offering web design & development, SEO, digital marketing, branding, and high-velocity business growth.";
const IMG =
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&h=630&q=80";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:image", content: IMG },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: IMG },
    ],
  }),
  component: Index,
});

export function Index() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return (
    <Suspense fallback={null}>
      <SiteApp />
    </Suspense>
  );
}
