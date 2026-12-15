import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./styles.css";
import "./experiences.css";
import "./demo-routes.css";
import "./demo-presentation.css";
import "./demo-themes.css";
import App from "./App";
import { demoIdFromPath } from "./lib/demo-pages";
import { giftFromPath } from "./gifts";

import "./invitation-viewer.css";
import "./components/print-albums.css";

const root = document.getElementById("root")!;
const demoId = demoIdFromPath(window.location.pathname);
const gift = giftFromPath(window.location.pathname);
async function page() {
  if (gift) {
    const { GiftPage } = await import("./components/GiftPage");
    return <GiftPage gift={gift} />;
  }
  if (demoId) {
    const { StandaloneInvitation } =
      await import("./components/StandaloneInvitation");
    return <StandaloneInvitation demoId={demoId} />;
  }
  return <App />;
}
void page().then((content) => {
  const app = <StrictMode>{content}</StrictMode>;
  if (root.querySelector("main")) hydrateRoot(root, app);
  else createRoot(root).render(app);
});
