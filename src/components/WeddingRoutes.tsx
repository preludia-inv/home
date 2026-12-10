import { useState } from "react";
import {
  Agenda,
  Artwork,
  Attire,
  Calendar,
  Countdown,
  DateText,
  Feature,
  Jump,
  Place,
  Reply,
  Ticket,
} from "./demo-parts";
import type { DemoProps } from "./demo-parts";

export function Garden({ demo }: DemoProps) {
  return (
    <div className="garden-book">
      <aside className="garden-margin">
        <Artwork demo={demo} />
        <p>{demo.names}</p>
        <nav aria-label="Índice del herbario">
          <Jump to="hojas">Hojas</Jump>
          <Jump to="visita">Visita</Jump>
          <Jump to="firma">Firma</Jump>
        </nav>
      </aside>
      <div className="garden-pages">
        <section id="hojas" tabIndex={-1}>
          <h2>{demo.title}</h2>
          <p>{demo.invitation}</p>
          <Feature demo={demo} />
        </section>
        <section id="visita" className="pressed-note" tabIndex={-1}>
          <Calendar demo={demo} />
          <Ticket demo={demo} />
          <Agenda demo={demo} variant="expandable" />
          <Attire demo={demo} />
        </section>
        <section id="firma" tabIndex={-1}>
          <Reply
            title="Firma el libro de visitas"
            yes="Firma: cuenta conmigo"
            no="Dejo un saludo"
          />
        </section>
      </div>
    </div>
  );
}

