import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { planPrices } from "./src/pricing";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const base = env.VITE_BASE_PATH || "/";
  if (!/^\/(?:[\w.-]+\/)*$/.test(base))
    throw new Error("VITE_BASE_PATH must be / or a path such as /home/.");
  const site = new URL(
    env.VITE_SITE_URL || new URL(base, "https://preludia.pages.dev/"),
  );
  if (site.protocol !== "https:" || site.search || site.hash)
    throw new Error(
      "VITE_SITE_URL must be a public HTTPS URL without query or hash.",
    );
  if (!site.pathname.endsWith("/")) site.pathname += "/";
  if (site.pathname !== base)
    throw new Error(
      "VITE_SITE_URL must end with the configured VITE_BASE_PATH.",
    );
  return {
    base,
    plugins: [
      react(),
      {
        name: "preludia-metadata",
        transformIndexHtml(html) {
          return html
            .replaceAll("__SITE_URL__", site.href)
            .replaceAll("__STARTING_PRICE__", planPrices.Esencial);
        },
        generateBundle() {
          this.emitFile({
            type: "asset",
            fileName: "robots.txt",
            source: `User-agent: *\nAllow: /\nSitemap: ${site.href}sitemap.xml\n`,
          });
        },
      },
    ],
    build: { target: "es2022", sourcemap: false, cssCodeSplit: false },
  };
});
