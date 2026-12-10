import { useState } from "react";
import type { ReactNode } from "react";
import {
  demoLogistics,
  formatDemoTime,
  googleDemoCalendar,
} from "../lib/demo-logistics";
import { Calendar, Countdown, DateText, Feature, Jump } from "./demo-parts";
import type { DemoProps } from "./demo-parts";
import { DemoConfirmation } from "./DemoGuestDetails";
import { WeddingPortrait } from "./WeddingPortrait";
import "../wedding-editorial.css";

export { Garden } from "./GardenWedding";

const dateFormat = new Intl.DateTimeFormat("es-CO", {
  dateStyle: "long",
  timeZone: "America/Bogota",
});
const storyFrames = ["-story-1", "-story-2", "-detail"] as const;

function WeddingDate({ demo }: DemoProps) {
  const arrival = demoLogistics(demo).sites[0].arrival;
  return (
    <time dateTime={arrival.toISOString()}>{dateFormat.format(arrival)}</time>
  );
}

function WeddingProgram({ demo }: DemoProps) {
  const { agenda } = demoLogistics(demo);
  return (
    <div className="wedding-program">
      <h3>Itinerario</h3>
      <ol>
        {agenda.map(({ label, date }) => (
          <li key={label}>
            <time dateTime={date.toISOString()}>{formatDemoTime(date)}</time>
            <span>{label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function WeddingVenues({ demo }: DemoProps) {
  const { sites, access, travel } = demoLogistics(demo);
  return (
    <div className="wedding-venues">
      {sites.map((site) => (
        <div key={site.name} className="wedding-site">
          <span className="wedding-kicker">{site.title}</span>
          <h3>{site.name}</h3>
          <p>{site.area}</p>
          <time dateTime={site.arrival.toISOString()}>
            {formatDemoTime(site.arrival)}
          </time>
          <a href={site.mapUrl} target="_blank" rel="noreferrer">
            Cómo llegar <span aria-hidden="true">↗</span>
          </a>
          <a
            href={googleDemoCalendar(demo, site)}
            target="_blank"
            rel="noreferrer"
            aria-label={`Google Calendar: ${site.title}`}
          >
            Google Calendar <span aria-hidden="true">↗</span>
          </a>
        </div>
      ))}
      {(access || travel) && (
        <div className="wedding-visit">
          <h3>Antes de salir</h3>
          <p>{access}</p>
          {travel && <p>{travel}</p>}
        </div>
      )}
    </div>
  );
}

function WeddingFacts({
  demo,
  title,
  children,
  programFirst = false,
}: DemoProps & {
  title: string;
  children?: ReactNode;
  programFirst?: boolean;
}) {
  const { gifts } = demoLogistics(demo);
  const itinerary = (
    <div>
      <WeddingProgram demo={demo} />
      <dl className="wedding-attire">
        <dt>Vestuario</dt>
        <dd>{demo.dress}</dd>
        {gifts && (
          <>
            <dt>Regalos</dt>
            <dd>{gifts}</dd>
          </>
        )}
      </dl>
    </div>
  );
  return (
    <section
      id={`datos-${demo.id}`}
      className="wedding-facts"
      aria-label="Datos del evento"
      tabIndex={-1}
    >
      <header>
        <WeddingDate demo={demo} />
        <h3>{title}</h3>
        <Calendar demo={demo} />
      </header>
      {children}
      <div className="wedding-facts-columns">
        {programFirst && itinerary}
        <WeddingVenues demo={demo} />
        {!programFirst && itinerary}
      </div>
    </section>
  );
}

function WeddingClosing({
  demo,
  title,
  children,
  frame = "-story-2",
  responseFirst = false,
}: DemoProps & {
  title: string;
  children: ReactNode;
  frame?: string;
  responseFirst?: boolean;
}) {
  return (
    <section className="wedding-closing">
      {responseFirst && <DemoConfirmation demo={demo} />}
      <div className="wedding-closing-intro">
        <WeddingPortrait demo={demo} suffix={frame} />
        <div>
          <h3>{title}</h3>
          <p>{children}</p>
          <Jump to={`album-${demo.id}`}>
            Ver nuestras fotos <span aria-hidden="true">↗</span>
          </Jump>
        </div>
      </div>
      {!responseFirst && <DemoConfirmation demo={demo} />}
    </section>
  );
}

function focusInvitationSection(button: HTMLButtonElement, targetId: string) {
  const element = button
    .closest(".experience")
    ?.querySelector<HTMLElement>(`[id="${targetId}"]`);
  element?.focus({ preventScroll: true });
  element?.scrollIntoView({ block: "start" });
}

export function Cinema({ demo }: DemoProps) {
  const [scene, setScene] = useState(0);
  const [chapter, setChapter] = useState(0);
  const scenes = ["Tráiler", "Estreno", "Entrada"];

  return (
    <div className="cinema-house">
      <header className="cinema-opening">
        <WeddingPortrait demo={demo} eager />
        <div className="cinema-opening-copy">
          <span>{demo.names} presentan</span>
          <h2>{demo.title}</h2>
          <WeddingDate demo={demo} />
        </div>
      </header>
      <div className="cinema-marquee" role="group" aria-label="Cartelera">
        {scenes.map((label, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={scene === index}
            onClick={(event) => {
              setScene(index);
              focusInvitationSection(
                event.currentTarget,
                ["cine-trailer", `datos-${demo.id}`, "cine-box-office"][index],
              );
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <section
        className="cinema-trailer"
        aria-label="Tráiler"
        id="cine-trailer"
        tabIndex={-1}
      >
        <p className="cinema-logline">{demo.invitation}</p>
        <div className="cinema-story-frames">
          <WeddingPortrait
            demo={demo}
            suffix={storyFrames[chapter]}
            className="cinema-story-still"
          />
          <Feature demo={demo} onProgress={setChapter} />
        </div>
      </section>
      <div className="cinema-screen">
        <WeddingFacts demo={demo} title="Única función">
          <WeddingPortrait demo={demo} detail className="cinema-venue-still" />
        </WeddingFacts>
        <button
          type="button"
          className="cinema-pass"
          onClick={(event) => {
            setScene(2);
            focusInvitationSection(event.currentTarget, `rsvp-${demo.id}`);
          }}
        >
          Pasar a la taquilla →
        </button>
      </div>
      <section
        className="cinema-box-office"
        aria-label="Taquilla de la función"
        id="cine-box-office"
        tabIndex={-1}
      >
        <div>
          <span className="wedding-kicker">Taquilla de la función</span>
          <h3>En primera fila.</h3>
          <button
            type="button"
            onClick={(event) =>
              focusInvitationSection(event.currentTarget, `rsvp-${demo.id}`)
            }
          >
            Reservar mi entrada
          </button>
          <Jump to={`album-${demo.id}`}>Ver las escenas del rodaje ↗</Jump>
        </div>
        <DemoConfirmation demo={demo} />
      </section>
    </div>
  );
}

export function Tide({ demo }: DemoProps) {
  const [phase, setPhase] = useState(1);
  const photos = ["-story-1", "-detail", "-story-2"];
  const moments = ["Llegada", "La puesta del sol", "La fiesta"];
  const { agenda } = demoLogistics(demo);
  return (
    <div className={`tide-board tide-${phase}`}>
      <header className="tide-postcard">
        <div className="tide-front">
          <span>De Cartagena, con amor</span>
          <h2>{demo.title}</h2>
          <p>{demo.names}</p>
          <WeddingDate demo={demo} />
        </div>
        <WeddingPortrait demo={demo} eager />
      </header>
      <section className="tide-deck">
        <p className="tide-dedication">{demo.invitation}</p>
        <div className="tide-horizon">
          <WeddingPortrait
            demo={demo}
            suffix={photos[phase]}
            className="tide-window"
          />
          <div className="tide-controls">
            <label>
              <span>Desliza por la tarde</span>
              <input
                type="range"
                min="0"
                max="2"
                value={phase}
                aria-valuetext={moments[phase]}
                onChange={(event) =>
                  setPhase(event.currentTarget.valueAsNumber)
                }
              />
            </label>
            <div className="tide-hours" aria-label="Momentos de la boda">
              {moments.map((moment, index) => (
                <button
                  type="button"
                  key={moment}
                  aria-pressed={index === phase}
                  onClick={() => setPhase(index)}
                >
                  {moment}
                </button>
              ))}
            </div>
          </div>
          <article className="tide-stage" aria-live="polite">
            <time dateTime={agenda[phase].date.toISOString()}>
              {formatDemoTime(agenda[phase].date)}
            </time>
            <h3>{agenda[phase].label}</h3>
            <p>{demo.moments[phase][1]}</p>
            {phase === 1 && <Countdown demo={demo} />}
          </article>
        </div>
      </section>
      <WeddingFacts demo={demo} title="De la muralla a la mesa" />
      <WeddingClosing
        demo={demo}
        title="Nos vemos junto al mar"
        frame="-detail"
      >
        Guarda un rato para ver cómo cambia el cielo. El resto de la noche es
        para bailar.
      </WeddingClosing>
    </div>
  );
}

export function Letters({ demo }: DemoProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mail-desk">
      <header className="mail-stationery">
        <div className="mail-address">
          <span>De {demo.names}, para ti</span>
          <h2>{demo.title}</h2>
          <WeddingDate demo={demo} />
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
      <section className="mail-paper" id="wedding-letters" hidden={!open}>
        <div className="mail-letterhead">
          <h3>La última carta que faltaba</h3>
          <p>{demo.invitation}</p>
        </div>
        <div className="mail-postcards">
          {demo.moments.map(([name, text], index) => (
            <details key={name}>
              <summary>{name}</summary>
              <p>{text}</p>
              <WeddingPortrait demo={demo} suffix={storyFrames[index]} />
            </details>
          ))}
        </div>
      </section>
      <WeddingFacts demo={demo} title="Postal del encuentro">
        <WeddingPortrait demo={demo} detail className="mail-postmark" />
      </WeddingFacts>
      <WeddingClosing
        demo={demo}
        title="Con cariño, Paula y Nico"
        responseFirst
      >
        En la entrada habrá un buzón. Si nos dejas una nota, será la primera que
        leamos al volver del viaje.
      </WeddingClosing>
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
          <WeddingDate demo={demo} />
        </div>
      </header>
      <p className="mountain-logline">{demo.invitation}</p>
      <section className="mountain-expedition" aria-label="Guía del recorrido">
        <div className="map-field" role="group" aria-label="Paradas del mapa">
          {demo.moments.map(([name], index) => (
            <button
              type="button"
              aria-pressed={stop === index}
              key={name}
              onClick={() => setStop(index)}
            >
              <span aria-hidden="true">{index + 1}</span> {name}
            </button>
          ))}
        </div>
        <article className="map-logbook" aria-live="polite">
          <WeddingPortrait demo={demo} suffix={storyFrames[stop]} />
          <div>
            <h3>{demo.moments[stop][0]}</h3>
            <p>{demo.moments[stop][1]}</p>
            <Jump to={`datos-${demo.id}`}>Ver horarios y cómo llegar ↗</Jump>
          </div>
        </article>
      </section>
      <WeddingFacts demo={demo} title="Cuaderno de ruta" programFirst />
      <WeddingClosing demo={demo} title="¿Te sumas a la ruta?">
        Trae una capa para el frío y ganas de quedarte a bailar. Nos vemos en el
        valle.
      </WeddingClosing>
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
          <span>{demo.names} · En vivo</span>
          <h2>{demo.title}</h2>
          <WeddingDate demo={demo} />
          <p>{demo.invitation}</p>
        </div>
      </header>
      <section className="vinyl-liner" aria-label="El disco de nuestra boda">
        <Feature demo={demo} onProgress={setTrack} />
        <WeddingPortrait
          demo={demo}
          suffix={storyFrames[track]}
          caption={demo.moments[track][0]}
          className="vinyl-contact"
        />
      </section>
      <WeddingFacts demo={demo} title="Orden de las pistas" programFirst />
      <WeddingClosing demo={demo} title="Nos vemos en la pista" frame="-detail">
        Al final del lado A sonarán las canciones que bailamos contigo.
      </WeddingClosing>
    </div>
  );
}

export function Newspaper({ demo }: DemoProps) {
  const [edition, setEdition] = useState(false);
  return (
    <article className="newspaper-sheet">
      <header className="newspaper-masthead">
        <WeddingDate demo={demo} />
        <h2>{demo.title}</h2>
        <p>El diario de {demo.names}</p>
      </header>
      <nav aria-label="Secciones del diario">
        <Jump to="cronica">Crónica</Jump>
        <Jump to={`datos-${demo.id}`}>Servicios</Jump>
        <Jump to={`rsvp-${demo.id}`}>Respuesta del lector</Jump>
      </nav>
      <div className="newspaper-columns">
        <section id="cronica" tabIndex={-1} className="newspaper-cronica">
          <div className="newspaper-lead">
            <WeddingPortrait
              demo={demo}
              eager
              caption={`${demo.names} · Retrato de portada`}
            />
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
              <WeddingPortrait demo={demo} suffix="-story-1" />
              <blockquote>{demo.moments[1][1]}</blockquote>
            </div>
          )}
        </section>
        <aside className="newspaper-brief">
          <WeddingPortrait demo={demo} detail />
          <h3>Al cierre de esta edición</h3>
          <p>{demo.moments[2][1]}</p>
          <Jump to={`album-${demo.id}`}>Ir al archivo fotográfico ↗</Jump>
        </aside>
      </div>
      <WeddingFacts demo={demo} title="Información de servicio" />
      <WeddingClosing demo={demo} title="Carta al editor" responseFirst>
        Dinos si vendrás. Guardaremos una copia de esta edición para ti.
      </WeddingClosing>
    </article>
  );
}

export function Dinner({ demo }: DemoProps) {
  const [course, setCourse] = useState(0);
  return (
    <div className="dinner-table">
      <header className="dinner-portrait-wrap">
        <WeddingPortrait demo={demo} eager />
        <div className="dinner-title">
          <span>Cena de boda · {demo.city}</span>
          <h2>{demo.title}</h2>
          <p>{demo.names}</p>
          <DateText demo={demo} />
        </div>
      </header>
      <p className="dinner-dedication">{demo.invitation}</p>
      <section className="dinner-menu">
        <div className="dinner-card">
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
          <Jump to={`rsvp-${demo.id}`}>Reserva un lugar a la mesa ↘</Jump>
        </div>
        <WeddingPortrait
          demo={demo}
          suffix={storyFrames[course]}
          className="dinner-still-life"
        />
      </section>
      <WeddingFacts demo={demo} title="La mesa está servida" programFirst />
      <WeddingClosing demo={demo} title="Comamos despacio">
        Queremos sentarnos a una mesa larga para escuchar todas las historias de
        quienes queremos.
      </WeddingClosing>
    </div>
  );
}

export function Fold({ demo }: DemoProps) {
  const [fold, setFold] = useState(0);
  return (
    <div className={`fold-table sheet-${fold}`}>
      <header className="fold-heading">
        <span className="wedding-kicker">{demo.names}</span>
        <h2>{demo.title}</h2>
        <p>{demo.invitation}</p>
      </header>
      <section className="fold-object" aria-label="Pliegues">
        <div className="fold-photograph">
          <WeddingPortrait
            demo={demo}
            suffix={["", "-story-1", "-story-2"][fold]}
            eager={fold === 0}
          />
          <div className="fold-table-paper" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className="fold-copy">
          <h3>{demo.moments[fold][0]}</h3>
          <p role="status">{demo.moments[fold][1]}</p>
          {fold === 1 && <Countdown demo={demo} />}
          {fold === 2 && (
            <button
              type="button"
              onClick={(event) =>
                focusInvitationSection(event.currentTarget, `rsvp-${demo.id}`)
              }
            >
              Dejo mi grulla
            </button>
          )}
        </div>
        <div className="fold-bookmark">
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
            {fold === 2 ? "Volver a plegar" : "Desdoblar"}
          </button>
        </div>
      </section>
      <WeddingFacts demo={demo} title="Al abrir el papel" />
      <WeddingClosing
        demo={demo}
        title="Una grulla para ti"
        frame="-detail"
        responseFirst
      >
        Toma una al llegar. Las doblamos para recordar el viaje que nos trajo
        hasta aquí.
      </WeddingClosing>
    </div>
  );
}

export function Glass({ demo }: DemoProps) {
  const [pane, setPane] = useState(0);
  return (
    <div className={`glass-chapel pane-${pane}`}>
      <header className="glass-opening">
        <WeddingPortrait demo={demo} eager />
        <div className="glass-opening-copy">
          <span>
            {demo.names} · {demo.city}
          </span>
          <h2>{demo.title}</h2>
          <WeddingDate demo={demo} />
        </div>
      </header>
      <div className="glass-prologue">
        <p>{demo.invitation}</p>
      </div>
      <section className="glass-transept" aria-label="Piezas del vitral">
        <div className="chapel-window">
          {demo.moments.map(([name], index) => (
            <button
              type="button"
              key={name}
              aria-pressed={pane === index}
              onClick={() => setPane(index)}
            >
              <span>{name}</span>
            </button>
          ))}
        </div>
        <article className="glass-light" aria-live="polite">
          <WeddingPortrait
            demo={demo}
            suffix={storyFrames[pane]}
            className="glass-light-detail"
          />
          <div>
            <h3>{demo.moments[pane][0]}</h3>
            <p>{demo.moments[pane][1]}</p>
          </div>
        </article>
      </section>
      <WeddingFacts demo={demo} title="Cuando cambie la luz" />
      <WeddingClosing demo={demo} title="Entre luces y brindis">
        Lleva ese color que siempre te hace sentir tú. Queremos ver todos los
        tonos juntos en la pista.
      </WeddingClosing>
    </div>
  );
}
