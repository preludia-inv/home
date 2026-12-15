import { renderToString } from "react-dom/server";
import App from "./App";
import { StandaloneInvitation } from "./components/StandaloneInvitation";
import { demos, occasion } from "./demos";
import { gifts, giftPath } from "./gifts";
import { GiftPage } from "./components/GiftPage";
import { demoPagePath } from "./lib/demo-pages";
import type { DemoId } from "./lib/demo-pages";
import type { Gift } from "./gifts";
import { demoLogistics, formatDemoDateTime } from "./lib/demo-logistics";

export const demoPages = demos.map((demo) => {
  const { sites } = demoLogistics(demo);
  const place = sites.map((site) => site.name).join(" y ");
  const start = formatDemoDateTime(sites[0].arrival);
  return {
    id: demo.id,
    path: demoPagePath(demo.id).slice(import.meta.env.BASE_URL.length),
    title: `${demo.names} · ${demo.title} | Preludia`,
    description: `Demo ficticia de ${occasion[demo.type]}. ${start} · ${place}, ${demo.city}. ${demo.concept}.`,
    image: `images/social/${demo.id}.jpg`,
    imageAlt: `Retrato de ${demo.names} · ${demo.title}`,
  };
});

export const giftPages = gifts.map((gift) => ({
  id: gift.id,
  path: giftPath(gift.id).slice(import.meta.env.BASE_URL.length),
  title: gift.title + " · Regalo digital | Preludia",
  description: gift.description,
  image: "images/social/" + gift.id + ".jpg",
  imageAlt: gift.title + " · " + gift.type,
}));

export function render(demoId?: DemoId | Gift["id"]) {
  const gift = gifts.find((g) => g.id === demoId);
  if (gift) return renderToString(<GiftPage gift={gift} />);
  return renderToString(
    demoId ? <StandaloneInvitation demoId={demoId} /> : <App />,
  );
}
