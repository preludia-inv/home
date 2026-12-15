import { useEffect, useRef, useState } from "react";
import {
  demoLogistics,
  formatDemoTime,
  googleDemoCalendar,
} from "../lib/demo-logistics";
import type { DemoSite } from "../lib/demo-logistics";
import { Calendar, Countdown, Jump } from "./demo-parts";
import type { DemoProps } from "./demo-parts";
import { DemoConfirmation } from "./DemoGuestDetails";
import { DemoGallery } from "./DemoGallery";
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

function Time({ date }: { date: Date }) {
  return <time dateTime={date.toISOString()}>{formatDemoTime(date)}</time>;
}

function Directions({ demo, site }: DemoProps & { site: DemoSite }) {
  return (
    <div className="wed-directions">
      <a
        href={site.mapUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={"Abrir en Google Maps: " + site.title}
      >
        Cómo llegar <span aria-hidden="true">↗</span>
      </a>
      <a
        href={googleDemoCalendar(demo, site)}
        target="_blank"
        rel="noreferrer"
        aria-label={"Google Calendar: " + site.title}
      >
        Google Calendar <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}

function focusInvitationSection(button: HTMLButtonElement, targetId: string) {
  const element = button
    .closest(".experience")
    ?.querySelector<HTMLElement>("#" + targetId);
  element?.focus({ preventScroll: true });
  element?.scrollIntoView({ block: "start" });
}

export function Cinema({ demo }: DemoProps) {
  const [chapter, setChapter] = useState(0);
  const [playing, setPlaying] = useState(false);
  const { agenda, sites, access, gifts, travel } = demoLogistics(demo);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (chapter === 2) setPlaying(false);
      else setChapter(chapter + 1);
    }, 5400);
    return () => window.clearTimeout(timer);
  }, [chapter, playing]);

  return (
    <div className="cine-premiere wed">
      <header className="cine-poster">
        <div className="cine-billing">
          <span>{demo.names} presentan</span>
          <h2>{demo.title}</h2>
          <WeddingDate demo={demo} />
        </div>
        <div className="cine-theatre">
          <WeddingPortrait demo={demo} eager />
          <i aria-hidden="true" />
          <i aria-hidden="true" />
        </div>
      </header>
      <nav className="cine-reel" aria-label="Cartelera">
        {["Tráiler", "Estreno", "Entrada"].map((label, index) => (
          <button
            key={label}
            type="button"
            onClick={(event) => {
              if (!index) {
                setPlaying(true);
                setChapter(0);
              }
              focusInvitationSection(
                event.currentTarget,
                ["cine-trailer", "datos-cine", "cine-box-office"][index],
              );
            }}
          >
            <span aria-hidden="true">{["▶", "✦", "▰"][index]}</span> {label}
          </button>
        ))}
      </nav>
      <section id="cine-trailer" tabIndex={-1} className="cine-montage">
        <div className="cine-projector">
          <WeddingPortrait
            demo={demo}
            suffix={storyFrames[chapter]}
            key={chapter}
          />
        </div>
        <div>
          <p className="cine-invitation">{demo.invitation}</p>
          <div aria-live="polite" className="cine-scene" key={chapter}>
            <h3>{demo.moments[chapter][0]}</h3>
            <p>{demo.moments[chapter][1]}</p>
          </div>
          <div
            className="cine-controls"
            role="group"
            aria-label="Reproductor del tráiler"
          >
            <button
              type="button"
              onClick={() => {
                if (!playing && chapter === 2) setChapter(0);
                setPlaying(!playing);
              }}
            >
              {playing ? "Ⅱ Pausar" : "▶ Ver tráiler"}
            </button>
            {demo.moments.map(([label], index) => (
              <button
                key={label}
                aria-label={label}
                type="button"
                aria-pressed={chapter === index}
                onClick={() => {
                  setPlaying(false);
                  setChapter(index);
                }}
              >
                0{index + 1}
              </button>
            ))}
          </div>
        </div>
      </section>
      <section
        className="cine-listings"
        id="datos-cine"
        aria-label="Datos del evento"
        tabIndex={-1}
      >
        <div className="cine-ticket-title">
          <h3>Itinerario</h3>
          <WeddingDate demo={demo} />
          <Calendar demo={demo} />
        </div>
        <div className="cine-tickets">
          {sites.map((site) => (
            <article key={site.name}>
              <div className="cine-ticket-stub">
                <span>{site.title}</span>
                <Time date={site.arrival} />
              </div>
              <h4>{site.name}</h4>
              <p>
                {site.area} · {demo.city}
              </p>
              <Directions demo={demo} site={site} />
              <ol>
                {agenda
                  .filter((slot) => slot.site.name === site.name)
                  .map(({ date, label }) => (
                    <li key={label}>
                      <Time date={date} /> {label}
                    </li>
                  ))}
              </ol>
            </article>
          ))}
        </div>
        <div className="cine-notes">
          <p>
            {access} {travel}
          </p>
          <p>
            <b>Vestuario del estreno</b> · {demo.dress} {gifts}
          </p>
        </div>
        <button
          type="button"
          className="cine-to-ticket"
          onClick={(event) =>
            focusInvitationSection(event.currentTarget, "cine-box-office")
          }
        >
          Pasar a la taquilla →
        </button>
      </section>
      <DemoGallery demo={demo} />
      <section className="cine-counter" id="cine-box-office" tabIndex={-1}>
        <div>
          <p>Taquilla de la función</p>
          <h3>En primera fila.</h3>
          <button
            type="button"
            onClick={(event) =>
              focusInvitationSection(event.currentTarget, "rsvp-cine")
            }
          >
            Reservar mi entrada
          </button>
          <Countdown demo={demo} />
        </div>
        <DemoConfirmation demo={demo} />
      </section>
    </div>
  );
}

