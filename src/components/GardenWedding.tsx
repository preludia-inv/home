import { useState } from "react";
import { asset } from "../config";
import { Calendar, Countdown, Jump, Place, Reply } from "./demo-parts";
import type { DemoProps } from "./demo-parts";
import "./garden-wedding.css";

const leaves = ["romero", "olivo", "lavanda"] as const;
const gardenPhotos = ["-story-1", "-story-2", "-detail"] as const;

function Branch({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 130"
      fill="none"
      aria-hidden="true"
    >
      <path d="M27 120c18-28 35-59 39-97M65 26c-4-11 2-19 11-24 3 10 0 20-11 24ZM62 44c-16-1-21-10-20-23 13 4 23 11 20 23ZM57 60c4-13 14-19 28-19-4 13-14 20-28 19ZM50 75C34 72 26 63 28 50c14 6 24 12 22 25ZM43 93c4-16 17-23 29-21-5 13-15 23-29 21ZM35 108C20 106 12 97 9 85c16 0 25 10 26 23Z" />
    </svg>
  );
}

export function Garden({ demo }: DemoProps) {
  const [chapter, setChapter] = useState(0);
  const firstName = demo.names.split(" & ")[0];
  const date = new Date(demo.date);
  const dateText = new Intl.DateTimeFormat("es-CO", {
    dateStyle: "long",
    timeZone: "America/Bogota",
  }).format(date);
  const schedule = demo.schedule.map((event, index) => ({
    event,
    time: new Date(date.getTime() + [0, 60, 150][index] * 60_000),
  }));
  const timeFormat = new Intl.DateTimeFormat("es-CO", {
    timeStyle: "short",
    timeZone: "America/Bogota",
  });

  return (
    <div className="garden-invitation">
      <header className="garden-hero">
        <div className="garden-hero-image">
          <img
            src={asset("images/portraits/jardin.webp")}
            alt={`${demo.names}, retrato ficticio de la pareja en el jardín`}
            width="1200"
            height="1600"
            fetchPriority="high"
          />
        </div>
        <nav className="garden-nav" aria-label="Invitación de jardín">
          <span className="garden-monogram" aria-label={demo.names}>
            {firstName[0]} <span>&amp;</span> {demo.names.split(" & ")[1]?.[0]}
          </span>
          <Jump to="garden-story">Nuestra historia</Jump>
          <Jump to="garden-day">La boda</Jump>
          <Jump to="garden-reply">Confirmar</Jump>
        </nav>
        <div className="garden-hero-copy">
          <p className="garden-kicker">Nos casamos</p>
          <p className="garden-names">{demo.names}</p>
          <h2>{demo.title}</h2>
          <time dateTime={demo.date}>{dateText}</time>
          <div className="garden-hero-actions">
            <Jump to="garden-welcome">
              Ver la invitación <span aria-hidden="true">↓</span>
            </Jump>
          </div>
        </div>
      </header>

      <section className="garden-welcome" id="garden-welcome" tabIndex={-1}>
        <Branch className="garden-branch" />
        <div>
          <p className="garden-kicker">Una invitación para ti</p>
          <h3>Lo más bonito será verte ahí.</h3>
          <p>{demo.invitation}</p>
        </div>
        <div className="garden-countdown">
          <p className="garden-kicker">Faltan</p>
          <Countdown demo={demo} />
        </div>
      </section>

      <section className="garden-story" id="garden-story" tabIndex={-1}>
        <div className="garden-story-photo">
          <img
            src={asset(`images/portraits/jardin${gardenPhotos[chapter]}.webp`)}
            alt=""
            width="960"
            height="641"
            loading="lazy"
          />
          <span aria-hidden="true">
            {String(chapter + 1).padStart(2, "0")} /{" "}
            {String(demo.moments.length).padStart(2, "0")}
          </span>
        </div>
        <div className="garden-story-copy">
          <p className="garden-kicker">Nuestra historia</p>
          <h3>Lo que fuimos sembrando.</h3>
          <div
            className="garden-herbs"
            role="group"
            aria-label="Recuerdos de la pareja"
          >
            {demo.moments.map(([plant], index) => (
              <button
                type="button"
                key={plant}
                aria-pressed={chapter === index}
                aria-controls="garden-memory"
                onClick={() => setChapter(index)}
              >
                <span aria-hidden="true">0{index + 1}</span>
                {plant}
              </button>
            ))}
          </div>
          <div id="garden-memory" className="garden-memory" aria-live="polite">
            <div
              key={chapter}
              className={`garden-memory-inner memory-${leaves[chapter]}`}
            >
              <Branch />
              <p>{demo.moments[chapter][1]}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="garden-day" id="garden-day" tabIndex={-1}>
        <div className="garden-day-heading">
          <p className="garden-kicker">El día de la boda</p>
          <h3>Nos vemos entre los árboles.</h3>
          <time dateTime={demo.date}>{dateText}</time>
        </div>
        <figure className="garden-venue-photo">
          <img
            src={asset("images/portraits/jardin-detail.webp")}
            alt="Mesa larga con flores y velas bajo un invernadero al atardecer"
            width="1600"
            height="1000"
            loading="lazy"
          />
          <figcaption>Una mesa bajo el invernadero</figcaption>
        </figure>
        <div className="garden-day-layout">
          <div className="garden-landmarks">
            <h4>El programa</h4>
            <ol>
              {schedule.map(({ event, time }) => (
                <li key={event}>
                  <time dateTime={time.toISOString()}>
                    {timeFormat.format(time)}
                  </time>
                  <b>{event}</b>
                </li>
              ))}
            </ol>
          </div>
          <div className="garden-fieldnotes">
            <div>
              <p className="garden-kicker">Cómo llegar</p>
              <Place demo={demo} label="Abrir el mapa" />
            </div>
            <div>
              <p className="garden-kicker">Qué ponerte</p>
              <p>{demo.dress}</p>
            </div>
            <div>
              <p className="garden-kicker">Regalos</p>
              <p>
                Lo más bonito será compartir el día contigo. Si quieres dejarnos
                algo, escribe una nota para nuestro libro.
              </p>
            </div>
            <Calendar demo={demo} />
          </div>
        </div>
      </section>
      <section className="garden-reply" id="garden-reply" tabIndex={-1}>
        <Branch className="garden-branch" />
        <p className="garden-kicker">Reserva tu lugar</p>
        <Reply
          title="¿Brindas con nosotros?"
          yes="Sí, allí estaré"
          no="No podré asistir"
        />
        <p className="garden-signature">Con cariño, {demo.names}.</p>
      </section>
    </div>
  );
}
