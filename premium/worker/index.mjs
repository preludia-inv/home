import { isStillWebp } from "./webp.mjs";

const secureHeaders = {
  "Cache-Control": "private, no-store",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
  "Cross-Origin-Resource-Policy": "same-origin",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
};
const photoLimit = 256 * 1024;
const uuid = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";
const familyRoute = new RegExp(
  `^/api/host/families/(${uuid})(?:/(rotate|check-in))?$`,
);
const hostPhotoRoute = new RegExp(`^/api/host/photos/(${uuid})$`);
const photoRoute = new RegExp(`^/api/photos/(${uuid})$`);
const operationKey = new RegExp(`^${uuid}$`, "i");

const familyColumns =
  'id, name, seats, table_name AS "table", response, checked_in_at AS checkedInAt';
const guestFamilyColumns =
  'name, seats, table_name AS "table", response, checked_in_at AS checkedInAt';
const photoColumns = "id, status, created_at AS createdAt";

class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function json(value, status = 200) {
  return Response.json(value, { status, headers: secureHeaders });
}

function unavailable() {
  throw new ApiError(404, "No encontramos ese recurso.");
}

function accessDenied() {
  throw new ApiError(401, "El acceso es inválido o ya no está disponible.");
}

function badRequest(message = "Revisa los datos e inténtalo de nuevo.") {
  throw new ApiError(400, message);
}

function conflict(message) {
  throw new ApiError(409, message);
}

function statement(db, query, ...values) {
  return db.prepare(query).bind(...values);
}

function startToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return btoa(String.fromCharCode(...bytes))
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replace(/=+$/, "");
}

export async function sha256Hex(value) {
  const bytes =
    typeof value === "string" ? new TextEncoder().encode(value) : value;
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function readBody(request, limit) {
  if (!request.body) return new Uint8Array();
  const reader = request.body.getReader();
  const bytes = new Uint8Array(limit);
  let size = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) return bytes.subarray(0, size);
      if (size + value.byteLength > limit) {
        void reader.cancel().catch(() => {});
        throw new ApiError(
          413,
          "El archivo o mensaje supera el tamaño permitido.",
        );
      }
      bytes.set(value, size);
      size += value.byteLength;
    }
  } finally {
    reader.releaseLock();
  }
}

function mediaType(request) {
  return request.headers
    .get("Content-Type")
    ?.split(";", 1)[0]
    .trim()
    .toLowerCase();
}

async function readJson(request) {
  if (mediaType(request) !== "application/json") {
    throw new ApiError(415, "El mensaje debe estar en formato JSON.");
  }
  const bytes = await readBody(request, 4096);
  try {
    const data = JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(bytes),
    );
    if (data && typeof data === "object" && !Array.isArray(data)) return data;
  } catch {
    // Use the same error for invalid UTF-8 and invalid JSON.
  }
  badRequest();
}

function checkOrigin(request, url) {
  const origin = request.headers.get("Origin");
  const site = request.headers.get("Sec-Fetch-Site");
  if (
    (origin !== null && origin !== url.origin) ||
    (site && !["same-origin", "none"].includes(site))
  ) {
    throw new ApiError(403, "Abre el portal de Preludia para continuar.");
  }
}

async function authorize(request, db, scope) {
  const token = request.headers
    .get("Authorization")
    ?.match(/^Bearer ([A-Za-z0-9_-]{43})$/i)?.[1];
  if (!token) accessDenied();
  const hash = await sha256Hex(token);

  if (scope !== "guest") {
    const host = await statement(
      db,
      "SELECT id, title, photo_uploads_open FROM events WHERE host_token_hash = ?",
      hash,
    ).first();
    if (host) return { scope: "host", hash, event: host };
  }
  if (scope !== "host") {
    const guest = await statement(
      db,
      `SELECT e.id AS eventId, e.title, e.photo_uploads_open, f.id, f.name, f.seats,
       f.table_name AS "table", f.response, f.checked_in_at AS checkedInAt
       FROM families f JOIN events e ON e.id = f.event_id WHERE f.token_hash = ?`,
      hash,
    ).first();
    if (guest) {
      const { eventId, title, photo_uploads_open, ...family } = guest;
      return {
        scope: "guest",
        hash,
        event: { id: eventId, title, photo_uploads_open },
        family,
      };
    }
  }
  accessDenied();
}

