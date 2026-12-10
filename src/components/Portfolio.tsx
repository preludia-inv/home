import { useState } from "react";
import { demos } from "../demos";
import type { Demo, DemoCategory } from "../demos";
import { DemoArt } from "./DemoArt";
import { Icon } from "./Icon";
import { demoPagePath } from "../lib/demo-pages";

const highlights = new Set(["jardin", "cine", "orbita", "arcade"]);

export function Portfolio({ onOpen }: { onOpen: (demo: Demo) => void }) {
  const [category, setCategory] = useState<DemoCategory>("Bodas");
  const shown = demos.filter((demo) => demo.type === category);
  return (
    <section id="inspiracion" className="inspiration section-spacing">
      <div className="section-shell">
        <div className="section-heading">
          <div>
            <h2>Invitaciones para explorar</h2>
            <p>
              Veinte celebraciones ficticias con su propio diseño y una
              interacción que puedes probar.
            </p>
          </div>
        </div>
        <div
          className="portfolio-filters"
          role="group"
          aria-label="Filtrar invitaciones"
        >
          {(["Bodas", "15 años"] as const).map((type) => (
            <button
              type="button"
              key={type}
              className={category === type ? "filter active" : "filter"}
              aria-pressed={category === type}
              onClick={() => setCategory(type)}
            >
              {type}
            </button>
          ))}
          <span className="portfolio-count" aria-live="polite">
            {shown.length} experiencias de{" "}
            {category === "Bodas" ? "boda" : "quince años"}
          </span>
        </div>
        <div className="portfolio-grid new-portfolio-grid">
          {shown.map((demo) => (
            <article key={demo.id} className="new-portfolio-tile">
              <a
                href={demoPagePath(demo.id)}
                onClick={(event) => {
                  if (
                    event.ctrlKey ||
                    event.metaKey ||
                    event.shiftKey ||
                    event.altKey
                  )
                    return;
                  event.preventDefault();
                  onOpen(demo);
                }}
                aria-label={`Abrir demo: ${demo.title}`}
              >
                <DemoArt demo={demo} />
                <div className="new-portfolio-caption">
                  <div>
                    {highlights.has(demo.id) && (
                      <span className="portfolio-highlight">Demo Premium</span>
                    )}
                    <h3>{demo.title}</h3>
                    <p>{demo.concept}</p>
                  </div>
                  <Icon name="arrow" />
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
