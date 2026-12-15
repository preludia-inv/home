import { useEffect, useRef, useState } from "react";
import { demos } from "../demos";
import type { ComponentType } from "react";
import type { DemoProps } from "./demo-parts";
import { Icon } from "./Icon";
import { PremiumDemo } from "./PremiumDemo";
import { Jump } from "./demo-parts";
import { asset } from "../config";
import { demoPagePath } from "../lib/demo-pages";
import { Blueprint, Tassel, graduationRoutes } from "./Graduation";
import { Timepiece, Toast, anniversaryRoutes } from "./Anniversaries";
import { graduationSoundtracks } from "../graduations";
import { anniversarySoundtracks } from "../anniversaries";
import { Picnic, Dice } from "./Reunions";
import { gatheringRoutes } from "./Gatherings";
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
  ...gatheringRoutes,
  ...graduationRoutes,
  ...anniversaryRoutes,
  plano: Blueprint,
  birrete: Tassel,
  reloj: Timepiece,
  brindis: Toast,
  mantel: Picnic,
  tablero: Dice,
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

const soundtracks: Readonly<Record<string, string>> = {
  fogata: "Tras la montaña",
  pasta: "Amasar el domingo",
  pista: "Neón en la pista",
  club: "Una página más",
  terraza: "Tarde de patio",
  karaoke: "En el último coro",
  huerta: "Sol de balcón",
  ruta: "Kilómetro cero",
  ...graduationSoundtracks,
  ...anniversarySoundtracks,
  plano: "Luz de estudio",
  birrete: "Primer latido",
  reloj: "Bolero del domingo",
  brindis: "Ciudad en ámbar",
  mantel: "Migas al sol",
  tablero: "Seis de seis",
  jardin: "Herbario",
  cine: "Antes del estreno",
  orbita: "Primera luz",
  arcade: "Un nivel más",
  marea: "Brisa de regreso",
  correo: "Una carta más",
  cordillera: "Entre montañas",
  vinilo: "La cara que falta",
  archivo: "Domingo temprano",
  atelier: "A la luz de la mesa",
  origami: "Primer pliegue",
  vitral: "Luz de la tarde",
  runway: "La última pasada",
  mariposa: "Alas de papel",
  mixtape: "Lado de verano",
  manga: "La viñeta final",
  aurora: "Luz boreal",
  cereza: "Batido de cereza",
  selva: "Sendero de faroles",
  glaseado: "La primera porción",
};

export function InvitationDemo({
  demo,
  onStart,
  standalone = false,
}: {
  demo: (typeof demos)[number];
  onStart?: () => void;
  standalone?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const [shareUrl, setShareUrl] = useState("");
  const [playing, setPlaying] = useState(false);
  const [musicError, setMusicError] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const soundtrack = soundtracks[demo.id];
  const Route = routes[demo.id];
  const preview = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!standalone) return;
    const revealPreview = () => {
      if (location.hash === `#premium-${demo.id}`) preview.current?.showModal();
    };
    revealPreview();
    window.addEventListener("hashchange", revealPreview);
    return () => window.removeEventListener("hashchange", revealPreview);
  }, [standalone, demo.id]);

  async function share() {
    const url = new URL(demoPagePath(demo.id), window.location.origin).href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setShareUrl(url);
    }
  }

  async function toggleMusic() {
    const player = audio.current;
    if (!player) return;
    if (!player.paused) {
      player.pause();
      return;
    }
    setMusicError(false);
    try {
      await player.play();
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setMusicError(true);
    }
  }

  return (
    <div className={`experience experience-${demo.id}`}>
      <div className="experience-top">
        <div className="experience-label">
          {standalone ? (
            <a
              href={asset("#inspiracion")}
              aria-label="Volver al portafolio de Preludia"
            >
              Preludia
            </a>
          ) : (
            <span>Preludia</span>
          )}
          <small>Demo ficticia</small>
        </div>
        <nav className="experience-tools" aria-label="Accesos de la invitación">
          <Jump to={demo.id === "orbita" ? "orbit-fecha" : `datos-${demo.id}`}>
            Datos
          </Jump>
          <Jump to={`rsvp-${demo.id}`}>Confirmar</Jump>
          <Jump to={`album-${demo.id}`}>Álbum</Jump>
          {soundtrack && (
            <button
              type="button"
              className="experience-audio"
              aria-pressed={playing}
              aria-label={playing ? "Pausar música" : "Reproducir música"}
              title={`${playing ? "Pausar" : "Reproducir"} «${soundtrack}»`}
              onClick={() => void toggleMusic()}
            >
              <span aria-hidden="true" className="sound-bars">
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
            </button>
          )}
          <button
            type="button"
            aria-label={copied ? "Enlace copiado" : "Copiar enlace"}
            onClick={() => void share()}
          >
            <Icon name="link" />{" "}
            <span>{copied ? "Enlace copiado" : "Copiar enlace"}</span>
          </button>
        </nav>
      </div>
      <span role="status" className="album-sr">
        {musicError
          ? "La música no pudo reproducirse. Puedes intentarlo otra vez."
          : copied
            ? "Enlace copiado"
            : ""}
      </span>
      {soundtrack && (
        <audio
          ref={audio}
          src={asset(`audio/${demo.id}.mp3`)}
          preload="none"
          loop
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      )}
      {shareUrl && (
        <input
          aria-label="Enlace de esta demo"
          className="experience-share"
          readOnly
          value={shareUrl}
          onFocus={(event) => event.currentTarget.select()}
        />
      )}
      <div className={`demo-route demo-route-${demo.id}`}>
        <Route demo={demo} />
      </div>
      <dialog
        ref={preview}
        className="pass-preview"
        aria-label="Simulador de Premium"
        onCancel={(event) => event.stopPropagation()}
        onClose={() => {
          if (standalone && location.hash === `#premium-${demo.id}`) {
            history.replaceState(null, "", location.pathname + location.search);
          }
        }}
      >
        <button
          type="button"
          className="preview-close"
          onClick={() => preview.current?.close()}
        >
          Volver a la invitación <Icon name="close" />
        </button>
        <PremiumDemo demo={demo} />
      </dialog>
      <footer className="experience-end">
        {standalone && (
          <p className="standalone-disclosure">
            Invitación de muestra · celebración ficticia
          </p>
        )}
        <a
          href={standalone ? asset("#solicitud") : "#solicitud"}
          onClick={onStart}
          className="button button-dark"
        >
          Consultar por mi invitación <Icon name="arrow" />
        </a>
      </footer>
    </div>
  );
}
