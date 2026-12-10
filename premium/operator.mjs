import { createHash, randomBytes } from "node:crypto";
import { localConfig, productionConfig, wrangler } from "./cli.mjs";

const [operation, mode, id, value] = process.argv.slice(2);
const remote = mode === "--remote";
const config = remote ? productionConfig : localConfig;
const idPattern = /^[a-z0-9][a-z0-9-]{0,63}$/;
const quote = (text) => "'" + text.replaceAll("'", "''") + "'";

function execute(sql) {
  return JSON.parse(
    wrangler(
      ["d1", "execute", "DB", mode, "--config", config, "--json", "--command", sql],
      { stdio: ["ignore", "pipe", "inherit"] },
    ),
  );
}

if (
  !["create", "rotate", "delete"].includes(operation) ||
  !["--remote", "--local"].includes(mode) ||
  !idPattern.test(id ?? "")
) {
  throw new Error(
    "Uso: premium:event -- <create|rotate|delete> <--local|--remote> <id> [título|confirmación]",
  );
}

if (operation === "delete") {
  if (value !== id)
    throw new Error(
      "Para confirmar el borrado, repite el identificador del evento.",
    );
  const [result] = execute(
    `DELETE FROM events WHERE id = ${quote(id)} RETURNING id;`,
  );
  if (!result?.results?.length)
    throw new Error("No existe un evento con ese identificador.");
  console.log("Evento, familias y fotos eliminados.");
} else {
  const title = value?.trim();
  if (
    operation === "create" &&
    (!title ||
      title.length > 100 ||
      Array.from(title).some((character) => character.charCodeAt(0) < 32))
  ) {
    throw new Error("Usa un título de 1 a 100 caracteres en una sola línea.");
  }
  const portal = new URL(
    remote ? process.env.PRELUDIA_PREMIUM_URL : "http://127.0.0.1:8787/",
  );
  if (
    remote &&
    (portal.protocol !== "https:" ||
      portal.username ||
      portal.password ||
      portal.search ||
      portal.hash)
  ) {
    throw new Error(
      "PRELUDIA_PREMIUM_URL debe ser la dirección HTTPS del portal.",
    );
  }
  const token = randomBytes(32).toString("base64url");
  const hash = quote(createHash("sha256").update(token).digest("hex"));
  const [result] = execute(
    operation === "create"
      ? `INSERT INTO events (id, title, host_token_hash, photo_uploads_open)
         VALUES (${quote(id)}, ${quote(title)}, ${hash}, 1) RETURNING id;`
      : `UPDATE events SET host_token_hash = ${hash} WHERE id = ${quote(id)} RETURNING id;`,
  );
  if (!result?.results?.length)
    throw new Error("No se pudo preparar el acceso al evento.");
  portal.hash = `host=${token}`;
  console.log("Comparte este enlace en privado con el anfitrión.");
  console.log(portal.href);
}
