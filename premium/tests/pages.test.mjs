import assert from "node:assert/strict";
import { test } from "node:test";
import { onRequest } from "../pages/functions/api/[[path]].js";

const origin = "https://preludia-premium.pages.dev";

test("Pages passes the original request and response through the service binding", async () => {
  const request = new Request(origin + "/api/photos?consent=yes", {
    method: "POST",
    headers: { Origin: origin, Authorization: "Bearer test-only" },
    body: new Uint8Array([1, 2, 3]),
  });
  const response = new Response(null, {
    status: 201,
    headers: { "Cache-Control": "no-store" },
  });
  const env = {
    API: {
      fetch(req) {
        assert.equal(req, request);
        return response;
      },
    },
  };
  assert.equal(await onRequest({ request, env }), response);
});

test("deployment previews and missing bindings cannot reach production", async () => {
  const request = new Request(origin + "/api/health");
  const preview = new Request(
    "https://preview.preludia-premium.pages.dev/api/health",
  );
  const env = { API: { fetch: () => assert.fail("unexpected call") } };
  assert.equal((await onRequest({ request: preview, env })).status, 404);
  assert.equal((await onRequest({ request, env: {} })).status, 404);
});