export function Tide({ demo }: DemoProps) {
  const [phase, setPhase] = useState(1);
  const { agenda, sites, access, travel, gifts } = demoLogistics(demo);
  return (
    <div className={"coast wed sea-" + phase}>
      <header className="coast-sky">
        <div className="coast-horizon" aria-hidden="true">
          <i />
          <b />
          <b />
          <b />
        </div>
        <span>
          Cartagena de Indias · <WeddingDate demo={demo} />
        </span>
        <h2>{demo.title}</h2>
        <WeddingPortrait demo={demo} eager caption={demo.names} />
        <nav aria-label="Recorrido por la costa">
          <Jump to="coast-sunset">Seguir el sol ↓</Jump>
          <Jump to="datos-marea">Ver las dos paradas</Jump>
        </nav>
      </header>
      <section className="coast-tide" id="coast-sunset" tabIndex={-1}>
        <div className="coast-moment">
          <p>{demo.invitation}</p>
          <div className="coast-sundial" aria-hidden="true">
            <i />
          </div>
          <label>
            Desliza desde el sol hasta la luna
            <input
              type="range"
              min="0"
              max="2"
              aria-valuetext={demo.moments[phase][0]}
              value={phase}
              onChange={(event) => setPhase(event.currentTarget.valueAsNumber)}
            />
          </label>
          <div className="coast-times">
            {demo.moments.map(([title], i) => (
              <button
                type="button"
                aria-pressed={i === phase}
                key={title}
                onClick={() => setPhase(i)}
              >
                {title}
              </button>
            ))}
          </div>
        </div>
        <article className="coast-print" aria-live="polite" key={phase}>
          <WeddingPortrait
            demo={demo}
            suffix={["-story-1", "-detail", "-story-2"][phase]}
          />
          <Time date={agenda[phase].date} />
          <h3>{agenda[phase].label}</h3>
          <p>{demo.moments[phase][1]}</p>
        </article>
      </section>
      <section
        className="coast-journey"
        id="datos-marea"
        aria-label="Datos del evento"
        tabIndex={-1}
      >
        <h3>De la muralla a la mesa</h3>
        <WeddingDate demo={demo} />
        <div className="coast-ports">
          {sites.map((site, i) => (
            <article key={site.name}>
              <h4>{site.name}</h4>
              <p>{site.area}</p>
              {agenda
                .filter((slot) => slot.site.name === site.name)
                .map(({ date, label }) => (
                  <p key={label}>
                    <Time date={date} /> · {label}
                  </p>
                ))}
              <Directions demo={demo} site={site} />
              <p>{i ? travel : access}</p>
            </article>
          ))}
        </div>
        <div className="coast-kit">
          <Calendar demo={demo} label="Guardar todo el recorrido" />
          <p>{demo.dress}</p>
          <p>{gifts}</p>
        </div>
      </section>
      <div className="coast-night">
        <h3>Nos vemos junto al mar</h3>
        <Countdown demo={demo} />
        <DemoConfirmation demo={demo} />
      </div>
      <DemoGallery demo={demo} />
    </div>
  );
}

