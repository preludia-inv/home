import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import {
  database,
  localConfig,
  productionConfig,
  root,
  wrangler,
} from "./cli.mjs";

const config = JSON.parse(readFileSync(join(root, localConfig), "utf8"));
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
