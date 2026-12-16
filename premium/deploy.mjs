import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { premiumPortal } from "./links.mjs";
import {
  database,
  localConfig,
  productionConfig,
  root,
  wrangler,
} from "./cli.mjs";

const config = JSON.parse(readFileSync(join(root, localConfig), "utf8"));
const pages = JSON.parse(
  wrangler(["pages", "project", "list", "--json"], {
    stdio: ["ignore", "pipe", "inherit"],
  }),
);
if (
  !pages.some(
    (page) =>
      page["Project Name"] === database &&
      page["Project Domains"]
        ?.split(",")
        .map((host) => host.trim())
        .includes(new URL(premiumPortal).hostname),
  )
) {
  throw new Error("Verifica el dominio del proyecto de Premium en Pages.");
}
const databases = JSON.parse(
  wrangler(["d1", "list", "--json"], { stdio: ["ignore", "pipe", "inherit"] }),
);
const match = databases.find(({ name }) => name === database);
if (!match) {
  throw new Error(
    `No se encontró la base ${database}. Créala una vez en Workers Free con wrangler d1 create ${database}.`,
  );
}

const vite = join(root, "node_modules", "vite", "bin", "vite.js");
const build = spawnSync(
  process.execPath,
  [vite, "build", "premium/client", "--config", "premium/vite.config.ts"],
  { cwd: root, stdio: "inherit" },
);
if (build.error) throw build.error;
if (build.status !== 0) process.exit(build.status || 1);

mkdirSync(join(root, "premium"), { recursive: true });
config.d1_databases[0].database_name = match.name;
config.d1_databases[0].database_id = match.uuid;
writeFileSync(join(root, productionConfig), JSON.stringify(config, null, 2));
wrangler([
  "d1",
  "migrations",
  "apply",
  "DB",
  "--remote",
  "--config",
  productionConfig,
]);
wrangler(["deploy", "--config", productionConfig]);
wrangler([
  "pages",
  "deploy",
  "--cwd",
  "premium/pages",
  "--branch",
  "main",
  "--project-name",
  database,
]);
for (let attempt = 0; attempt < 8; attempt++) {
  try {
    const response = await fetch(new URL("api/health", premiumPortal), {
      headers: { Origin: new URL(premiumPortal).origin },
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(10000),
    });
    if (response.ok && (await response.json()).ok === true) {
      console.log("Premium publicado y verificado en " + premiumPortal);
      break;
    }
  } catch {
    // A new Pages deployment may still be propagating.
  }
  if (attempt === 7) throw new Error("Revisa el binding de Premium en Pages.");
  await sleep(5000);
}
