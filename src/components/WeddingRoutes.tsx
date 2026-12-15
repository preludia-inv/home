import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { demoLogistics } from "../lib/demo-logistics";
import { Directions, Time, WeddingDate } from "./wedding-parts";
import { Calendar, Countdown, Jump } from "./demo-parts";
import type { DemoProps } from "./demo-parts";
import { DemoConfirmation } from "./DemoGuestDetails";
import { DemoGallery } from "./DemoGallery";
import { WeddingPortrait } from "./WeddingPortrait";
import "../wedding-editorial.css";

export { Garden } from "./GardenWedding";

const storyFrames = ["-story-1", "-story-2", "-detail"] as const;

export { Cinema } from "./CinemaWedding";
export { Fold } from "./PaperWedding";

export function Tide({ demo }: DemoProps) {
  const [position, setPosition] = useState(50);
  const phase = Math.round(position / 50);
  const night = Math.max(0, (position - 46) / 54);
  const sunset = Math.min(1, position / 50);
  const horizon = {
    "--sun-x": `${10 + position * 0.8}%`,
    "--sun-y": `${25 + Math.sin((position * Math.PI) / 100) * 45}%`,
    "--moon": night,
    "--sea-level": `${16 + position * 0.22}%`,
    "--sky": `color-mix(in srgb, color-mix(in srgb, #d7e9db, #ebb187 ${sunset * 100}%), #342f52 ${night * 100}%)`,
    "--sea": `color-mix(in srgb, color-mix(in srgb, #32696c, #8e5c64 ${sunset * 100}%), #201f3a ${night * 100}%)`,
  } as CSSProperties;
  const { agenda, sites, access, travel, gifts } = demoLogistics(demo);
  return (
    <div className={"coast wed sea-" + phase} style={horizon}>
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
            <div className="coast-waterline">
              <span />
              <svg viewBox="0 0 600 60" preserveAspectRatio="none">
                {[0, 1, 2].map((index) => (
                  <path
                    key={index}
                    d="M0 8 Q25 -3 50 8 T100 8 T150 8 T200 8 T250 8 T300 8 T350 8 T400 8 T450 8 T500 8 T550 8 T600 8 V60 H0Z"
                  />
                ))}
              </svg>
            </div>
          </div>
          <label>
            Desliza desde el sol hasta la luna
            <input
              type="range"
              min="0"
              max="100"
              aria-valuetext={demo.moments[phase][0]}
              value={position}
              onChange={(event) =>
                setPosition(event.currentTarget.valueAsNumber)
              }
            />
          </label>
          <div className="coast-times">
            {demo.moments.map(([title], i) => (
              <button
                type="button"
                aria-pressed={i === phase}
                key={title}
                onClick={() => setPosition(i * 50)}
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
            <span className="post-seal">
              <span>P·N</span>
              <span>P·N</span>
            </span>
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
              <path
                d="M20 152 Q100 200 119 129 T236 98 Q264 115 274 30"
                pathLength="100"
                className="trail-traveller"
              />
              <g className="trail-relief">
                <path d="M15 66L45 17L75 66ZM55 32L64 21L96 66H75M31 40L40 38L45 43L50 37L61 43" />
                <path d="M192 180L227 125L260 180ZM243 151L254 130L286 180H260M213 148L223 144L228 149L233 142L239 145" />
              </g>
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
          <p className="trail-fieldbook" aria-live="polite">
            <span>0{stop + 1} / 03</span> {demo.moments[stop][1]}
          </p>
          <Jump to="datos-cordillera">Ver mapa de llegada ↗</Jump>
        </aside>
        <section className="trail-log" aria-label="Cuaderno de ruta">
          <WeddingPortrait demo={demo} eager />
          <div key={stop} className="trail-excerpt">
            <div aria-live="polite">
              <h3>{demo.moments[stop][0]}</h3>
              <p>
                {
                  [
                    "Entre las casas de colores de Salento.",
                    "Un respiro en la subida.",
                    "El lugar que escogimos para decir que sí.",
                  ][stop]
                }
              </p>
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
  const pendingTrack = useRef<number | null>(null);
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
    const cue = () => {
      if (pendingTrack.current === null || !Number.isFinite(audio.duration))
        return;
      audio.currentTime = (audio.duration * pendingTrack.current) / 3;
      pendingTrack.current = null;
    };
    const followGroove = () => {
      if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
      const progress = audio.currentTime / audio.duration;
      setTrack(Math.min(2, Math.floor(progress * 3)));
      sleeve.current?.style.setProperty("--groove", `${5 + progress * 20}deg`);
    };
    audio.addEventListener("loadedmetadata", cue);
    audio.addEventListener("timeupdate", followGroove);
    audio.addEventListener("seeked", followGroove);
    audio.addEventListener("play", reflect);
    audio.addEventListener("playing", reflect);
    audio.addEventListener("pause", reflect);
    return () => {
      audio.removeEventListener("loadedmetadata", cue);
      audio.removeEventListener("timeupdate", followGroove);
      audio.removeEventListener("seeked", followGroove);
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
      if (!toggle) {
        if (Number.isFinite(player.duration))
          player.currentTime = (player.duration * index) / 3;
        else pendingTrack.current = index;
      }
      if (player.paused) await player.play();
    } catch (reason) {
      if (reason instanceof DOMException && reason.name === "AbortError")
        return;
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
            <span className="lp-arm" aria-hidden="true">
              <i key={track} />
            </span>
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
                <i aria-hidden="true">
                  <b />
                  <b />
                  <b />
                  <b />
                  <b />
                </i>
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
          <div
            className="gazette-insert"
            id="gazette-extra"
            aria-hidden={!edition}
            inert={!edition}
          >
            <div>
              <div className="gazette-extra">
                <header>
                  <b>Edición extra</b> La crónica del domingo
                </header>
                <div>
                  <WeddingPortrait demo={demo} suffix="-story-1" />
                  <blockquote>{demo.moments[1][1]}</blockquote>
                  <WeddingPortrait demo={demo} suffix="-story-2" />
                </div>
                <footer>Camila &amp; Leo · Sociedad · 02</footer>
              </div>
            </div>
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

function PlaceSetting({ course }: { course: number }) {
  return (
    <svg className="supper-setting" viewBox="0 0 160 160" fill="none">
      <g
        className="supper-serving"
        stroke="#8a431c"
        strokeWidth="1.7"
        strokeLinejoin="round"
      >
        {course === 0 ? (
          [0, 120, 240].map((angle) => (
            <g key={angle} transform={`rotate(${angle},80,80)`}>
              <ellipse cx="80" cy="43" rx="28" ry="18" fill="#c68443" />
              <ellipse cx="80" cy="39" rx="28" ry="18" fill="#ffcc7f" />
              <g fill="#d45137">
                <circle cx="68" cy="40" r="9" />
                <circle cx="82" cy="35" r="9" />
                <circle cx="85" cy="46" r="7" />
              </g>
              <path d="M77 44Q82 26 103 29Q93 47 77 44Z" fill="#4c7843" />
            </g>
          ))
        ) : course === 1 ? (
          <>
            <ellipse cx="80" cy="80" rx="64" ry="57" fill="#eba34d" />
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <g key={angle} transform={`rotate(${angle},80,80)`}>
                <path d="M80 80Q34 46 85 26Q116 44 80 80Z" fill="#ffdc97" />
                <path d="M80 76Q62 47 95 36Q98 60 80 76Z" fill="#759154" />
                <circle cx="80" cy="60" r="6" fill="#b73020" />
              </g>
            ))}
          </>
        ) : (
          <>
            <path d="M20 49H139V97Q116 151 20 118Z" fill="#b97736" />
            <path d="M20 49L139 97V109L20 81Z" fill="#fff3d4" />
            <path d="M20 49Q38 11 102 29L139 97L20 49Z" fill="#fff0b1" />
            <path d="M46 36Q73 61 103 37Q71 6 46 36Z" fill="#f69c23" />
            <path d="M64 106Q88 125 116 108Q81 79 64 106Z" fill="#e68022" />
            <path d="M55 47Q64 22 77 22Q81 45 55 47Z" fill="#3a7748" />
          </>
        )}
      </g>
      <g
        className="supper-dome"
        fill="#b98f54"
        stroke="#674729"
        strokeWidth="2"
      >
        <circle cx="80" cy="80" r="76" />
        <circle cx="80" cy="80" r="66" fill="#dfc08c" />
        <path
          d="M25 61A59 59 0 0 1 100 25"
          strokeWidth="6"
          stroke="#fff6dd"
          strokeLinecap="round"
        />
        <circle cx="80" cy="80" r="12" />
      </g>
    </svg>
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
            <span>
              {["I", "II", "III"][course]}
              <PlaceSetting course={course} key={course} />
            </span>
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
                <div className="supper-fold" aria-hidden={course !== i}>
                  <div>
                    {i === course && (
                      <div className="supper-tasting" aria-hidden="true">
                        <PlaceSetting course={i} />
                      </div>
                    )}
                    <p className="supper-recipe">{text}</p>
                  </div>
                </div>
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
          <div className="lancet-prism" key={pane}>
            {Array.from({ length: 12 }, (_, index) => (
              <span
                key={index}
                style={
                  {
                    "--angle": `${index * 30}deg`,
                    animationDelay: `${index * 40}ms`,
                  } as CSSProperties
                }
              />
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
        <div key={pane + "-ray"} className="lancet-ray" aria-hidden="true" />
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
