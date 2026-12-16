// Pages serves static files directly. Only the canonical site can reach live data.
export function onRequest({ request, env }) {
  if (
    new URL(request.url).origin !== "https://preludia-premium.pages.dev" ||
    !env.API
  ) {
    return Response.json(
      { error: "El acceso está disponible en el portal oficial de Preludia." },
      { status: 404, headers: { "Cache-Control": "no-store" } },
    );
  }
  // Preserve Origin, path, query, body, credentials and the Worker's cache rules.
  return env.API.fetch(request);
}