export function Letters({ demo }: DemoProps) {
  const [open, setOpen] = useState(false);
  const {
    agenda,
    sites: [site],
    access,
    gifts,
  } = demoLogistics(demo);
  return (
    <div className="post wed" data-open={open}>
      <header className="post-desk">
        <div className="post-sender">
          <span>De {demo.names}, para ti</span>
          <h2>{demo.title}</h2>
          <WeddingDate demo={demo} />
        </div>
        <button
          className="post-envelope"
          type="button"
          aria-expanded={open}
          aria-controls="post-letter"
          onClick={() => setOpen(!open)}
        >
          <span className="post-object" aria-hidden="true">
            <span className="post-card">
              <b>¡Nos casamos!</b>
              <i>Paula &amp; Nico</i>
            </span>
            <span className="post-front" />
            <span className="post-flap" />
            <span className="post-seal">P·N</span>
          </span>
          <span className="post-label">
            {open ? "Cerrar el sobre" : "Romper el sello"}
          </span>
        </button>
      </header>
      <section className="post-letter" id="post-letter" hidden={!open}>
        <h3>La última carta que faltaba</h3>
        <p>{demo.invitation}</p>
        {demo.moments.map(([label, text], index) => (
          <details key={label}>
            <summary>
              {label} <span aria-hidden="true">⌄</span>
            </summary>
            <div>
              <blockquote>{text}</blockquote>
              <WeddingPortrait demo={demo} suffix={storyFrames[index]} />
            </div>
          </details>
        ))}
      </section>
      <div
        className="post-address"
        id="datos-correo"
        role="region"
        aria-label="Datos del evento"
        tabIndex={-1}
      >
        <div className="post-picture">
          <WeddingPortrait
            demo={demo}
            eager
            caption={"Nos vemos en " + demo.city}
          />
          <p>{access}</p>
        </div>
        <div className="post-itinerary">
          <div className="postmark" aria-hidden="true">
            06 NOV
            <br />
            2027
          </div>
          <WeddingDate demo={demo} />
          <h3>{site.name}</h3>
          <p>{site.area}</p>
          <Directions demo={demo} site={site} />
          <ol>
            {agenda.map(({ label, date }) => (
              <li key={label}>
                <Time date={date} />
                <span>{label}</span>
              </li>
            ))}
          </ol>
          <p>{demo.dress}</p>
          <Calendar demo={demo} label="Guardar la fecha" />
        </div>
      </div>
      <DemoGallery demo={demo} />
      <article className="post-reply">
        <h3>Una carta de vuelta</h3>
        <p>{gifts}</p>
        <DemoConfirmation demo={demo} />
        <p className="post-ps">Con cariño, {demo.names}</p>
      </article>
    </div>
  );
}

