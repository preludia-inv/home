import {
  readFile,
  readdir,
  stat,
  mkdir,
  writeFile,
  access,
} from "node:fs/promises";
import { join } from "node:path";
import { strict as assert } from "node:assert";

const site = "https://preludia.pages.dev/";
const files = await readdir("dist", { recursive: true, withFileTypes: true });
const assets = files.filter((file) => file.isFile());
assert(
  assets.length <= 20000,
  "El build supera los 20.000 archivos de Pages Free.",
);
let total = 0;
for (const file of assets) {
  const { size } = await stat(join(file.parentPath, file.name));
  assert(size <= 25 * 1024 ** 2, file.name + " supera los 25 MiB.");
  total += size;
}
const sitemap = await readFile("dist/sitemap.xml", "utf8");
const routes = Array.from(
  sitemap.matchAll(/<loc>([^<]+)<\/loc>/g),
  (m) => m[1],
);
assert.equal(routes[0], site);
assert.equal(new Set(routes).size, routes.length);
assert.equal(
  routes.length,
  assets.filter((file) => file.name === "index.html").length,
);
assert.equal(
  routes.filter((url) => url.startsWith(site + "demos/")).length,
  50,
);
assert.equal(
  routes.filter((url) => url.startsWith(site + "regalos/")).length,
  10,
);
await access("dist/404.html");
const home = await readFile("dist/index.html", "utf8");
assert(
  home.includes('id="studio"') && home.includes('href="#studio"'),
  "Falta el acceso a Studio.",
);
assert(
  home.includes('action="https://preludia-studio.pages.dev/"') &&
    home.includes('href="https://preludia-studio.pages.dev/"'),
  "Revisa el destino de Studio.",
);
assert.doesNotMatch(
  home,
  /(?:href|action)="https:\/\/[^"]+\.workers\.dev[/"]/i,
  "El Home aún dirige a un dominio de Workers.",
);
assert(
  !/#(?:acceso|host|equipo|family)=[\w-]{43}/.test(home),
  "No publiques enlaces privados.",
);
await access("dist/images/preludia-studio.webp");
assert.match(
  home,
  /https:\/\/wa\.me\/[1-9]\d{7,14}\?/,
  "Falta el número comercial.",
);
for (const url of routes) {
  assert(url.startsWith(site));
  const path = url.slice(site.length);
  assert(
    /^(?:(?:demos|regalos)\/[a-z0-9-]+\/)?$/.test(path),
    "Ruta inválida " + path,
  );
  const html = await readFile(join("dist", path, "index.html"), "utf8");
  assert(html.includes('<link rel="canonical" href="' + url + '"'), url);
  assert(!html.includes("/home/assets/"));
  const image = html.match(/property="og:image"\s+content="([^"]+)"/)?.[1];
  assert(image?.startsWith(site), "Portada ausente " + url);
  await access(join("dist", image.slice(site.length)));
  // The destination is always a known catalog URL. Preserve campaign parameters and old #demo-... links.
  const legacy = join(".legacy", path);
  await mkdir(legacy, { recursive: true });
  await writeFile(
    join(legacy, "index.html"),
    [
      '<!doctype html><html lang="es"><meta charset="utf-8">',
      '<meta name="viewport" content="width=device-width,initial-scale=1">',
      '<title>Preludia · Nueva dirección</title><meta name="robots" content="noindex">',
      '<link rel="canonical" href="' + url + '">',
      '<script>location.replace("' +
        url +
        '"+location.search+location.hash)</script>',
      '<noscript><meta http-equiv="refresh" content="0;url=' +
        url +
        '"></noscript>',
      '<p>Preludia cambió de dirección. <a href="' +
        url +
        '">Continuar en Preludia</a></p></html>',
    ].join("\n"),
  );
}
console.log(
  routes.length +
    " páginas, " +
    assets.length +
    " archivos, " +
    (total / 1e6).toFixed(2) +
    " MB.",
);
