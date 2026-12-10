import { useEffect, useState } from "react";
import { demoMapUrl } from "../demos";
import type { Demo } from "../demos";
import { DemoArt } from "./DemoArt";
import { DemoFeature } from "./DemoFeature";
import { Icon } from "./Icon";

const eventDate = new Intl.DateTimeFormat("es-CO", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "America/Bogota",
});

function Countdown({ date }: { date: string }) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const seconds = Math.max(0, Math.floor((Date.parse(date) - now) / 1000));
  if (!seconds) return <p>La fecha de esta demo ya pasó.</p>;
  const units = [
    [Math.floor(seconds / 86400), "días"],
    [Math.floor(seconds / 3600) % 24, "horas"],
    [Math.floor(seconds / 60) % 60, "min"],
    [seconds % 60, "seg"],
  ] as const;
  return (
    <div
      className="experience-count"
      role="group"
      aria-label="Cuenta regresiva"
    >
      {units.map(([value, label]) => (
        <span key={label}>
          <strong>{String(value).padStart(2, "0")}</strong>
          {label}
        </span>
      ))}
    </div>
  );
}

export function InvitationDemo({
  demo,
  onStart,
}: {
  demo: Demo;
  onStart: () => void;
}) {
  const [response, setResponse] = useState<"yes" | "no" | null>(null);
  const [copied, setCopied] = useState(false);
  const [showLink, setShowLink] = useState(false);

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
      <header className="experience-top">
        <span>Preludia · Demo ficticia</span>
        <button type="button" onClick={share}>
          <Icon name="link" /> {copied ? "Enlace copiado" : "Copiar enlace"}
        </button>
      </header>
      {showLink && (
        <input
          aria-label="Enlace de esta demo"
          className="experience-share"
          readOnly
          value={window.location.href}
          onFocus={(event) => event.currentTarget.select()}
        />
      )}
      <div className="experience-cover">
        <DemoArt demo={demo} eager />
      </div>
      <section className="experience-intro">
        <h2>{demo.title}</h2>
        <p>{demo.invitation}</p>
        <a
          className="experience-action"
          href="#demo-experiencia"
          onClick={(event) => {
            event.preventDefault();
            const feature = document.getElementById("demo-experiencia");
            feature?.focus({ preventScroll: true });
            feature?.scrollIntoView();
          }}
        >
          {demo.action} <span aria-hidden="true">↓</span>
        </a>
      </section>
      <section
        id="demo-experiencia"
        className="experience-feature"
        tabIndex={-1}
        aria-label={demo.concept}
      >
        <h3>{demo.concept}</h3>
        <DemoFeature demo={demo} />
      </section>
      <section className="experience-logistics">
        <div className="experience-date">
          <h3>Guarda la fecha</h3>
          <time dateTime={demo.date}>
            {eventDate.format(new Date(demo.date))}
          </time>
          <Countdown date={demo.date} />
          <p>
            <strong>{demo.venue}</strong>
            <br />
            {demo.city}, Colombia
          </p>
          <a
            className="experience-action"
            href={demoMapUrl(demo)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver ubicación de ejemplo <Icon name="arrow" />
          </a>
        </div>
        <div className="experience-program">
          <h3>Itinerario</h3>
          <ol>
            {demo.schedule.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          <h4>Para vestir</h4>
          <p>{demo.dress}</p>
        </div>
      </section>
      <section className="experience-rsvp">
        <h3>¿Nos acompañas?</h3>
        <p>
          Prueba la confirmación. La demo solo muestra tu elección en pantalla.
        </p>
        <div className="experience-options">
          <button
            type="button"
            aria-pressed={response === "yes"}
            onClick={() => setResponse("yes")}
          >
            Sí, allí estaré
          </button>
          <button
            type="button"
            aria-pressed={response === "no"}
            onClick={() => setResponse("no")}
          >
            No podré asistir
          </button>
        </div>
        <p role="status">
          {response === "yes"
            ? "Ejemplo de respuesta: asistiré."
            : response === "no"
              ? "Ejemplo de respuesta: no asistiré."
              : ""}
        </p>
      </section>
      <footer className="experience-end">
        <a href="#solicitud" onClick={onStart} className="button button-dark">
          Consultar por mi invitación <Icon name="arrow" />
        </a>
      </footer>
    </div>
  );
}