export function Mountain({ demo }: DemoProps) {
  const [stop, setStop] = useState(0);
  const { agenda, sites, access, travel, gifts } = demoLogistics(demo);
  return (
    <div className={"trail wed stop-" + stop}>
      <header className="trail-heading">
        <span>{demo.names} · Quindío, Colombia</span>
        <WeddingDate demo={demo} />
      </header>
      <div className="trail-atlas">
        <aside className="trail-map">
          <h2>{demo.title}</h2>
          <p>{demo.invitation}</p>
          <div
            className="trail-paper"
            role="group"
            aria-label="Paradas del mapa"
          >
            <svg
              viewBox="0 0 300 200"
              aria-hidden="true"
              preserveAspectRatio="none"
            >
              <path
                d="M20 152 Q100 200 119 129 T236 98 Q264 115 274 30"
                strokeDasharray="4 5"
              />
              <path
                d="M20 152 Q100 200 119 129 T236 98 Q264 115 274 30"
                pathLength="100"
              />
            </svg>
            {demo.moments.map(([name], i) => (
              <button
                key={name}
                type="button"
                aria-pressed={stop === i}
                onClick={() => setStop(i)}
              >
                {name}
              </button>
            ))}
          </div>
          <Jump to="datos-cordillera">Ver mapa de llegada ↗</Jump>
        </aside>
        <section className="trail-log" aria-label="Cuaderno de ruta">
          <WeddingPortrait demo={demo} eager />
          <div key={stop} className="trail-excerpt">
            <div aria-live="polite">
              <h3>{demo.moments[stop][0]}</h3>
              <p>{demo.moments[stop][1]}</p>
            </div>
            <WeddingPortrait demo={demo} suffix={storyFrames[stop]} />
          </div>
        </section>
      </div>
      <section
        className="trail-trek"
        id="datos-cordillera"
        tabIndex={-1}
        aria-label="Datos del evento"
      >
        <h3>Cómo llegar al valle</h3>
        <div className="trail-stops">
          {sites.map((site, i) => (
            <article key={site.name}>
              <span>{site.title}</span>
              <h4>{site.name}</h4>
              <p>{site.area}</p>
              <Directions demo={demo} site={site} />
              <p>{i ? access : travel}</p>
              {agenda
                .filter((slot) => slot.site.name === site.name)
                .map(({ label, date }) => (
                  <div key={label}>
                    <Time date={date} /> · {label}
                  </div>
                ))}
            </article>
          ))}
        </div>
        <aside className="trail-pack">
          <h4>En la mochila</h4>
          <p>
            {demo.dress} {gifts}
          </p>
          <Calendar demo={demo} label="Guardar la ruta" />
        </aside>
      </section>
      <section className="trail-camp">
        <DemoConfirmation demo={demo} />
        <div>
          <h3>Nos vemos en el valle.</h3>
          <Countdown demo={demo} />
          <Jump to="album-cordillera">Recorrer el diario fotográfico ↘</Jump>
        </div>
      </section>
      <DemoGallery demo={demo} />
    </div>
  );
}

