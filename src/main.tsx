import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { createRoot } from "react-dom/client";
import "./styles.css";
import "./experiences.css";
import "./demo-routes.css";
import "./demo-presentation.css";
import App from "./App";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);
if (root.querySelector("main")) hydrateRoot(root, app);
else createRoot(root).render(app);
