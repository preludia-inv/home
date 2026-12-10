import { renderToString } from "react-dom/server";
import App, { StandaloneInvitation } from "./App";
import { demos } from "./demos";
import { demoPagePath } from "./lib/demo-pages";
import type { DemoId } from "./lib/demo-pages";

const eventDate = new Intl.DateTimeFormat("es-CO", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "America/Bogota",
});

export const demoPages = demos.map((demo) => ({
  id: demo.id,
  path: demoPagePath(demo.id).slice(import.meta.env.BASE_URL.length),
  title: `${demo.names} · ${demo.title} | Preludia`,
  description: `Demo ficticia de ${demo.type === "Bodas" ? "boda" : "quince años"}. ${eventDate.format(new Date(demo.date))} · ${demo.venue}, ${demo.city}. ${demo.concept}.`,
  image: `images/social/${demo.id}.jpg`,
  imageAlt: `Retrato de ${demo.names} · ${demo.title}`,
}));

export function render(demoId?: DemoId) {
  return renderToString(
    demoId ? <StandaloneInvitation demoId={demoId} /> : <App />,
  );
}
