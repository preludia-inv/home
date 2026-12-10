import { useState } from "react";
import {
  demoLogistics,
  formatDemoDateTime,
  formatDemoTime,
  googleDemoCalendar,
} from "../lib/demo-logistics";
import { Calendar, Countdown, Jump } from "./demo-parts";
import type { DemoProps } from "./demo-parts";
import { Icon } from "./Icon";
import "./demo-guest-details.css";

const countdownInRoute = new Set([
  "jardin",
  "marea",
  "origami",
  "orbita",
  "mariposa",
  "aurora",
]);

const timeZone = "America/Bogota";
const dateFormat = new Intl.DateTimeFormat("es-CO", {
  dateStyle: "long",
  timeZone,
});

export function DemoConfirmation({ demo }: DemoProps) {
  const deadline = new Date(Date.parse(demo.date) - 14 * 86_400_000);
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
      <div className="guest-premium-link">
        <Jump to={`premium-${demo.id}`}>
          Probar el pase familiar de Premium
        </Jump>
      </div>
    </section>
  );
}

export function DemoGuestDetails({
  demo,
  confirmationOnly = false,
}: DemoProps & { confirmationOnly?: boolean }) {
  if (confirmationOnly) {
    return (
      <section className="guest-details guest-details-compact">
        <DemoConfirmation demo={demo} />
      </section>
    );
  }
  const { sites, agenda, access, travel, gifts } = demoLogistics(demo);
  const celebrationStart = sites[0].arrival;
  const multiVenue = sites.length > 1;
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
              <time dateTime={celebrationStart.toISOString()}>
                {formatDemoDateTime(celebrationStart)}
              </time>
              <Calendar demo={demo} label="Añadir al calendario" />
            </div>
            {!countdownInRoute.has(demo.id) && <Countdown demo={demo} />}
            <div className="guest-venues">
              {sites.map((site) => (
                <article className="guest-venue" key={site.name}>
                  <div className="guest-venue-meta">
                    <span>{site.title}</span>
                    <time dateTime={site.arrival.toISOString()}>
                      {formatDemoTime(site.arrival)}
                    </time>
                  </div>
                  <h3>{site.name}</h3>
                  <p>
                    {site.area && (
                      <>
                        {site.area}
                        <br />
                      </>
                    )}
                    {demo.city}, Colombia
                  </p>
                  <a
                    href={site.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={
                      multiVenue
                        ? `Abrir en Google Maps: ${site.title}`
                        : undefined
                    }
                  >
                    Abrir en Google Maps <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    href={googleDemoCalendar(demo, site)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Google Calendar: ${site.title}`}
                  >
                    Google Calendar <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>
            <div className="guest-schedule">
              <h3>Programa</h3>
              <ol>
                {agenda.map(({ label, date, site }) => (
                  <li key={label}>
                    <time dateTime={date.toISOString()}>
                      {formatDemoTime(date)}
                    </time>
                    <span>
                      {label}
                      {multiVenue && <small>{site.name}</small>}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <dl className="guest-field-notes">
              <div>
                <dt>Vestuario sugerido</dt>
                <dd>{demo.dress}</dd>
              </div>
              <div>
                <dt>Al llegar</dt>
                <dd>{access}</dd>
              </div>
              {travel && (
                <div>
                  <dt>Entre los lugares</dt>
                  <dd>{travel}</dd>
                </div>
              )}
              {gifts && (
                <div>
                  <dt>Si quieres dejar un detalle</dt>
                  <dd>{gifts}</dd>
                </div>
              )}
            </dl>
          </div>
          <DemoConfirmation demo={demo} />
        </div>
      </div>
    </section>
  );
}