export function Cinema({ demo }: DemoProps) {
  const [scene, setScene] = useState(0);
  const scenes = ["Tráiler", "Estreno", "Entrada"];
  return (
    <div className="cinema-house">
      <h2>{demo.title}</h2>
      <div className="cinema-marquee" role="group" aria-label="Cartelera">
        {scenes.map((label, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={scene === index}
            onClick={() => setScene(index)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="cinema-screen" aria-label={scenes[scene]}>
        {scene === 0 && (
          <>
            <p>{demo.invitation}</p>
            <Feature demo={demo} />
            <button type="button" onClick={() => setScene(1)}>
              Ver la fecha del estreno →
            </button>
          </>
        )}
        {scene === 1 && (
          <>
            <div className="cinema-split">
              <Ticket demo={demo}>
                <Calendar demo={demo} />
              </Ticket>
              <Agenda demo={demo} variant="cards" />
            </div>
            <Attire demo={demo} />
            <button type="button" onClick={() => setScene(2)}>
              Pasar a la taquilla →
            </button>
          </>
        )}
        {scene === 2 && (
          <>
            <Reply
              title="Taquilla de la función"
              yes="Reservar mi entrada"
              no="No estaré en la función"
            />
            <button type="button" onClick={() => setScene(0)}>
              Volver al tráiler
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export function Tide({ demo }: DemoProps) {
  const [phase, setPhase] = useState(1);
  const names = ["Llegada", "La puesta del sol", "La fiesta"];
  return (
    <div className={`tide-board tide-${phase}`}>
      <Artwork demo={demo} />
      <div className="tide-deck">
        <h2>{demo.title}</h2>
        <p>{demo.invitation}</p>
        <DateText demo={demo} />
        <label>
          Recorre la celebración: <output>{names[phase]}</output>
          <input
            type="range"
            min="0"
            max="2"
            value={phase}
            onChange={(event) => setPhase(event.currentTarget.valueAsNumber)}
          />
        </label>
        <section className="tide-stage" aria-live="polite">
          <h3>{demo.schedule[phase]}</h3>
          <p>{demo.moments[phase][1]}</p>
          {phase === 0 && (
            <>
              <Place demo={demo} />
              <Attire demo={demo} />
            </>
          )}
          {phase === 1 && <Countdown demo={demo} />}
          {phase === 2 && <p>Nos vemos en la pista después de cenar.</p>}
        </section>
        <details>
          <summary>Ver los tres momentos y ubicación</summary>
          <Agenda demo={demo} />
          <Place demo={demo} />
        </details>
        <Reply title="¿Te vemos junto al mar?" />
      </div>
    </div>
  );
}

export function Letters({ demo }: DemoProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mail-desk">
      <h2>{demo.title}</h2>
      <button
        className="route-envelope"
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span aria-hidden="true">✉</span>
        {open ? "Cerrar el sobre" : "Romper el sello"}
      </button>
      {open && (
        <div className="mail-paper">
          <p>{demo.invitation}</p>
          <Feature demo={demo} />
        </div>
      )}
      <div className="mail-postcards">
        <details open>
          <summary>Postal del encuentro</summary>
          <Ticket demo={demo} />
          <Attire demo={demo} />
        </details>
        <details>
          <summary>Programa en el reverso</summary>
          <Agenda demo={demo} />
        </details>
        <details>
          <summary>Tarjeta para responder</summary>
          <Reply
            title="Envía una respuesta simbólica"
            yes="Dejo mi sí"
            no="Dejo un abrazo"
          />
        </details>
      </div>
    </div>
  );
}

export function Mountain({ demo }: DemoProps) {
  const [stop, setStop] = useState(0);
  return (
    <div className="mountain-map">
      <h2>{demo.title}</h2>
      <div className="map-field" aria-label="Paradas del mapa">
        {demo.moments.map(([name], index) => (
          <button
            type="button"
            aria-pressed={stop === index}
            key={name}
            onClick={() => setStop(index)}
          >
            {index + 1}. {name}
          </button>
        ))}
      </div>
      <div className="map-logbook">
        <article aria-live="polite">
          <h3>{demo.moments[stop][0]}</h3>
          <p>{demo.moments[stop][1]}</p>
          <p>{demo.schedule[stop]}</p>
          {stop === 0 && <Calendar demo={demo} />}
          {stop === 1 && <Attire demo={demo} />}
          {stop === 2 && <Place demo={demo} />}
        </article>
        <aside>
          <DateText demo={demo} />
          <Place demo={demo} />
          <details>
            <summary>Itinerario completo</summary>
            <Agenda demo={demo} />
          </details>
        </aside>
      </div>
      <Reply
        title="¿Quién se suma a la ruta?"
        yes="Me sumo a la expedición"
        no="Esta vez no voy"
      />
    </div>
  );
}

export function Vinyl({ demo }: DemoProps) {
  const [track, setTrack] = useState(0);
  return (
    <div className="vinyl-console">
      <header>
        <p>{demo.names} · 33⅓ RPM</p>
        <h2>{demo.title}</h2>
        <p>{demo.invitation}</p>
      </header>
      <Feature demo={demo} onProgress={setTrack} />
      <section className="vinyl-liner">
        <div>
          <h3>Notas de la pista</h3>
          <p aria-live="polite">{demo.schedule[track]}</p>
          <details>
            <summary>Ver cara A completa</summary>
            <Agenda demo={demo} />
          </details>
        </div>
        <Ticket demo={demo}>
          <Attire demo={demo} />
        </Ticket>
      </section>
      <details className="vinyl-request">
        <summary>Abre la lista de invitados</summary>
        <Reply
          title="¿Te anotas a la sesión?"
          yes="Guárdame una pista"
          no="Paso esta sesión"
        />
      </details>
    </div>
  );
}

export function Newspaper({ demo }: DemoProps) {
  const [edition, setEdition] = useState(false);
  return (
    <article className="newspaper-sheet">
      <header>
        <DateText demo={demo} />
        <h2>{demo.title}</h2>
        <p>El diario de {demo.names}</p>
      </header>
      <nav aria-label="Secciones del diario">
        <Jump to="cronica">Crónica</Jump>
        <Jump to="servicios">Servicios</Jump>
        <Jump to="lector">Cartas</Jump>
      </nav>
      <div className="newspaper-columns">
        <section id="cronica" tabIndex={-1}>
          <h3>La noticia del día</h3>
          <p>{demo.invitation}</p>
          <p>{demo.moments[0][1]}</p>
          <button
            type="button"
            aria-expanded={edition}
            onClick={() => setEdition(!edition)}
          >
            {edition ? "Cerrar edición extra" : "Leer la edición extra"}
          </button>
          {edition && <blockquote>{demo.moments[1][1]}</blockquote>}
        </section>
        <aside id="servicios" tabIndex={-1}>
          <h3>Servicios</h3>
          <Place demo={demo} />
          <Calendar demo={demo} />
          <Agenda demo={demo} />
          <Attire demo={demo} />
        </aside>
      </div>
      <section id="lector" className="newspaper-classified" tabIndex={-1}>
        <Reply title="Cartas al editor: ¿vienes?" />
      </section>
    </article>
  );
}

export function Dinner({ demo }: DemoProps) {
  const [course, setCourse] = useState(0);
  return (
    <div className="dinner-table">
      <section className="dinner-invite">
        <p>{demo.names}</p>
        <h2>{demo.title}</h2>
        <p>{demo.invitation}</p>
        <Reply
          title="Reserva un lugar a la mesa"
          yes="Sirvan un plato más"
          no="No podré sentarme a la mesa"
        />
      </section>
      <section className="dinner-menu">
        <h3>Menú de la noche</h3>
        <div
          className="dinner-courses"
          role="group"
          aria-label="Tiempos del menú"
        >
          {demo.moments.map(([name], index) => (
            <button
              type="button"
              key={name}
              aria-pressed={course === index}
              onClick={() => setCourse(index)}
            >
              {name}
            </button>
          ))}
        </div>
        <p aria-live="polite">{demo.moments[course][1]}</p>
        <Agenda demo={demo} variant="cards" />
        <Attire demo={demo} />
        <div className="dinner-reservation">
          <Ticket demo={demo}>
            <Calendar demo={demo} />
          </Ticket>
        </div>
      </section>
    </div>
  );
}

export function Fold({ demo }: DemoProps) {
  const [fold, setFold] = useState(0);
  return (
    <div className={`fold-table sheet-${fold}`}>
      <h2>{demo.title}</h2>
      <div className="fold-table-paper" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <p role="status">{demo.moments[fold][1]}</p>
      <div className="fold-bookmark" aria-label="Pliegues">
        <button
          type="button"
          disabled={fold === 0}
          onClick={() => setFold(fold - 1)}
        >
          Plegar
        </button>
        <span>{fold + 1} / 3</span>
        <button
          type="button"
          onClick={() => setFold(fold === 2 ? 0 : fold + 1)}
        >
          {fold === 2 ? "Empezar de nuevo" : "Desdoblar"}
        </button>
      </div>
      {fold === 0 && <p>{demo.invitation}</p>}
      {fold === 1 && (
        <div className="fold-inner">
          <Ticket demo={demo} />
          <Countdown demo={demo} />
          <Attire demo={demo} />
        </div>
      )}
      {fold === 2 && (
        <>
          <Agenda demo={demo} variant="cards" />
          <Reply
            title="Tu grulla de confirmación"
            yes="Dejo mi grulla"
            no="Envío mis buenos deseos"
          />
        </>
      )}
      <details>
        <summary>Ver fecha e itinerario sin abrir los pliegues</summary>
        <Ticket demo={demo} />
        <Agenda demo={demo} />
      </details>
    </div>
  );
}

export function Glass({ demo }: DemoProps) {
  const [pane, setPane] = useState(0);
  return (
    <div className={`glass-chapel pane-${pane}`}>
      <h2>{demo.title}</h2>
      <div className="chapel-window" aria-label="Piezas del vitral">
        {demo.moments.map(([name], index) => (
          <button
            type="button"
            key={name}
            aria-pressed={pane === index}
            onClick={() => setPane(index)}
          >
            {name}
          </button>
        ))}
      </div>
      <article className="glass-light" aria-live="polite">
        <h3>{demo.moments[pane][0]}</h3>
        <p>{demo.moments[pane][1]}</p>
        {pane === 0 && <Ticket demo={demo} />}
        {pane === 1 && <Attire demo={demo} />}
        {pane === 2 && <Calendar demo={demo} />}
      </article>
      <div className="chapel-bottom">
        <Agenda demo={demo} variant="expandable" />
        <Reply
          title="¿Qué luz traes a la fiesta?"
          yes="Prendo mi luz"
          no="Dejo un mensaje de cariño"
        />
      </div>
    </div>
  );
}
