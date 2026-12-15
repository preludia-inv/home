import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const [output = "dist", server = ".prerender"] = process.argv.slice(2);
const { demoPages, giftPages, render } = await import(
  pathToFileURL(resolve(server, "prerender.js")).href
);
const file = resolve(output, "index.html");
const template = await readFile(file, "utf8");
const placeholder = "<!--prerender-->";
const canonicalTag = /<link rel="canonical" href="([^"]+)"\s*\/?>/;
const site = template.match(canonicalTag)?.[1];

if (!site || !template.includes(placeholder)) {
  throw new Error("Missing canonical URL or prerender placeholder.");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function demoHtml(demo) {
  const canonical = new URL(demo.path, site).href;
  const image = new URL(demo.image, site).href;
  const metadata = new Map([
    ["description", demo.description],
    ["og:title", demo.title],
    ["og:description", demo.description],
    ["og:url", canonical],
    ["og:image", image],
    ["og:image:alt", demo.imageAlt],
    ["twitter:title", demo.title],
    ["twitter:description", demo.description],
    ["twitter:image", image],
  ]);

  return template
    .replace(
      /<title>[^<]*<\/title>/,
      () => `<title>${escapeHtml(demo.title)}</title>`,
    )
    .replace(
      canonicalTag,
      () => `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    )
    .replace(
      /<meta\s+(name|property)="([^"]+)"\s+content="[^"]*"\s*\/?>/g,
      (tag, kind, key) =>
        metadata.has(key)
          ? `<meta ${kind}="${key}" content="${escapeHtml(metadata.get(key))}" />`
          : tag,
    )
    .replace(
      /<p class="no-script-note">[^<]*<\/p>/,
      '<p class="no-script-note">Activa JavaScript para explorar esta experiencia de muestra.</p>',
    )
    .replace(placeholder, () => render(demo.id));
}

await writeFile(
  file,
  template.replace(placeholder, () => render()),
);
const pages = [...demoPages, ...giftPages];
const urls = [site, ...pages.map((page) => new URL(page.path, site).href)];
await writeFile(
  resolve(output, "sitemap.xml"),
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls
      .map((url) => "<url><loc>" + escapeHtml(url) + "</loc></url>")
      .join("") +
    "</urlset>",
);
await Promise.all(
  pages.map(async (demo) => {
    const folder = resolve(output, demo.path);
    await access(resolve(output, demo.image));
    await mkdir(folder, { recursive: true });
    await writeFile(resolve(folder, "index.html"), demoHtml(demo));
  }),
);
console.log(
  `Prerendered Preludia, ${demoPages.length} invitations and ${giftPages.length} gifts in ${output}/.`,
);
