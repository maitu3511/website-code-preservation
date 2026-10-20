import { createFileRoute } from "@tanstack/react-router";
import { Index } from "./index";

// Any other path (e.g. /about) loads the same site; the site picks the page itself.
export const Route = createFileRoute("/$")({
  head: () => ({
    meta: [
      { title: "SMD Nexa Solution" },
      { name: "description", content: "SMD Nexa Solution – web development, SEO and digital marketing agency." },
      { property: "og:title", content: "SMD Nexa Solution" },
      { property: "og:description", content: "Web development, SEO and digital marketing agency." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
