import { useState } from "react";
import {
  Agenda,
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
import { WeddingPortrait } from "./WeddingPortrait";
import "../wedding-editorial.css";
export { Garden } from "./GardenWedding";

export function Cinema({ demo }: DemoProps) {
  const [scene, setScene] = useState(0);
  const scenes = ["Tráiler", "Estreno", "Entrada"];
  return (
    <div className="cinema-house">
      <header className="cinema-opening">
        <WeddingPortrait demo={demo} eager />
        <div className="cinema-opening-copy">
          <span>{demo.names} presentan</span>
          <h2>{demo.title}</h2>
          <DateText demo={demo} />
        </div>
      </header>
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
      <div className="cinema-screen" aria-label={scenes[scene]} key={scene}>
        {scene === 0 && (
          <>
            <p className="cinema-logline">{demo.invitation}</p>
            <CinemaStory demo={demo} />
            <button type="button" onClick={() => setScene(1)}>
              Ver la fecha del estreno →
            </button>
          </>
        )}
        {scene === 1 && (
          <>
            <WeddingPortrait
              demo={demo}
              detail
              className="cinema-venue-still"
            />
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

function CinemaStory({ demo }: DemoProps) {
  const [chapter, setChapter] = useState(0);
  const shot = ["-story-1", "-story-2", ""][chapter];
  return (
    <div className="cinema-story-frames">
      <WeddingPortrait
        demo={demo}
        suffix={shot}
        className="cinema-story-still"
      />
      <Feature demo={demo} onProgress={setChapter} />
    </div>
  );
}

export function Tide({ demo }: DemoProps) {
  const [phase, setPhase] = useState(1);
  const names = ["Llegada", "La puesta del sol", "La fiesta"];
  return (
    <div className={`tide-board tide-${phase}`}>
      <header className="tide-postcard">
        <div className="tide-front">
          <span>De Cartagena, con amor</span>
          <h2>{demo.title}</h2>
          <p>{demo.names}</p>
          <DateText demo={demo} />
        </div>
        <WeddingPortrait demo={demo} eager />
      </header>
      <div className="tide-deck">
        <p className="tide-dedication">{demo.invitation}</p>
        <WeddingPortrait demo={demo} detail className="tide-scenery" />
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
      <header className="mail-stationery">
        <div className="mail-address">
          <span>Correspondencia personal</span>
          <h2>{demo.title}</h2>
          <p>De {demo.names}, para ti.</p>
          <button
            className="route-envelope"
            type="button"
            aria-expanded={open}
            aria-controls="wedding-letters"
            onClick={() => setOpen(!open)}
          >
            <span aria-hidden="true">✉</span>
            {open ? "Cerrar el sobre" : "Romper el sello"}
          </button>
        </div>
        <WeddingPortrait demo={demo} eager />
      </header>
      {open && (
        <div className="mail-paper" id="wedding-letters">
          <div className="mail-letterhead">
            <WeddingPortrait demo={demo} detail />
            <p>{demo.invitation}</p>
          </div>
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
      <header className="mountain-opening">
        <WeddingPortrait demo={demo} eager />
        <div className="mountain-opening-copy">
          <span>{demo.city} · Colombia</span>
          <h2>{demo.title}</h2>
          <p>{demo.names}</p>
        </div>
      </header>
      <p className="mountain-logline">{demo.invitation}</p>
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
          {stop === 2 && (
            <>
              <WeddingPortrait
                demo={demo}
                detail
                className="mountain-destination"
              />
              <Place demo={demo} />
            </>
          )}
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
      <header className="vinyl-sleeve">
        <WeddingPortrait demo={demo} eager />
        <div className="vinyl-sleeve-copy">
          <span>Edición limitada · 33⅓ RPM</span>
          <h2>{demo.title}</h2>
          <p>{demo.names}</p>
          <p>{demo.invitation}</p>
        </div>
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
      <div className="vinyl-backstage">
        <WeddingPortrait demo={demo} detail />
        <p>
          La noche termina en la pista, con las canciones que elijan ustedes.
        </p>
      </div>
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
          <div className="newspaper-lead">
            <WeddingPortrait demo={demo} eager />
            <small>Retrato de portada · {demo.names}</small>
          </div>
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
          {edition && (
            <div className="newspaper-extra">
              <WeddingPortrait demo={demo} detail />
              <blockquote>{demo.moments[1][1]}</blockquote>
            </div>
          )}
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
        <div className="dinner-portrait-wrap">
          <WeddingPortrait demo={demo} eager />
          <div className="dinner-title">
            <span>Cena de boda · {demo.city}</span>
            <h2>{demo.title}</h2>
            <p>{demo.names}</p>
          </div>
        </div>
        <p className="dinner-dedication">{demo.invitation}</p>
        <Reply
          title="Reserva un lugar a la mesa"
          yes="Sirvan un plato más"
          no="No podré sentarme a la mesa"
        />
      </section>
      <section className="dinner-menu">
        <h3>Menú de la noche</h3>
        <WeddingPortrait demo={demo} detail className="dinner-still-life" />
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
      <div className="fold-photograph">
        <WeddingPortrait demo={demo} eager />
        <div className="fold-table-paper" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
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
          <WeddingPortrait demo={demo} detail />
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
      <header className="glass-opening">
        <div className="glass-opening-copy">
          <span>
            {demo.names} · {demo.city}
          </span>
          <h2>{demo.title}</h2>
          <p>{demo.invitation}</p>
        </div>
        <WeddingPortrait demo={demo} eager />
      </header>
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
        {pane === 2 && (
          <>
            <WeddingPortrait
              demo={demo}
              detail
              className="glass-light-detail"
            />
            <Calendar demo={demo} />
          </>
        )}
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
