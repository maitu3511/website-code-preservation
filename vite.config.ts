// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// The original site's index.css starts with remote font @imports, which this CSS pipeline
// rejects. The same fonts are loaded via <link> in __root.tsx, so drop them at build time
// without touching the original file.
const stripRemoteCssImports = {
  name: "strip-remote-css-imports",
  enforce: "pre" as const,
  transform(code: string, id: string) {
    if (!id.includes("/src/site/") || !id.split("?")[0]!.endsWith(".css")) return null;
    return { code: code.replace(/^@import\s+url\(['"]?https?:[^)]*\)\s*;\s*$/gm, ""), map: null };
  },
};

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: { plugins: [stripRemoteCssImports] },
});
