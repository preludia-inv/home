import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

export const root = fileURLToPath(new URL("../", import.meta.url));
export const localConfig = "premium/wrangler.jsonc";
export const productionConfig = "premium/wrangler.production.json";
export const database = "preludia-premium";

export function wrangler(args, options = {}) {
  const cli = fileURLToPath(
    new URL("../node_modules/wrangler/bin/wrangler.js", import.meta.url),
  );
  const result = spawnSync(process.execPath, [cli, ...args], {
    cwd: root,
    encoding: "utf8",
    stdio: "inherit",
    env: { ...process.env, WRANGLER_HIDE_BANNER: "true" },
    ...options,
  });
  if (result.error) throw result.error;
  if (result.status !== 0)
    throw new Error("Wrangler no completó la operación.");
  return result.stdout;
}
