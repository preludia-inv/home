import { useState } from "react";
import type { Demo } from "../demos";
import { Calendar, Countdown, DateText, Place } from "./demo-parts";
import type { DemoProps } from "./demo-parts";
import { Icon } from "./Icon";
import "./demo-guest-details.css";

// Timings are illustrative and anchored to the advertised arrival time.
const scheduleMinutes: Record<string, readonly [number, number, number]> = {
  jardin: [0, 60, 150],
  cine: [0, 45, 120],
  marea: [0, 60, 135],
  correo: [0, 60, 120],
  cordillera: [0, 90, 150],
  vinilo: [0, 60, 150],
  archivo: [0, 45, 120],
  atelier: [0, 60, 180],
  origami: [0, 45, 120],
  vitral: [0, 45, 120],
  orbita: [0, 60, 120],
  arcade: [0, 45, 120],
  runway: [0, 60, 120],
  mariposa: [0, 75, 135],
  mixtape: [0, 60, 120],
  manga: [0, 45, 90],
  aurora: [0, 60, 120],
  cereza: [0, 45, 105],
  selva: [0, 75, 135],
  glaseado: [0, 60, 110],
};

const countdownInRoute = new Set([
  "jardin",
  "marea",
  "origami",
  "orbita",
  "mariposa",
  "aurora",
]);

const timeZone = "America/Bogota";
const timeFormat = new Intl.DateTimeFormat("es-CO", {
  timeStyle: "short",
  timeZone,
});
const dateFormat = new Intl.DateTimeFormat("es-CO", {
  dateStyle: "long",
  timeZone,
});

function DemoConfirmation({ demo, deadline }: { demo: Demo; deadline: Date }) {
  const [name, setName] = useState("Camila Gómez");
  const [attending, setAttending] = useState(true);
  const [companions, setCompanions] = useState(0);
  const total = companions + 1;
  const message = attending
    ? `Confirmo mi asistencia. Seremos ${total} ${total === 1 ? "persona en total" : "personas en total"}.`
    : "Gracias por la invitación. No podré asistir.";
  const titleId = `rsvp-title-${demo.id}`;
  const messageId = `rsvp-message-${demo.id}`;

  return (
    <section
      className="guest-confirmation"
      aria-labelledby={titleId}
      id={`rsvp-${demo.id}`}
      tabIndex={-1}
    >
      <h3 id={titleId}>Prueba la confirmación</h3>
      <p className="guest-deadline">
        <strong>Fecha límite de confirmación</strong>
        <time dateTime={deadline.toISOString()}>
          {dateFormat.format(deadline)}
        </time>
      </p>
      <div className="guest-reply-inputs">
        <label>
          Nombre de ejemplo
          <input
            value={name}
            maxLength={60}
            autoComplete="off"
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <fieldset>
          <legend>¿Asistirás?</legend>
          <div className="guest-reply-choices">
            <label>
              <input
                name={`guest-attendance-${demo.id}`}
                type="radio"
                checked={attending}
                onChange={() => setAttending(true)}
              />
              Asistiré
            </label>
            <label>
              <input
                name={`guest-attendance-${demo.id}`}
                type="radio"
                checked={!attending}
                onChange={() => setAttending(false)}
              />
              No asistiré
            </label>
          </div>
        </fieldset>
        {attending && (
          <label>
            Acompañantes
            <select
              value={companions}
              onChange={(event) => setCompanions(Number(event.target.value))}
            >
              <option value={0}>Sin acompañantes</option>
              <option value={1}>1 acompañante</option>
              <option value={2}>2 acompañantes</option>
              <option value={3}>3 acompañantes</option>
              <option value={4}>4 acompañantes</option>
              <option value={5}>5 acompañantes</option>
            </select>
          </label>
        )}
      </div>
      <div className="guest-message" role="group" aria-labelledby={messageId}>
        <span id={messageId}>
          <Icon name="whatsapp" /> Mensaje de ejemplo
        </span>
        <p>
          Hola, {demo.names}. Soy {name.trim() || "Invitado de ejemplo"}.{" "}
          {message}
        </p>
      </div>
      <p className="guest-form-note">
        La vista previa se queda en esta página.
      </p>
    </section>
  );
}

export function DemoGuestDetails({
  demo,
  confirmationOnly = false,
}: DemoProps & { confirmationOnly?: boolean }) {
  const start = Date.parse(demo.date);
  const deadline = new Date(start - 14 * 86_400_000);
  if (confirmationOnly) {
    return (
      <section className="guest-details guest-details-compact">
        <DemoConfirmation demo={demo} deadline={deadline} />
      </section>
    );
  }
  const times = scheduleMinutes[demo.id] ?? [0, 60, 120];
  const titleId = `datos-title-${demo.id}`;

  return (
    <section
      className="guest-details"
      aria-labelledby={titleId}
      id={`datos-${demo.id}`}
      tabIndex={-1}
    >
      <div className="guest-details-inner">
        <header className="guest-details-heading">
          <h2 id={titleId}>Datos del evento</h2>
          <span>{demo.names}</span>
        </header>
        <div className="guest-details-grid">
          <div className="guest-logistics">
            <div className="guest-datetime">
              <DateText demo={demo} />
              <Calendar demo={demo} label="Añadir al calendario" />
            </div>
            {!countdownInRoute.has(demo.id) && <Countdown demo={demo} />}
            <Place demo={demo} label="Abrir en Google Maps" />
            <div className="guest-schedule">
              <h3>Programa</h3>
              <ol>
                {demo.schedule.map((event, index) => {
                  const time = new Date(start + times[index] * 60_000);
                  return (
                    <li key={event}>
                      <time dateTime={time.toISOString()}>
                        {timeFormat.format(time)}
                      </time>
                      <span>{event}</span>
                    </li>
                  );
                })}
              </ol>
            </div>
            <dl className="guest-attire">
              <dt>Vestuario sugerido</dt>
              <dd>{demo.dress}</dd>
            </dl>
          </div>
          <DemoConfirmation demo={demo} deadline={deadline} />
        </div>
      </div>
    </section>
  );
}