function publicEvent(event, host = false) {
  const publicData = {
    title: event.title,
    photoUploadsOpen: Boolean(event.photo_uploads_open),
  };
  return host ? { ...publicData, id: event.id } : publicData;
}

function guestFamily({ name, seats, table, response, checkedInAt }) {
  return { name, seats, table, response, checkedInAt };
}

async function hostOverview(db, event) {
  const [families, photos] = await db.batch([
    statement(
      db,
      `SELECT ${familyColumns} FROM families WHERE event_id = ? ORDER BY name COLLATE NOCASE, id`,
      event.id,
    ),
    statement(
      db,
      `SELECT ${photoColumns} FROM photos WHERE event_id = ? ORDER BY created_at DESC, id`,
      event.id,
    ),
  ]);
  return json({
    event: publicEvent(event, true),
    families: families.results,
    photos: photos.results,
  });
}

function familyInput(data) {
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const table = typeof data.table === "string" ? data.table.trim() : "";
  const { seats } = data;
  if (!name || [...name].length > 80 || /[\p{Cc}\p{Cs}]/u.test(name)) {
    badRequest("Escribe un nombre de familia de hasta 80 caracteres.");
  }
  if (!Number.isInteger(seats) || seats < 1 || seats > 30) {
    badRequest("El número de cupos debe estar entre 1 y 30.");
  }
  if (
    (![undefined, null].includes(data.table) &&
      typeof data.table !== "string") ||
    [...table].length > 50 ||
    /[\p{Cc}\p{Cs}]/u.test(table)
  )
    badRequest("Escribe una mesa de hasta 50 caracteres.");
  return { name, seats, table: table || null };
}

async function issueOnce(request, db, eventId, mutation) {
  const key = request.headers.get("Idempotency-Key");
  if (key === null) return mutation.first();
  if (!operationKey.test(key))
    badRequest("La identificación de la operación es inválida.");
  const [, result] = await db.batch([
    statement(
      db,
      "INSERT INTO host_operations (event_id, operation_key) VALUES (?, ?)",
      eventId,
      key.toLowerCase(),
    ),
    mutation,
  ]);
  return result.results[0] ?? null;
}

async function updateEvent(request, db, event) {
  const { photoUploadsOpen } = await readJson(request);
  if (typeof photoUploadsOpen !== "boolean") badRequest();
  const updated = await statement(
    db,
    `UPDATE events SET photo_uploads_open = ? WHERE id = ?
    RETURNING id, title, photo_uploads_open`,
    photoUploadsOpen,
    event.id,
  ).first();
  if (!updated) unavailable();
  return json({ event: publicEvent(updated, true) });
}

async function createFamily(request, db, eventId) {
  const { name, seats, table } = familyInput(await readJson(request));
  const token = startToken();
  const hash = await sha256Hex(token);
  const family = await issueOnce(
    request,
    db,
    eventId,
    statement(
      db,
      `INSERT INTO families (id, event_id, name, seats, table_name, token_hash)
     VALUES (?, ?, ?, ?, ?, ?) RETURNING ${familyColumns}`,
      crypto.randomUUID(),
      eventId,
      name,
      seats,
      table,
      hash,
    ),
  );
  return json({ family, token }, 201);
}

async function updateFamily(request, db, eventId, id) {
  const { name, seats, table } = familyInput(await readJson(request));
  const family = await statement(
    db,
    `UPDATE families SET name = ?1, seats = ?2, table_name = ?3
     WHERE id = ?4 AND event_id = ?5
       AND (response IS NULL OR response <= ?2)
       AND (checked_in_at IS NULL OR seats = ?2)
     RETURNING ${familyColumns}`,
    name,
    seats,
    table,
    id,
    eventId,
  ).first();
  if (family) return json({ family });
  const exists = await statement(
    db,
    "SELECT id FROM families WHERE event_id = ? AND id = ?",
    eventId,
    id,
  ).first();
  if (!exists) unavailable();
  conflict(
    "Los cupos no pueden cambiar después del ingreso ni quedar por debajo de las personas confirmadas.",
  );
}

async function rotateFamily(request, db, eventId, id) {
  const token = startToken();
  const hash = await sha256Hex(token);
  const updated = await issueOnce(
    request,
    db,
    eventId,
    statement(
      db,
      "UPDATE families SET token_hash = ? WHERE id = ? AND event_id = ? RETURNING id",
      hash,
      id,
      eventId,
    ),
  );
  if (!updated) unavailable();
  return json({ token });
}