export function Vinyl({ demo }: DemoProps) {
  const [track, setTrack] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [error, setError] = useState("");
  const playerRef = useRef<HTMLAudioElement | null>(null);
  const sleeve = useRef<HTMLDivElement>(null);
  const {
    agenda,
    sites: [site],
    access,
    gifts,
  } = demoLogistics(demo);
  useEffect(() => {
    const audio = sleeve.current
      ?.closest(".experience")
      ?.querySelector("audio");
    if (!audio) return;
    playerRef.current = audio;
    const reflect = () => setSpinning(!audio.paused);
    audio.addEventListener("play", reflect);
    audio.addEventListener("playing", reflect);
    audio.addEventListener("pause", reflect);
    return () => {
      audio.removeEventListener("play", reflect);
      audio.removeEventListener("playing", reflect);
      audio.removeEventListener("pause", reflect);
    };
  }, []);
  async function turntable(index: number, toggle = false) {
    setTrack(index);
    const player = playerRef.current;
    if (!player) return;
    if (toggle && !player.paused) {
      player.pause();
      return;
    }
    try {
      setError("");
      if (player.paused) await player.play();
      if (!toggle && Number.isFinite(player.duration))
        player.currentTime = (player.duration * index) / 3;
    } catch {
      setSpinning(false);
      setError("Activa el sonido de tu navegador para escuchar el disco.");
    }
  }
  return (
    <div
      className={"lp wed track-" + track}
      ref={sleeve}
      data-playing={spinning}
    >
      <div className="lp-front">
        <header>
          <span>{demo.names} · En vivo</span>
          <h2>{demo.title}</h2>
          <WeddingDate demo={demo} />
        </header>
        <section className="lp-player" aria-label="Tornamesa">
          <button
            type="button"
            className="lp-vinyl"
            aria-label={
              spinning ? "Detener el vinilo" : "Encender la tornamesa"
            }
            onClick={() => void turntable(track, true)}
          >
            <span className="lp-spin" aria-hidden="true">
              <b>S + T</b>
            </span>
            <span className="lp-arm" aria-hidden="true" />
            <span className="lp-play">
              {spinning ? "Ⅱ Pausar el disco" : "▶ Escuchar el disco"}
            </span>
          </button>
          <div className="lp-tracks">
            <p>{demo.invitation}</p>
            {demo.moments.map(([name], index) => (
              <button
                type="button"
                key={name}
                aria-pressed={track === index}
                onClick={() => void turntable(index)}
              >
                <span>{name}</span>
                <i aria-hidden="true">▮▮▮▮</i>
              </button>
            ))}
            <p aria-live="polite">{error || demo.moments[track][1]}</p>
          </div>
        </section>
        <div className="lp-contact">
          <WeddingPortrait demo={demo} eager />
          <WeddingPortrait
            demo={demo}
            key={track}
            suffix={storyFrames[track]}
          />
        </div>
      </div>
      <DemoGallery demo={demo} />
      <section
        id="datos-vinilo"
        aria-label="Datos del evento"
        className="lp-back"
        tabIndex={-1}
      >
        <div className="lp-poster">
          <h3>En concierto</h3>
          <WeddingDate demo={demo} />
          <h4>{site.name}</h4>
          <p>
            {site.area} · {demo.city}
          </p>
          <Directions demo={demo} site={site} />
          <Calendar demo={demo} label="Añadir al calendario" />
        </div>
        <div className="lp-set">
          <ol>
            {agenda.map(({ label, date }, i) => (
              <li key={label}>
                <b>A{i + 1}</b>
                <span>{label}</span>
                <Time date={date} />
              </li>
            ))}
          </ol>
          <p>{access}</p>
          <p>
            {demo.dress} {gifts}
          </p>
        </div>
        <DemoConfirmation demo={demo} />
      </section>
    </div>
  );
}

export function Newspaper({ demo }: DemoProps) {
  const [edition, setEdition] = useState(false);
  const {
    agenda,
    sites: [site],
    access,
    gifts,
  } = demoLogistics(demo);
  return (
    <article className="gazette wed" data-extra={edition}>
      <header className="gazette-head">
        <div>
          <span>Bogotá</span>
          <WeddingDate demo={demo} />
        </div>
        <h2>{demo.title}</h2>
        <p>El diario de {demo.names}</p>
      </header>
      <nav aria-label="Secciones del diario">
        <Jump to="cronica">Crónica</Jump>
        <Jump to="datos-archivo">Servicios</Jump>
        <Jump to="rsvp-archivo">Carta al editor</Jump>
      </nav>
      <div className="gazette-columns">
        <section id="cronica" tabIndex={-1}>
          <h3>Camila y Leo anuncian su boda</h3>
          <p>{demo.invitation}</p>
          <WeddingPortrait demo={demo} eager caption={demo.moments[0][1]} />
          <button
            type="button"
            aria-expanded={edition}
            aria-controls="gazette-extra"
            onClick={() => setEdition(!edition)}
          >
            {edition ? "Volver a la portada" : "Leer la edición extra"}{" "}
            <span aria-hidden="true">↝</span>
          </button>
          <div className="gazette-extra" id="gazette-extra" hidden={!edition}>
            <WeddingPortrait demo={demo} suffix="-story-1" />
            <blockquote>{demo.moments[1][1]}</blockquote>
            <WeddingPortrait demo={demo} suffix="-story-2" />
          </div>
        </section>
        <aside
          className="gazette-services"
          id="datos-archivo"
          aria-label="Datos del evento"
          tabIndex={-1}
        >
          <h3>Agenda de domingo</h3>
          <WeddingDate demo={demo} />
          <dl>
            {agenda.map(({ date, label }) => (
              <div key={label}>
                <dt>
                  <Time date={date} />
                </dt>
                <dd>{label}</dd>
              </div>
            ))}
          </dl>
          <Calendar demo={demo} label="Guardar la agenda" />
          <h4>{site.name}</h4>
          <p>{site.area}</p>
          <Directions demo={demo} site={site} />
          <p>{access}</p>
          <h4>Sociedad</h4>
          <p>
            {demo.dress} {gifts}
          </p>
        </aside>
      </div>
      <section className="gazette-newsroom">
        <aside>
          <WeddingPortrait demo={demo} detail />
          <h3>Al cierre de esta edición</h3>
          <p>{demo.moments[2][1]}</p>
          <Jump to="album-archivo">Archivo fotográfico ↗</Jump>
        </aside>
        <DemoConfirmation demo={demo} />
      </section>
      <DemoGallery demo={demo} />
    </article>
  );
}

