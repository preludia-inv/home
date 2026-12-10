import { useState } from "react";
import { demos } from "../demos";
import type { ComponentType } from "react";
import type { DemoProps } from "./demo-parts";
import { Icon } from "./Icon";
import {
  Garden,
  Cinema,
  Tide,
  Letters,
  Mountain,
  Vinyl,
  Newspaper,
  Dinner,
  Fold,
  Glass,
} from "./WeddingRoutes";
import {
  Orbit,
  Arcade,
  Runway,
  Wings,
  Tape,
  Comic,
  Aurora,
  Club,
  Forest,
  Cake,
} from "./QuinceRoutes";

const routes = {
  jardin: Garden,
  cine: Cinema,
  marea: Tide,
  correo: Letters,
  cordillera: Mountain,
  vinilo: Vinyl,
  archivo: Newspaper,
  atelier: Dinner,
  origami: Fold,
  vitral: Glass,
  orbita: Orbit,
  arcade: Arcade,
  runway: Runway,
  mariposa: Wings,
  mixtape: Tape,
  manga: Comic,
  aurora: Aurora,
  cereza: Club,
  selva: Forest,
  glaseado: Cake,
} satisfies Record<(typeof demos)[number]["id"], ComponentType<DemoProps>>;

export function InvitationDemo({
  demo,
  onStart,
}: {
  demo: (typeof demos)[number];
  onStart: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const [showLink, setShowLink] = useState(false);
  const Route = routes[demo.id];

  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      setShowLink(true);
    }
  }

  return (
    <div className={`experience experience-${demo.id}`}>
      <div className="experience-top">
        <span>Preludia · Demo ficticia</span>
        <button type="button" onClick={() => void share()}>
          <Icon name="link" /> {copied ? "Enlace copiado" : "Copiar enlace"}
        </button>
      </div>
      {showLink && (
        <input
          aria-label="Enlace de esta demo"
          className="experience-share"
          readOnly
          value={window.location.href}
          onFocus={(event) => event.currentTarget.select()}
        />
      )}
      <div className={`demo-route demo-route-${demo.id}`}>
        <Route demo={demo} />
      </div>
      <footer className="experience-end">
        <a href="#solicitud" onClick={onStart} className="button button-dark">
          Consultar por mi invitación <Icon name="arrow" />
        </a>
      </footer>
    </div>
  );
}
