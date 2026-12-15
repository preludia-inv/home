import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { createRoot } from "react-dom/client";
import "./styles.css";
import "./experiences.css";
import "./demo-routes.css";
import "./demo-presentation.css";
import "./demo-themes.css";
import App, { StandaloneInvitation } from "./App";
import { demoIdFromPath } from "./lib/demo-pages";
import "./invitation-viewer.css";
import "./components/print-albums.css";

const root = document.getElementById("root")!;
const demoId = demoIdFromPath(window.location.pathname);
const app = (
  <StrictMode>
    {demoId ? <StandaloneInvitation demoId={demoId} /> : <App />}
  </StrictMode>
);
if (root.querySelector("main")) hydrateRoot(root, app);
else createRoot(root).render(app);