export function Dinner({ demo }: DemoProps) {
  const [course, setCourse] = useState(0);
  const {
    agenda,
    sites: [site],
    access,
    gifts,
  } = demoLogistics(demo);
  return (
    <div className={"supper wed course-" + course}>
      <header className="supper-welcome">
        <div className="supper-candles" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <span>Cena de boda · {demo.city}</span>
        <h2>{demo.title}</h2>
        <p>{demo.names}</p>
        <WeddingDate demo={demo} />
        <WeddingPortrait demo={demo} eager />
        <blockquote>{demo.invitation}</blockquote>
      </header>
      <section
        className="supper-menu"
        id="datos-atelier"
        aria-label="Datos del evento"
        tabIndex={-1}
      >
        <div className="supper-table">
          <div className="supper-plate" aria-hidden="true">
            <span>{["I", "II", "III"][course]}</span>
          </div>
          <WeddingPortrait
            demo={demo}
            suffix={storyFrames[course]}
            key={course}
          />
        </div>
        <div className="supper-card">
          <h3>Menú de la noche</h3>
          <p>Elige un tiempo para descubrirlo.</p>
          <div role="group" aria-label="Tiempos del menú">
            {demo.moments.map(([name, text], i) => (
              <div key={name} className="supper-course">
                <button
                  type="button"
                  aria-expanded={course === i}
                  onClick={() => setCourse(i)}
                >
                  <span>{name}</span>
                  <Time date={agenda[i].date} />
                </button>
                <p>{agenda[i].label}</p>
                {course === i && (
                  <p className="supper-recipe" aria-live="polite">
                    {text}
                  </p>
                )}
              </div>
            ))}
          </div>
          <Jump to="rsvp-atelier">Reserva un lugar a la mesa ↘</Jump>
        </div>
      </section>
      <section className="supper-reservation">
        <div>
          <h3>{site.name}</h3>
          <p>{site.area}</p>
          <Directions demo={demo} site={site} />
          <p>{access}</p>
          <Calendar demo={demo} label="Guardar la cena en mi calendario" />
        </div>
        <div>
          <p>{demo.dress}</p>
          <p>{gifts}</p>
          <p>Si tienes una restricción alimentaria, cuéntanos al confirmar.</p>
        </div>
      </section>
      <DemoGallery demo={demo} />
      <div className="supper-guest">
        <h3>La silla que guardamos para ti</h3>
        <DemoConfirmation demo={demo} />
      </div>
    </div>
  );
}

