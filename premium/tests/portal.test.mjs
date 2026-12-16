import assert from "node:assert/strict";
import { randomBytes, randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { after, before, test } from "node:test";
import { getPlatformProxy, unstable_splitSqlQuery } from "wrangler";
import {
  familyPassUrl,
  parsePrivateLink,
  premiumPortal,
  premiumPortalUrl,
} from "../links.mjs";
import worker, { sha256Hex } from "../worker/index.mjs";

const base = "https://portal.example/";
const legacy = "https://preludia-premium.invitacionesweb.workers.dev/";
const webp = Buffer.from(
  "UklGRh4AAABXRUJQVlA4TBEAAAAvAAAAAAfQ//73v/+BiOh/AAA=",
  "base64",
);
let platform;
const token = () => randomBytes(32).toString("base64url");

before(async () => {
  platform = await getPlatformProxy({
    configPath: "premium/wrangler.json",
    persist: false,
    remoteBindings: false,
    envFiles: [],
  });
  const migration = await readFile(
    new URL("../migrations/0001_premium.sql", import.meta.url),
    "utf8",
  );
  await platform.env.DB.batch(
    unstable_splitSqlQuery(migration).map((sql) =>
      platform.env.DB.prepare(sql),
    ),
  );
});

after(async () => platform?.dispose());

async function event(title) {
  const access = token();
  await platform.env.DB.prepare(
    "INSERT INTO events(id,title,host_token_hash) VALUES (?1,?2,?3)",
  )
    .bind(randomUUID(), title, await sha256Hex(access))
    .run();
  return access;
}

async function request(path, access, { method = "GET", body, headers } = {}) {
  const options = { method, headers: new Headers(headers) };
  if (access) options.headers.set("authorization", "Bearer " + access);
  if (body instanceof Uint8Array) {
    options.headers.set("content-type", "image/webp");
    options.body = body;
  } else if (body !== undefined) {
    options.headers.set("content-type", "application/json");
    options.body = JSON.stringify(body);
  }
  return worker.fetch(new Request(new URL(path, base), options), platform.env);
}

function expectStatus(response, status) {
  assert.equal(response.status, status);
  return response;
}

async function createFamily(host, body, key = randomUUID()) {
  return expectStatus(
    await request("api/host/families", host, {
      method: "POST",
      body,
      headers: { "idempotency-key": key },
    }),
    201,
  ).json();
}

test("el operador y los dos portales emiten nuevos pases en Pages", () => {
  assert.equal(premiumPortal, "https://preludia-premium.pages.dev/");
  for (const address of [legacy, premiumPortal]) {
    assert.equal(premiumPortalUrl(address), premiumPortal);
    const location = new URL(address + "?campana=prueba#host=anterior");
    assert.equal(
      familyPassUrl(location, "demo"),
      premiumPortal + "#family=demo",
    );
  }
  assert.equal(premiumPortalUrl(base), base);
  const local = "http://127.0.0.1:8787/";
  assert.equal(familyPassUrl(new URL(local), "demo"), local + "#family=demo");
  for (const value of [
    undefined,
    "",
    local,
    "correo",
    "https://user:pass@portal.example",
    premiumPortal + "#host=secreto",
    legacy + "?host=secreto",
  ])
    assert.equal(premiumPortalUrl(value), null);
});

test("el formulario acepta enlaces privados completos de ambos portales", () => {
  const key = token();
  for (const portal of [legacy, premiumPortal]) {
    const origin = new URL(portal).origin;
    for (const role of ["host", "family"]) {
      for (const address of [legacy, premiumPortal]) {
        const link = address + "#" + role + "=" + key;
        assert.deepEqual(parsePrivateLink(" " + link + " ", origin), {
          role,
          token: key,
        });
      }
    }
    for (const value of [
      key,
      "#host=" + key,
      base + "#host=" + key,
      portal + "#acceso=" + key,
      portal + "#equipo=" + key,
      portal + "#host=" + key.slice(1),
      portal + "#family=" + key + "x",
      portal + "#host=" + key + "&extra=1",
      portal + "?extra=1#host=" + key,
      portal + "x/../#host=" + key,
      portal + "/#family=" + key,
      portal.replace("https:", "http:") + "#family=" + key,
      portal.replace("://", "://user@") + "#host=" + key,
      origin + ".example.org/#host=" + key,
      origin + ":8443/#family=" + key,
    ])
      assert.equal(parsePrivateLink(value, origin), null);
  }
});

test("los enlaces de producción no se procesan en previews ni simuladores", () => {
  const local = "http://127.0.0.1:8787";
  const preview = "https://test.preludia-premium.pages.dev";
  const key = token();
  const fragment = "#family=" + key;
  for (const origin of [local, preview, "https://otro.example"]) {
    assert.equal(parsePrivateLink(premiumPortal + fragment, origin), null);
    assert.equal(parsePrivateLink(legacy + fragment, origin), null);
  }
  assert.equal(parsePrivateLink(preview + "/" + fragment, preview), null);
  assert.deepEqual(parsePrivateLink(local + "/" + fragment, local), {
    role: "family",
    token: key,
  });
});

test("los pases siguen vigentes en ambos portales sin habilitar CORS", async () => {
  const host = await event("Prueba de cambio de dominio");
  const { token: guest } = await createFamily(host, {
    name: "Familia de prueba",
    seats: 1,
    table: null,
  });
  for (const address of [legacy, premiumPortal]) {
    const headers = {
      origin: new URL(address).origin,
      "sec-fetch-site": "same-origin",
    };
    const response = await request(address + "api/host", host, { headers });
    expectStatus(response, 200);
    assert.equal(response.headers.get("access-control-allow-origin"), null);
    expectStatus(
      await request(address + "api/guest/rsvp", guest, {
        method: "PUT",
        headers,
        body: { count: 1 },
      }),
      200,
    );
    const otherOrigin = address === legacy ? premiumPortal : legacy;
    expectStatus(
      await request(otherOrigin + "api/host", host, { headers }),
      403,
    );
  }
});

test("private passes, concurrent RSVP and check-in persist in D1", async () => {
  const host = await event("Boda privada");
  const other = await event("Quince privado");
  const key = randomUUID();
  const { family, token: pass } = await createFamily(
    host,
    {
      name: "Familia de prueba",
      seats: 3,
      table: "Mesa 4",
    },
    key,
  );
  assert.match(pass, /^[\w-]{43}$/);
  const stored = await platform.env.DB.prepare(
    "SELECT token_hash FROM families WHERE id=?",
  )
    .bind(family.id)
    .first("token_hash");
  assert.equal(stored, await sha256Hex(pass));
  assert.notEqual(stored, pass);
  expectStatus(
    await request("api/host/families", host, {
      method: "POST",
      body: { name: "Familia de prueba", seats: 3, table: "Mesa 4" },
      headers: { "idempotency-key": key },
    }),
    409,
  );
  expectStatus(await request("api/health"), 200);
  expectStatus(await request("api/host"), 401);
  expectStatus(await request("api/host", pass), 401);
  expectStatus(await request("api/guest", host), 401);
  expectStatus(
    await request("api/host", host, {
      headers: { origin: "https://otro.example" },
    }),
    403,
  );
  expectStatus(
    await request(`api/host/families/${family.id}/check-in`, other, {
      method: "POST",
    }),
    404,
  );
  expectStatus(
    await request(`api/host/families/${family.id}/check-in`, host, {
      method: "POST",
    }),
    409,
  );
  expectStatus(
    await request("api/guest/rsvp", pass, {
      method: "PUT",
      body: { count: 4 },
    }),
    400,
  );
  const { family: guest } = await expectStatus(
    await request("api/guest/rsvp", pass, {
      method: "PUT",
      body: { count: 2 },
    }),
    200,
  ).json();
  assert.equal(guest.response, 2);
  assert.equal(guest.table, "Mesa 4");

  const checkIn = () =>
    request(`api/host/families/${family.id}/check-in`, host, {
      method: "POST",
    });
  const [first, replay] = await Promise.all([
    checkIn().then((response) => expectStatus(response, 200).json()),
    checkIn().then((response) => expectStatus(response, 200).json()),
  ]);
  assert.ok(first.family.checkedInAt);
  assert.equal(first.family.checkedInAt, replay.family.checkedInAt);
  expectStatus(
    await request("api/guest/rsvp", pass, {
      method: "PUT",
      body: { count: 1 },
    }),
    409,
  );
  const result = await request(`api/host/families/${family.id}/rotate`, host, {
    method: "POST",
    headers: { "idempotency-key": randomUUID() },
  });
  const rotated = await expectStatus(result, 200).json();
  expectStatus(await request("api/guest", pass), 401);
  const privateView = await expectStatus(
    await request("api/guest", rotated.token),
    200,
  ).json();
  assert.equal(privateView.family.response, 2);
  assert.equal(privateView.family.checkedInAt, first.family.checkedInAt);
  assert.equal(
    (await (await request("api/host", other)).json()).families.length,
    0,
  );
});

test("album writes, moderation, access and retries remain isolated by event", async () => {
  const host = await event("Álbum de prueba");
  const other = await event("Celebración separada");
  const guest = (
    await createFamily(host, { name: "Ana", seats: 1, table: null })
  ).token;
  const sibling = (
    await createFamily(host, { name: "Juan", seats: 1, table: null })
  ).token;
  const outsider = (
    await createFamily(other, { name: "Julia", seats: 1, table: null })
  ).token;
  expectStatus(
    await request("api/guest/photos", guest, {
      method: "POST",
      body: new Uint8Array(262145),
    }),
    413,
  );
  expectStatus(
    await request("api/guest/photos", guest, {
      method: "POST",
      body: new Uint8Array([1, 2, 3]),
    }),
    400,
  );
  const newest = await expectStatus(
    await request("api/guest/photos", guest, {
      method: "POST",
      body: webp,
    }),
    201,
  ).json();
  const uploadReplay = await expectStatus(
    await request("api/guest/photos", guest, {
      method: "POST",
      body: webp,
    }),
    200,
  ).json();
  assert.equal(newest.photo.id, uploadReplay.photo.id);
  const id = newest.photo.id;
  const resource = `api/photos/${id}`;
  const moderation = `api/host/photos/${id}`;
  assert.equal(
    (await (await request("api/guest", guest)).json()).photos[0].status,
    "pending",
  );
  assert.equal(
    (await (await request("api/guest", sibling)).json()).photos.length,
    0,
  );
  expectStatus(await request(resource, guest), 404);
  expectStatus(await request(resource, other), 404);
  expectStatus(await request(resource, host), 200);
  expectStatus(
    await request(moderation, other, {
      method: "PATCH",
      body: { approved: true },
    }),
    404,
  );
  expectStatus(
    await request(moderation, host, {
      method: "PATCH",
      body: { approved: true },
    }),
    200,
  );
  const approved = expectStatus(await request(resource, sibling), 200);
  assert.match(approved.headers.get("cache-control"), /no-store/);
  assert.deepEqual(Buffer.from(await approved.arrayBuffer()), webp);
  expectStatus(await request(resource, outsider), 404);
  expectStatus(
    await request("api/host", host, {
      method: "PATCH",
      body: { photoUploadsOpen: false },
    }),
    200,
  );
  expectStatus(
    await request("api/guest/photos", sibling, { method: "POST", body: webp }),
    409,
  );
  expectStatus(await request(moderation, host, { method: "DELETE" }), 204);
  expectStatus(await request(resource, sibling), 404);
});