async function checkIn(db, eventId, id) {
  const family = await statement(
    db,
    `UPDATE families SET checked_in_at = coalesce(checked_in_at, strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
     WHERE event_id = ? AND id = ? AND response > 0 RETURNING ${familyColumns}`,
    eventId,
    id,
  ).first();
  if (family) return json({ family });
  const exists = await statement(
    db,
    "SELECT id FROM families WHERE event_id = ? AND id = ?",
    eventId,
    id,
  ).first();
  if (!exists) unavailable();
  conflict("La familia debe confirmar al menos un cupo antes del ingreso.");
}

async function moderatePhoto(request, db, eventId, id) {
  if (request.method === "DELETE") {
    const removed = await statement(
      db,
      "DELETE FROM photos WHERE id = ? AND event_id = ? RETURNING id",
      id,
      eventId,
    ).first();
    if (!removed) unavailable();
    return new Response(null, { status: 204, headers: secureHeaders });
  }

  const { approved } = await readJson(request);
  if (approved !== true) badRequest("Indica que quieres aprobar esta foto.");
  const photo = await statement(
    db,
    `UPDATE photos SET status = 'approved' WHERE id = ? AND event_id = ? RETURNING ${photoColumns}`,
    id,
    eventId,
  ).first();
  if (!photo) unavailable();
  return json({ photo });
}

async function guestOverview(db, auth) {
  const photos = await statement(
    db,
    `SELECT published.id, published.status, published.created_at AS createdAt,
      published.family_id = ?1 AS own FROM photos published
     WHERE published.event_id = ?2 AND (published.status = 'approved' OR published.family_id = ?1)
     ORDER BY published.created_at DESC, published.id`,
    auth.family.id,
    auth.event.id,
  ).all();
  return json({
    event: publicEvent(auth.event),
    family: guestFamily(auth.family),
    photos: photos.results.map((photo) => ({
      ...photo,
      own: Boolean(photo.own),
    })),
  });
}

async function updateResponse(request, db, auth) {
  const { count } = await readJson(request);
  if (!Number.isInteger(count) || count < 0 || count > 30)
    badRequest("Indica un número de asistentes válido.");
  const family = await statement(
    db,
    `UPDATE families SET response = ?1 WHERE id = ?2 AND event_id = ?3 AND token_hash = ?4
       AND ?1 <= seats AND (checked_in_at IS NULL OR response = ?1)
     RETURNING ${guestFamilyColumns}`,
    count,
    auth.family.id,
    auth.event.id,
    auth.hash,
  ).first();
  if (family) return json({ family });
  const current = await statement(
    db,
    "SELECT seats, checked_in_at FROM families WHERE id = ? AND event_id = ? AND token_hash = ?",
    auth.family.id,
    auth.event.id,
    auth.hash,
  ).first();
  if (!current) accessDenied();
  if (current.checked_in_at)
    conflict("La asistencia ya está registrada en la entrada.");
  badRequest("La cantidad supera los cupos de tu invitación.");
}

async function uploadPhoto(request, db, auth) {
  if (mediaType(request) !== "image/webp")
    throw new ApiError(415, "Selecciona una foto en formato WebP.");
  if (!auth.event.photo_uploads_open) conflict("El álbum ya no recibe fotos.");
  const bytes = await readBody(request, photoLimit);
  if (!isStillWebp(bytes))
    badRequest(
      "La foto debe ser un WebP estático, sin metadatos y de hasta 1.600 píxeles por lado.",
    );
  const hash = await sha256Hex(bytes);
  const existing = () =>
    statement(
      db,
      `SELECT ${photoColumns} FROM photos WHERE event_id = ? AND family_id = ? AND content_hash = ?
     AND EXISTS (SELECT 1 FROM families WHERE id = ? AND token_hash = ?)`,
      auth.event.id,
      auth.family.id,
      hash,
      auth.family.id,
      auth.hash,
    ).first();
  const prior = await existing();
  if (prior) return json({ photo: { ...prior, own: true } });

  let photo;
  try {
    photo = await statement(
      db,
      `INSERT INTO photos (id, event_id, family_id, content_hash, image, size_bytes)
      SELECT ?, event_id, id, ?, ?, ? FROM families
      WHERE id = ? AND event_id = ? AND token_hash = ?
      RETURNING ${photoColumns}`,
      crypto.randomUUID(),
      hash,
      bytes,
      bytes.byteLength,
      auth.family.id,
      auth.event.id,
      auth.hash,
    ).first();
  } catch (error) {
    if (
      String(error.message).includes("quota") ||
      String(error.message).includes("UNIQUE")
    ) {
      const duplicate = await existing();
      if (duplicate) return json({ photo: { ...duplicate, own: true } });
    }
    throw error;
  }
  if (!photo) accessDenied();
  return json({ photo: { ...photo, own: true } }, 201);
}