export function Fold({ demo }: DemoProps) {
  const [fold, setFold] = useState(0);
  const {
    agenda,
    sites: [site],
    access,
    gifts,
  } = demoLogistics(demo);
  return (
    <div className={"crane wed sheet-" + fold}>
      <header className="crane-cover">
        <div className="crane-bird" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <span>{demo.names}</span>
        <h2>{demo.title}</h2>
        <WeddingDate demo={demo} />
        <p>{demo.invitation}</p>
      </header>
      <section className="crane-folds" aria-label="Pliegues">
        <div className="crane-paper" key={fold}>
          <WeddingPortrait
            demo={demo}
            eager={fold === 0}
            suffix={["", "-story-1", "-story-2"][fold]}
          />
          <article aria-live="polite">
            <h3>{demo.moments[fold][0]}</h3>
            <p>{demo.moments[fold][1]}</p>
            {fold === 1 && <Countdown demo={demo} />}
            {fold === 2 && (
              <button
                type="button"
                onClick={(event) =>
                  focusInvitationSection(event.currentTarget, "rsvp-origami")
                }
              >
                Dejo mi grulla
              </button>
            )}
          </article>
        </div>
        <nav className="crane-bookmark" aria-label="Pasar por los pliegues">
          <button
            type="button"
            disabled={!fold}
            onClick={() => setFold(fold - 1)}
          >
            Plegar
          </button>
          <span>{fold + 1} / 3</span>
          <button type="button" onClick={() => setFold((fold + 1) % 3)}>
            {fold === 2 ? "Volver a plegar" : "Desdoblar"}
          </button>
        </nav>
      </section>
      <div
        id="datos-origami"
        className="crane-cards"
        role="region"
        tabIndex={-1}
        aria-label="Datos del evento"
      >
        <section>
          <WeddingDate demo={demo} />
          <h3>{site.name}</h3>
          <p>
            {site.area} · {demo.city}
          </p>
          <Directions demo={demo} site={site} />
          <p>{access}</p>
        </section>
        <section>
          <h3>El día</h3>
          {agenda.map(({ date, label }) => (
            <p key={label}>
              <Time date={date} /> · {label}
            </p>
          ))}
          <Calendar demo={demo} label="Guardar el día" />
        </section>
        <section>
          <WeddingPortrait demo={demo} detail />
          <p>
            {demo.dress} {gifts}
          </p>
        </section>
      </div>
      <DemoGallery demo={demo} />
      <div className="crane-keepsake">
        <DemoConfirmation demo={demo} />
        <p>
          Al llegar encontrarás una grulla de papel. Llévala contigo para
          recordar este día.
        </p>
      </div>
    </div>
  );
}

const gems = ["Ámbar", "Esmeralda", "Rubí"];
export function Glass({ demo }: DemoProps) {
  const [pane, setPane] = useState(0);
  const {
    agenda,
    sites: [site],
    access,
    gifts,
  } = demoLogistics(demo);
  return (
    <div className={"lancet wed light-" + pane}>
      <header className="lancet-window">
        <div className="lancet-pane" aria-hidden="true">
          <div className="lancet-rose">
            {Array.from({ length: 12 }, (_, i) => (
              <i key={i} style={{ transform: "rotate(" + i * 30 + "deg)" }} />
            ))}
          </div>
        </div>
        <span>{demo.names} · Bogotá</span>
        <h2>{demo.title}</h2>
        <WeddingDate demo={demo} />
        <p>{demo.invitation}</p>
        <div
          className="lancet-choices"
          role="group"
          aria-label="Elige el color del vitral"
        >
          {gems.map((name, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={pane === i}
              onClick={() => setPane(i)}
            >
              {name}
            </button>
          ))}
        </div>
      </header>
      <section className="lancet-piece">
        <WeddingPortrait demo={demo} eager />
        <div key={pane} className="lancet-memory" aria-live="polite">
          <WeddingPortrait demo={demo} suffix={storyFrames[pane]} />
          <div>
            <h3>{demo.moments[pane][0]}</h3>
            <p>{demo.moments[pane][1]}</p>
          </div>
        </div>
      </section>
      <section
        id="datos-vitral"
        aria-label="Datos del evento"
        tabIndex={-1}
        className="lancet-day"
      >
        <h3>Cuando cambie la luz</h3>
        <WeddingDate demo={demo} />
        <ol>
          {agenda.map(({ label, date }, i) => (
            <li key={label} data-lit={pane === i}>
              <Time date={date} />
              <span>{label}</span>
            </li>
          ))}
        </ol>
        <h4>{site.name}</h4>
        <p>{site.area}</p>
        <Directions demo={demo} site={site} />
        <p>{access}</p>
        <Calendar demo={demo} label="Guardar la fecha" />
      </section>
      <div className="lancet-gathering">
        <aside>
          <h3>Una pista de todos los colores</h3>
          <p>
            {demo.dress} {gifts}
          </p>
          <Countdown demo={demo} />
        </aside>
        <DemoConfirmation demo={demo} />
      </div>
      <DemoGallery demo={demo} />
    </div>
  );
}