async function photoResponse(db, auth, id) {
  const photo = await statement(
    db,
    `SELECT image FROM photos WHERE id = ? AND event_id = ? AND (? = 1 OR status = 'approved')`,
    id,
    auth.event.id,
    auth.scope === "host",
  ).first();
  if (!photo) unavailable();
  return new Response(Uint8Array.from(photo.image), {
    headers: { ...secureHeaders, "Content-Type": "image/webp" },
  });
}

async function api(request, env, url) {
  checkOrigin(request, url);
  const { pathname } = url;
  const { method } = request;
  if (!env.DB) throw new ApiError(503, "El portal aún no está disponible.");
  const db = env.DB;
  if (pathname === "/api/health" && method === "GET") {
    const ready = await db
      .prepare(
        `
      SELECT 1
      FROM sqlite_master
      WHERE type = 'trigger' AND name = 'expire_host_operations'
    `,
      )
      .first();
    if (!ready) throw new ApiError(503, "El portal aún no está disponible.");
    return json({ ok: true });
  }

  const family = pathname.match(familyRoute);
  const photo = pathname.match(hostPhotoRoute);
  if (
    pathname === "/api/host" ||
    pathname === "/api/host/families" ||
    family ||
    photo
  ) {
    const { event } = await authorize(request, db, "host");
    if (pathname === "/api/host" && method === "GET")
      return hostOverview(db, event);
    if (pathname === "/api/host" && method === "PATCH")
      return updateEvent(request, db, event);
    if (pathname === "/api/host/families" && method === "POST")
      return createFamily(request, db, event.id);
    if (family) {
      const [, id, action] = family;
      if (!action && method === "PATCH")
        return updateFamily(request, db, event.id, id);
      if (action === "rotate" && method === "POST")
        return rotateFamily(request, db, event.id, id);
      if (action === "check-in" && method === "POST")
        return checkIn(db, event.id, id);
    }
    if (photo && ["PATCH", "DELETE"].includes(method))
      return moderatePhoto(request, db, event.id, photo[1]);
  }

  if (
    ["/api/guest", "/api/guest/rsvp", "/api/guest/photos"].includes(pathname)
  ) {
    const auth = await authorize(request, db, "guest");
    if (pathname === "/api/guest" && method === "GET")
      return guestOverview(db, auth);
    if (pathname === "/api/guest/rsvp" && method === "PUT")
      return updateResponse(request, db, auth);
    if (pathname === "/api/guest/photos" && method === "POST")
      return uploadPhoto(request, db, auth);
  }

  const image = pathname.match(photoRoute);
  if (image && method === "GET")
    return photoResponse(db, await authorize(request, db, "either"), image[1]);
  unavailable();
}

function handleError(error) {
  if (error instanceof ApiError)
    return json({ error: error.message }, error.status);

  const message = String(error?.message ?? "");
  const conflicts = {
    "host_operations.event_id":
      "La operación ya se realizó. Actualiza el panel. Si necesitas el enlace, genera uno nuevo.",
    family_checked_in: "La asistencia ya está registrada en la entrada.",
    photo_uploads_closed: "El álbum ya no recibe fotos.",
    family_photo_quota: "Esta familia ya subió el máximo de 12 fotos.",
    event_photo_quota: "El álbum alcanzó su capacidad.",
    family_quota: "El evento alcanzó su límite de 200 familias.",
  };
  const match = Object.keys(conflicts).find((key) => message.includes(key));
  if (match) return json({ error: conflicts[match] }, 409);
  if (message.includes("operation_quota")) {
    return json(
      { error: "Se alcanzó el límite de operaciones. Inténtalo más tarde." },
      429,
    );
  }

  return json(
    { error: "El portal no pudo completar la operación. Inténtalo más tarde." },
    503,
  );
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api" && !url.pathname.startsWith("/api/"))
      return env.ASSETS.fetch(request);
    try {
      return await api(request, env, url);
    } catch (error) {
      return handleError(error);
    }
  },
};
