import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { asset } from "../config";
import {
  demoLogistics,
  formatDemoDateTime,
  formatDemoTime,
  googleDemoCalendar,
} from "../lib/demo-logistics";
import { Calendar, Countdown, Jump } from "./demo-parts";
import type { DemoProps } from "./demo-parts";
import { DemoConfirmation } from "./DemoGuestDetails";
import { DemoGallery } from "./DemoGallery";
import "../quince-editorial.css";

export { Orbit } from "./OrbitInvitation";

function Portrait({ demo }: DemoProps) {
  return (
    <img
      className="quince-portrait"
      src={asset(`images/portraits/${demo.id}.webp`)}
      width="1254"
      height="1254"
      fetchPriority="high"
      decoding="async"
      alt={`Retrato ficticio de ${demo.names} para sus quince años`}
    />
  );
}

function Scene({
  demo,
  alt,
  caption,
  suffix = "-detail",
}: DemoProps & { alt: string; caption: string; suffix?: string }) {
  const wide =
    suffix === "-detail" && ["mariposa", "arcade", "runway"].includes(demo.id);
  return (
    <figure className={wide ? "quince-scene scene-wide" : "quince-scene"}>
      <img
        loading="lazy"
        decoding="async"
        src={asset(`images/portraits/${demo.id}${suffix}.webp`)}
        width={wide ? 1000 : 440}
        height={wide ? 498 : 440}
        alt={alt}
      />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
function Arrival({ demo }: DemoProps) {
  const date = demoLogistics(demo).sites[0].arrival;
  return <time dateTime={date.toISOString()}>{formatDemoDateTime(date)}</time>;
}
function Doors({ demo }: DemoProps) {
  const { sites, access, travel } = demoLogistics(demo);
  return (
    <div className="xv-doors">
      {sites.map((site) => (
        <article key={site.name}>
          <span>
            {site.title} · {formatDemoTime(site.arrival)}
          </span>
          <h4>{site.name}</h4>
          <p>
            {site.area} · {demo.city}
          </p>
          <div className="xv-directions">
            <a
              href={site.mapUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Abrir en Google Maps: ${site.title}`}
            >
              Google Maps ↗
            </a>
            <a
              href={googleDemoCalendar(demo, site)}
              target="_blank"
              rel="noreferrer"
              aria-label={`Google Calendar: ${site.title}`}
            >
              Google Calendar ↗
            </a>
          </div>
        </article>
      ))}
      <p>{access}</p>
      {travel && <p>{travel}</p>}
    </div>
  );
}
function Sequence({ demo }: DemoProps) {
  return (
    <ol className="xv-sequence">
      {demoLogistics(demo).agenda.map(({ date, label }) => (
        <li key={label}>
          <time dateTime={date.toISOString()}>{formatDemoTime(date)}</time>
          <span>{label}</span>
        </li>
      ))}
    </ol>
  );
}
function Notes({ demo }: DemoProps) {
  const { gifts } = demoLogistics(demo);
  return (
    <dl className="xv-notes">
      <dt>Vestuario</dt>
      <dd>{demo.dress}</dd>
      {gifts && (
        <>
          <dt>Regalos</dt>
          <dd>{gifts}</dd>
        </>
      )}
    </dl>
  );
}

function QuickReply({
  title,
  yes,
  no,
  answer,
  onChange,
}: {
  title: string;
  yes: string;
  no: string;
  answer: boolean | null;
  onChange: (choice: boolean) => void;
}) {
  return (
    <div className="xv-quick-reply" role="group" aria-label={title}>
      <h3>{title}</h3>
      <div>
        <button
          type="button"
          aria-pressed={answer === true}
          onClick={() => onChange(true)}
        >
          {yes}
        </button>
        <button
          type="button"
          aria-pressed={answer === false}
          onClick={() => onChange(false)}
        >
          {no}
        </button>
      </div>
      <p role="status">
        {answer === null
          ? "Prueba tu respuesta. Solo se verá en esta página."
          : answer
            ? "Ejemplo de respuesta: asistiré."
            : "Ejemplo de respuesta: no asistiré."}
      </p>
    </div>
  );
}

const rounds = [
  [
    "En mi primera partida nunca lograba pasar del segundo nivel.",
    "Mi hermano guardaba una ficha en el bolsillo para que pudiera intentarlo otra vez.",
  ],
  [
    "En casa tenemos una regla.",
    "Quien gana la partida elige la siguiente canción. Esta vez te toca a ti.",
  ],
  [
    "¿Y si bailamos?",
    "Voy a guardar la última ficha para ti. Nos vemos frente a las luces verdes.",
  ],
] as const;
export function Arcade({ demo }: DemoProps) {
  const [answer, setAnswer] = useState<boolean | null>(null);
  const [round, setRound] = useState(1);
  const [tokens, setTokens] = useState<number[]>([]);
  const [screen, setScreen] = useState<"play" | "lobby" | "score">("play");
  const [playing, setPlaying] = useState(false);
  const cabinet = useRef<HTMLElement>(null);
  const completed = tokens.length === 3;
  function openCabinet(panel: "play" | "score") {
    setPlaying(true);
    setScreen(panel);
    cabinet.current?.focus({ preventScroll: true });
    cabinet.current?.scrollIntoView({ block: "start" });
  }
  function press(index: number) {
    setRound(index);
    setTokens((old) => (old.includes(index) ? old : [...old, index]));
  }
  return (
    <div className="stars-arcade xv-route">
      <header className="arcade-board">
        <div className="arcade-title">
          <p>Isabela · 15 años</p>
          <h2>{demo.title}</h2>
          <Arrival demo={demo} />
          <p>{demo.invitation}</p>
          <nav aria-label="Inicio de la partida">
            <button type="button" onClick={() => openCabinet("play")}>
              <span aria-hidden="true">▶</span>
              {tokens.length || playing
                ? "Volver a la partida"
                : "Iniciar partida"}
            </button>
            <Jump to="datos-arcade">Ir al evento</Jump>
          </nav>
        </div>
        <figure className="arcade-display">
          <Portrait demo={demo} />
          <figcaption>JUGADORA 01 · ISA</figcaption>
        </figure>
        <div
          className="arcade-hearts"
          aria-label={`${tokens.length} de 3 fichas`}
        >
          {[0, 1, 2].map((i) => (
            <span key={i} data-earned={tokens.includes(i)} aria-hidden="true">
              ♥
            </span>
          ))}
        </div>
      </header>
      <section
        ref={cabinet}
        id="consola"
        className="arcade-cabinet"
        tabIndex={-1}
      >
        <nav aria-label="Pantallas del juego">
          <button
            type="button"
            aria-pressed={screen === "play"}
            onClick={() => setScreen("play")}
          >
            Partida
          </button>
          <button
            type="button"
            aria-pressed={screen === "lobby"}
            onClick={() => setScreen("lobby")}
          >
            Datos de la fiesta
          </button>
          <button
            type="button"
            aria-pressed={screen === "score"}
            onClick={() => setScreen("score")}
          >
            Mi pase
          </button>
        </nav>
        {screen === "play" && (
          <div className="arcade-play">
            <div className="arcade-game">
              <h3>Gana tres fichas</h3>
              <p>
                Toca cada mando para recoger una ficha y descubrir un recuerdo
                de Isa.
              </p>
              <div
                className="arcade-lanes"
                data-on={playing}
                aria-hidden="true"
              >
                {[0, 1, 2].map((i) => (
                  <div key={i}>
                    <span>0{i + 1}</span>
                    <b data-collected={tokens.includes(i)}>★</b>
                  </div>
                ))}
                <span
                  className="arcade-cursor"
                  style={{ top: `${((round + 0.5) * 100) / 3}%` }}
                >
                  <svg viewBox="0 0 16 12" shapeRendering="crispEdges">
                    <path
                      fill="#a9f979"
                      d="M2 1h2v2h2V1h4v2h2V1h2v3h-1v1h2v2h1v3h-2V8h-1v3h-2v-1H5v1H3V8H2v2H0V7h1V5h2V4H2Z"
                    />
                    <path
                      fill="#170f36"
                      d="M4 5h2v2H4zm6 0h2v2h-2zM7 8h2v1H7z"
                    />
                  </svg>
                </span>
                {tokens.length > 0 && (
                  <i
                    key={round}
                    className="arcade-shot"
                    style={{ top: `${((round + 0.5) * 100) / 3}%` }}
                  />
                )}
              </div>
              <div
                className="arcade-levels"
                aria-label="Mandos de Isabela"
                role="group"
              >
                {demo.moments.map(([label], index) => (
                  <button
                    type="button"
                    key={label}
                    aria-pressed={tokens.includes(index)}
                    onClick={() => press(index)}
                  >
                    <strong aria-hidden="true">{label[0]}</strong>
                    {label}
                  </button>
                ))}
              </div>
              <p role="status">
                {completed
                  ? "¡Nivel quince desbloqueado!"
                  : `${tokens.length} de 3 niveles descubiertos`}
              </p>
              {completed && (
                <button
                  type="button"
                  className="arcade-reward"
                  onClick={() => openCabinet("score")}
                >
                  Abrir pase desbloqueado →
                </button>
              )}
            </div>
            <div key={round} className="arcade-flash" aria-live="polite">
              <Scene
                demo={demo}
                suffix={["-story-1", "-detail", "-story-2"][round]}
                alt={
                  [
                    "Isabela en una partida arcade",
                    "Sala de máquinas de neón",
                    "Isabela en la pista",
                  ][round]
                }
                caption={demo.schedule[round]}
              />
              <h4>{rounds[round][0]}</h4>
              <p>{rounds[round][1]}</p>
            </div>
          </div>
        )}
        {screen === "lobby" && (
          <div className="arcade-lobby-screen">
            <h3>Itinerario</h3>
            <Sequence demo={demo} />
            <Jump to="datos-arcade">Abrir mapa y horario →</Jump>
          </div>
        )}
        {screen === "score" && (
          <div className="arcade-score">
            <div className="arcade-score-strip" aria-hidden="true">
              <b>ISA · XV</b>
              <span>{tokens.length * 100} PTS</span>
              <span>
                {[0, 1, 2]
                  .map((i) => (tokens.includes(i) ? "★" : "☆"))
                  .join(" ")}
              </span>
            </div>
            <p>
              {completed
                ? "¡Guardé una ficha para ti!"
                : "Puedes venir aunque te falten fichas."}
            </p>
            <QuickReply
              answer={answer}
              onChange={setAnswer}
              title="Registra tu pase de jugador"
              yes="Me uno a la partida"
              no="No podré jugar"
            />
            <Jump to="rsvp-arcade">Revisar mi pase ↘</Jump>
          </div>
        )}
      </section>
      <section
        id="datos-arcade"
        aria-label="Datos del evento"
        className="arcade-pass"
        tabIndex={-1}
      >
        <div>
          <h3>Acceso de jugadores</h3>
          <Arrival demo={demo} />
          <Countdown demo={demo} />
          <Doors demo={demo} />
          <Calendar demo={demo} />
        </div>
        <div>
          <h3>Tu misión</h3>
          <Sequence demo={demo} />
          <Notes demo={demo} />
        </div>
        <DemoConfirmation
          demo={demo}
          attending={answer ?? true}
          onAttendanceChange={setAnswer}
        />
      </section>
      <DemoGallery demo={demo} />
    </div>
  );
}

const runwayLooks = [
  {
    suffix: "-story-1",
    alt: "El equipo ajusta el vestido rojo de Renata detrás del telón",
    title: "Antes de los flashes",
    note: "Mi modista dice que el vestido se termina con la última puntada minutos antes de salir. Detrás del telón les dejaré una cámara para sacar una foto antes de que empiecen los flashes.",
  },
  {
    suffix: "-story-2",
    alt: "Renata desfila de rojo entre los fotógrafos de su fiesta",
    title: "El vestido de la portada",
    note: "Marqué el rojo en todos mis bocetos. La modista me dejó guardar un pedacito de tela en el bolsillo y quiero llevarlo conmigo al vals.",
  },
  {
    suffix: "-detail",
    alt: "Pasarela de la fiesta entre cortinas de terciopelo rojo",
    title: "La última página",
    note: "El cierre de la revista es para ustedes. Antes de irte, vuelve al telón: haremos una última foto cuando ya nadie esté posando.",
  },
] as const;

function RunwayPhoto({ demo, index }: DemoProps & { index: number }) {
  const page = runwayLooks[index];
  return (
    <Scene
      demo={demo}
      suffix={page.suffix}
      alt={page.alt}
      caption={demo.schedule[index]}
    />
  );
}

function RunwayCopy({ index }: { index: number }) {
  const page = runwayLooks[index];
  return (
    <>
      <span>Editorial · 0{index + 1}</span>
      <h3>{page.title}</h3>
      <p>{page.note}</p>
    </>
  );
}

export function Runway({ demo }: DemoProps) {
  const [look, setLook] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [flash, setFlash] = useState(0);
  function turn(next: number) {
    if (look === next) return;
    setPrevious(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? null
        : look,
    );
    setLook(next);
  }
  const forward = previous === null || previous < look;
  return (
    <div className="xv-route vogue-issue">
      <header className="runway-issue-cover">
        <div className="runway-masthead">
          <span>RENATA</span>
          <p>
            Edición de colección
            <br />
            Mis quince años
          </p>
        </div>
        <figure className="runway-cover-shot">
          <Portrait demo={demo} />
          <span key={flash} aria-hidden="true" />
        </figure>
        <h2>{demo.title}</h2>
        <div className="runway-teaser">
          <Arrival demo={demo} />
          <p>{demo.invitation}</p>
          <button type="button" onClick={() => setFlash((value) => value + 1)}>
            Disparar el flash <span aria-hidden="true">✷</span>
          </button>
        </div>
        <nav aria-label="Índice de la revista">
          <Jump to="looks">
            01 <em>Colección</em>
          </Jump>
          <Jump to="datos-runway">
            02 <em>Agenda</em>
          </Jump>
          <Jump to="album-runway">
            03 <em>Fotografías</em>
          </Jump>
        </nav>
      </header>
      <section className="runway-book" id="looks" tabIndex={-1}>
        <div
          className="runway-swatches"
          role="group"
          aria-label="Estilismos de Renata"
        >
          {demo.moments.map(([label], index) => (
            <button
              key={label}
              type="button"
              aria-pressed={look === index}
              onClick={() => turn(index)}
            >
              <i aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
        <div className="runway-binding">
          <div className="runway-page">
            <div className="runway-print">
              <RunwayPhoto demo={demo} index={look} />
            </div>
            <div className="runway-copy" aria-live="polite" aria-atomic="true">
              <RunwayCopy index={look} />
            </div>
            {previous !== null && (
              <div
                key={look}
                className="runway-turn"
                data-back={!forward}
                aria-hidden="true"
              >
                <div className={forward ? "runway-print" : "runway-copy"}>
                  {forward ? (
                    <RunwayPhoto demo={demo} index={previous} />
                  ) : (
                    <RunwayCopy index={previous} />
                  )}
                </div>
                <div
                  className="runway-leaf"
                  onAnimationEnd={(event) => {
                    if (event.target === event.currentTarget) setPrevious(null);
                  }}
                >
                  <div className="runway-front">
                    <div className="runway-print">
                      <RunwayPhoto demo={demo} index={previous} />
                    </div>
                    <div className="runway-copy">
                      <RunwayCopy index={previous} />
                    </div>
                  </div>
                  <div
                    className={`runway-reverse ${forward ? "runway-print" : "runway-copy"}`}
                  >
                    {forward ? (
                      <RunwayPhoto demo={demo} index={look} />
                    ) : (
                      <RunwayCopy index={look} />
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="runway-turn-controls">
          <span>RENATA · {look + 1} / 3</span>
          <button type="button" onClick={() => turn((look + 1) % 3)}>
            {look === 2 ? "Volver al primer look" : "Pasar la página"}{" "}
            {look === 2 ? "↶" : "→"}
          </button>
        </div>
      </section>
      <section
        id="datos-runway"
        aria-label="Datos del evento"
        className="runway-list"
        tabIndex={-1}
      >
        <header>
          <h3>Orden de salida</h3>
          <div className="guest-datetime">
            <Arrival demo={demo} />
            <Calendar label="Añadir al calendario" demo={demo} />
          </div>
        </header>
        <Sequence demo={demo} />
        <div className="runway-addresses">
          <Doors demo={demo} />
          <div>
            <Notes demo={demo} />
            <Countdown demo={demo} />
          </div>
        </div>
        <div className="runway-colophon">
          <blockquote>
            Mi foto favorita siempre es la última, cuando ya nadie está posando.
            ¿Me guardas ese momento? <em>Renata</em>
          </blockquote>
          <DemoConfirmation demo={demo} />
        </div>
      </section>
      <DemoGallery demo={demo} />
    </div>
  );
}

const wingMoments = [
  {
    suffix: "-story-1",
    alt: "Emilia dobla una mariposa de papel en el jardín",
    caption: "Un jardín para abrir los ojos despacio.",
    text: "Mi abuela cuidaba sus flores al atardecer y me enseñó a doblar mariposas. Cuando empiece la fiesta, te espera una de papel para anotarme un deseo, como los mensajes que ella dejaba en mis cuadernos.",
  },
  {
    suffix: "-story-2",
    alt: "Emilia ríe mientras caen pétalos en el jardín",
    caption: "El jardín se ilumina para el vals.",
    text: "El vals es para quienes me vieron cambiar de alas. Ya practicamos los pasos; lo difícil va a ser que mi familia no se ponga a llorar en el primero.",
  },
  {
    suffix: "-detail",
    alt: "Mesa de jardín rosa con flores y mariposas",
    caption: "La mesa de Emilia al caer la noche.",
    text: "Cuando enciendan las luces del jardín, busca a alguien con quien no hayas bailado. Si nos cruzamos, te guardo el siguiente baile.",
  },
] as const;

export function Wings({ demo }: DemoProps) {
  const [amount, setAmount] = useState(0);
  const stage = amount < 34 ? 0 : amount < 67 ? 1 : 2;
  const chapter = wingMoments[stage];
  const [wish, setWish] = useState(false);
  return (
    <div
      className="xv-route petal-garden"
      style={{ "--unfold": `${69 - amount * 0.69}deg` } as CSSProperties}
    >
      <header className="garden-rise">
        <span>Mis quince • Emilia</span>
        <h2>{demo.title}</h2>
        <div className="petal-flight">
          <i className="petal-left" aria-hidden="true" />
          <Portrait demo={demo} />
          <i className="petal-right" aria-hidden="true" />
        </div>
        <p>{demo.invitation}</p>
        <Arrival demo={demo} />
        <label className="petal-slide">
          Apertura de las alas
          <input
            type="range"
            value={amount}
            min={0}
            max={100}
            onChange={(event) => setAmount(event.currentTarget.valueAsNumber)}
            aria-valuetext={`${amount}%, ${demo.moments[stage][0]}`}
          />
        </label>
        <div
          role="group"
          className="petal-bloom"
          aria-label="Momentos del vuelo"
        >
          {demo.moments.map(([label], index) => (
            <button
              type="button"
              key={label}
              aria-pressed={stage === index}
              onClick={() => setAmount(index * 50)}
            >
              {label}
            </button>
          ))}
        </div>
      </header>
      <div key={chapter.suffix} className="petal-chapter">
        <div aria-live="polite">
          <h3>{demo.schedule[stage]}</h3>
          <p>{chapter.text}</p>
        </div>
        <Scene
          demo={demo}
          suffix={chapter.suffix}
          alt={chapter.alt}
          caption={chapter.caption}
        />
      </div>
      <section
        id="datos-mariposa"
        aria-label="Datos del evento"
        tabIndex={-1}
        className="petal-route"
      >
        <h3>Dos paradas para encontrarnos</h3>
        <Arrival demo={demo} />
        <Countdown demo={demo} />
        <Doors demo={demo} />
        <div className="petal-schedule">
          <Sequence demo={demo} />
          <div>
            <Notes demo={demo} />
            <Calendar demo={demo} />
          </div>
        </div>
      </section>
      <DemoGallery demo={demo} />
      <section className="garden-wish">
        <div>
          <h3>Un deseo de papel</h3>
          <button
            type="button"
            aria-pressed={wish}
            onClick={() => setWish((open) => !open)}
          >
            <span aria-hidden="true">
              <i className="wing-paper-left">
                <i />
              </i>
              <i className="wing-paper-right">
                <i />
              </i>
              <b />
            </span>
            {wish ? "Plegar la mariposa" : "Desdoblar la mariposa"}
          </button>
          <div className="wing-note" aria-hidden={!wish}>
            <div>
              <p>
                En la salida habrá un ramo de flores de papel. Llévate una en
                recuerdo de mi primer vuelo. Con amor, Emilia.
              </p>
            </div>
          </div>
        </div>
        <DemoConfirmation demo={demo} />
      </section>
    </div>
  );
}

const tapeTracks = [
  {
    title: "Volver a grabar",
    name: "Cara A",
    suffix: "-story-1",
    alt: "Majo escribe a mano el título de su casete",
    caption: "La carátula va escrita a mano.",
    note: "Grababa canciones de la radio y siempre se colaba la voz del locutor. La cara A es para esos recuerdos imperfectos. Ven temprano para la foto del grupo.",
  },
  {
    title: "Cuando suba el volumen",
    name: "Cara B",
    suffix: "-story-2",
    alt: "Majo baila con audífonos junto a su equipo de música",
    caption: "La pista después del vals.",
    note: "Mi amiga Valen ya sabe cuál es la canción para estrenar la pista. Cuando termine el vals, le toca pulsar play y a nosotros nos toca salir a bailar.",
  },
  {
    title: "Todavía queda cinta",
    name: "Pista extra",
    suffix: "-detail",
    alt: "Casete retro entre luces de pista de baile",
    caption: "Un espacio para tu canción.",
    note: "Antes de irte, deja el nombre de una canción en el cuaderno de la pista. Quiero volver a escuchar esta noche cuando tenga dieciséis.",
  },
] as const;

function CassetteSide({ back, extra }: { back: boolean; extra: boolean }) {
  return (
    <div className={`majo-deck ${back ? "majo-back" : "majo-front"}`}>
      <div>
        <b>{back ? (extra ? "B · EXTRA" : "CARA B") : "CARA A"}</b>
        <span>MAJO · 15</span>
      </div>
      <div className="majo-window">
        <i />
        <span />
        <i />
      </div>
      <div className="majo-track">
        <b />
        <b />
        <b />
        <b />
      </div>
    </div>
  );
}

export function Tape({ demo }: DemoProps) {
  const [side, setSide] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const deck = useRef<HTMLElement>(null);
  const player = useRef<HTMLAudioElement | null>(null);
  const cue = useRef<number | null>(null);
  useEffect(() => {
    const audio = deck.current?.closest(".experience")?.querySelector("audio");
    if (!audio) return;
    player.current = audio;
    const reflect = () => {
      setPlaying(!audio.paused);
      if (!audio.paused) setFailed(false);
    };
    const seek = () => {
      if (cue.current !== null && Number.isFinite(audio.duration)) {
        audio.currentTime = audio.duration * cue.current;
        cue.current = null;
      }
    };
    audio.addEventListener("play", reflect);
    audio.addEventListener("pause", reflect);
    audio.addEventListener("loadedmetadata", seek);
    return () => {
      audio.removeEventListener("play", reflect);
      audio.removeEventListener("pause", reflect);
      audio.removeEventListener("loadedmetadata", seek);
      player.current = null;
    };
  }, []);
  function selectTrack(index: number) {
    setSide(index);
    const audio = player.current;
    if (audio && Number.isFinite(audio.duration)) {
      audio.currentTime = (audio.duration * index) / tapeTracks.length;
      cue.current = null;
    } else cue.current = index / tapeTracks.length;
  }
  async function listen() {
    const audio = player.current;
    if (!audio) return;
    if (!audio.paused) return audio.pause();
    setFailed(false);
    try {
      await audio.play();
    } catch (error) {
      // Pausar antes de que termine la carga interrumpe play() sin ser un fallo.
      if (error instanceof DOMException && error.name === "AbortError") return;
      if (audio.paused) setFailed(true);
    }
  }
  function rewind() {
    selectTrack(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    deck.current?.querySelectorAll(".majo-window i").forEach((reel) =>
      reel.animate([{ rotate: "0deg" }, { rotate: "-4turn" }], {
        duration: 1100,
        easing: "ease-out",
      }),
    );
  }
  const track = tapeTracks[side];
  return (
    <div className="xv-route majo-studio">
      <div className="majo-rack">
        <header className="majo-sleeve">
          <figure>
            <Portrait demo={demo} />
            <figcaption>{demo.names} / XV</figcaption>
          </figure>
          <h2>{demo.title}</h2>
          <p>{demo.invitation}</p>
          <Arrival demo={demo} />
        </header>
        <section
          ref={deck}
          className="majo-system"
          aria-label="Reproductor de casete"
          data-playing={playing}
        >
          <div
            className="majo-shell"
            data-back={side > 0}
            data-track={side}
            aria-hidden="true"
          >
            <CassetteSide back={false} extra={false} />
            <CassetteSide back extra={side === 2} />
            <i className="majo-edge" />
            <i className="majo-edge" />
          </div>
          <div
            className="majo-controls"
            role="group"
            aria-label="Lados de la cinta"
          >
            {tapeTracks.map(({ name }, index) => (
              <button
                type="button"
                key={name}
                aria-pressed={side === index}
                onClick={() => selectTrack(index)}
              >
                <span aria-hidden="true">{["A", "B", "✶"][index]}</span>
                {name}
              </button>
            ))}
            <button
              type="button"
              onClick={() => selectTrack(side === 0 ? 1 : 0)}
            >
              <span aria-hidden="true">↻</span>Girar casete
            </button>
            <button type="button" onClick={rewind}>
              <span aria-hidden="true">◀◀</span>Rebobinar
            </button>
            <button type="button" onClick={() => void listen()}>
              <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
              {playing ? "Pausar" : "Escuchar"}
            </button>
          </div>
          {failed && (
            <p role="status">
              No se pudo escuchar el casete. Intenta de nuevo con el sonido
              activo.
            </p>
          )}
          <article className="majo-liner" key={track.name}>
            <div aria-live="polite">
              <h3>{track.title}</h3>
              <p>{track.note}</p>
            </div>
            <Scene
              demo={demo}
              suffix={track.suffix}
              alt={track.alt}
              caption={track.caption}
            />
          </article>
        </section>
      </div>
      <section
        id="datos-mixtape"
        aria-label="Datos del evento"
        tabIndex={-1}
        className="majo-set"
      >
        <div className="majo-tracklist">
          <h3>Orden de reproducción</h3>
          <Arrival demo={demo} />
          <Sequence demo={demo} />
          <Countdown demo={demo} />
        </div>
        <div className="majo-venue">
          <Doors demo={demo} />
          <Calendar demo={demo} />
          <Notes demo={demo} />
        </div>
      </section>
      <section className="majo-bonus">
        <h3>Pista extra para ti</h3>
        <p>
          Quiero grabar en la memoria esa canción que nos hace dejar todo en la
          mesa y salir corriendo a bailar.
        </p>
        <DemoConfirmation demo={demo} />
      </section>
      <DemoGallery demo={demo} />
    </div>
  );
}

const comicFrames = [
  {
    suffix: "-story-1",
    alt: "Hana dibuja a su protagonista en un cuaderno",
    caption: "Escena 1. El primer boceto.",
    dialogue: "— Mejor los dibujo antes de que empiece la fiesta.",
  },
  {
    suffix: "-story-2",
    alt: "Hana sonríe y hace el signo de la victoria frente al mural",
    caption: "Escena 2. La pista es nuestra.",
    dialogue: "— Si me da pena, ¿sales conmigo primero?",
  },
  {
    suffix: "-detail",
    alt: "Escenografía de fiesta con temática de historieta en tonos ocre",
    caption: "Escena 3. La próxima página es colectiva.",
    dialogue: "— Nos falta alguien en esa foto. Ah, sí: ¡tú!",
  },
] as const;

export function Comic({ demo }: DemoProps) {
  const [revealed, setRevealed] = useState<number[]>([]);
  return (
    <div className="xv-route hana-book">
      <div className="hana-panels">
        <div className="hana-mast">
          <h2>{demo.title}</h2>
          <p>Una historieta de Hana · Mis quince</p>
        </div>
        <figure className="hana-front">
          <Portrait demo={demo} />
          <figcaption>{demo.invitation}</figcaption>
        </figure>
        <aside className="hana-prologue">
          <Arrival demo={demo} />
          <p>Abre las viñetas para descubrir quién llega a la fiesta.</p>
          <button
            type="button"
            aria-expanded={revealed.length === 3}
            aria-controls="hana-0 hana-1 hana-2"
            onClick={() => setRevealed(revealed.length === 3 ? [] : [0, 1, 2])}
          >
            {revealed.length === 3
              ? "Cerrar viñetas"
              : "Leer el capítulo completo"}{" "}
            <span aria-hidden="true">→</span>
          </button>
        </aside>
        {demo.moments.map(([label, text], index) => {
          const open = revealed.includes(index);
          const scene = comicFrames[index];
          return (
            <article key={label} className={`hana-panel hana-panel-${index}`}>
              <button
                type="button"
                aria-controls={`hana-${index}`}
                aria-expanded={open}
                onClick={() =>
                  setRevealed((items) =>
                    open ? items.filter((i) => i !== index) : [...items, index],
                  )
                }
              >
                {label} <span aria-hidden="true">{["✦", "!", "♥"][index]}</span>
              </button>
              <div
                aria-hidden={!open}
                className="hana-frame"
                id={`hana-${index}`}
              >
                <div>
                  <div className="hana-reveal">
                    <Scene
                      demo={demo}
                      suffix={scene.suffix}
                      alt={scene.alt}
                      caption={scene.caption}
                    />
                    <blockquote>{scene.dialogue}</blockquote>
                    <p>{text}</p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <DemoGallery demo={demo} />
      <section
        className="hana-finale"
        id="datos-manga"
        aria-label="Datos del evento"
        tabIndex={-1}
      >
        <div className="hana-loc">
          <h3>Viñeta final</h3>
          <Arrival demo={demo} />
          <Doors demo={demo} />
        </div>
        <div className="hana-clock">
          <Countdown demo={demo} />
          <Sequence demo={demo} />
          <Notes demo={demo} />
          <Calendar demo={demo} />
        </div>
        <div className="hana-dialogue">
          <h3>¡Faltas tú!</h3>
          <p>Trae la pose de tu personaje favorito para la foto de grupo.</p>
        </div>
        <DemoConfirmation demo={demo} />
      </section>
    </div>
  );
}

const auroraCues = [
  {
    suffix: "-detail",
    alt: "Salón iluminado por una aurora menta antes de la fiesta",
    caption: "Primera luz · Entrada",
    text: "Cuando llegues, deja que tus ojos se acostumbren. Empezamos con la luz más suave, como en las caminatas de noche que hacía con mi familia.",
  },
  {
    suffix: "-story-1",
    alt: "Luna en una escena de sus quince bajo luces violetas",
    caption: "Segunda luz · Vals",
    text: "La luz violeta entra mientras bailamos. Es el color que elegí con mi mamá en el primer boceto que hicimos para esta noche.",
  },
  {
    suffix: "-story-2",
    alt: "Luna junto a las luces de la fiesta en la escena final",
    caption: "Última luz · Pista",
    text: "Cuando el salón se vuelva rosa, levanta tu pulsera o lo que más brille. Quiero una primera foto de la pista llena de luces.",
  },
] as const;

export function Aurora({ demo }: DemoProps) {
  const [color, setColor] = useState(0);
  const [intensity, setIntensity] = useState(72);
  const cue = auroraCues[color];
  return (
    <div
      className={`xv-route luna-stage luna-tone-${color}`}
      style={{ "--intensity": intensity / 100 } as CSSProperties}
    >
      <header className="luna-horizon">
        <div className="luna-lights" key={color} aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="luna-mixer">
          <span>Luna · Quince años</span>
          <h2>{demo.title}</h2>
          <p>{demo.invitation}</p>
          <Arrival demo={demo} />
          <div
            className="luna-switches"
            role="group"
            aria-label="Luces de la pista de Luna"
          >
            {demo.moments.map(([label], index) => (
              <button
                type="button"
                key={label}
                onClick={() => setColor(index)}
                aria-pressed={color === index}
              >
                <i aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
          <label>
            <span>
              Intensidad de la aurora <b aria-hidden="true">{intensity}%</b>
            </span>
            <input
              type="range"
              min={20}
              max={100}
              value={intensity}
              aria-valuetext={`${intensity}%`}
              onChange={(event) =>
                setIntensity(event.currentTarget.valueAsNumber)
              }
            />
          </label>
          <div className="luna-meter" aria-hidden="true">
            {Array.from({ length: 20 }, (_, i) => (
              <i
                key={i}
                data-on={intensity >= 5 * (i + 1)}
                style={{ height: `${30 + Math.sin((i / 19) * Math.PI) * 70}%` }}
              />
            ))}
          </div>
        </div>
        <figure className="luna-stage-photo">
          <Portrait demo={demo} />
        </figure>
        <div key={cue.caption} className="luna-act">
          <Scene
            demo={demo}
            suffix={cue.suffix}
            alt={cue.alt}
            caption={cue.caption}
          />
          <div aria-live="polite">
            <h3>{demo.schedule[color]}</h3>
            <p>{cue.text}</p>
          </div>
        </div>
      </header>
      <section
        className="luna-show"
        id="datos-aurora"
        aria-label="Datos del evento"
        tabIndex={-1}
      >
        <div>
          <h3>La primera luz</h3>
          <Arrival demo={demo} />
          <Countdown demo={demo} />
          <Calendar demo={demo} />
        </div>
        <Doors demo={demo} />
        <div>
          <Sequence demo={demo} />
          <Notes demo={demo} />
        </div>
      </section>
      <DemoGallery demo={demo} />
      <div className="luna-curtain">
        <p>
          Cuando se vuelva rosa el salón, busca mi mano. Quiero una foto contigo
          en medio de la pista. <i>— Luna</i>
        </p>
        <DemoConfirmation demo={demo} />
      </div>
    </div>
  );
}

const clubStations = [
  {
    suffix: "-story-1",
    alt: "Antonia toma una malteada en el mostrador retro",
    caption: "El mostrador de la casa.",
    text: "Mi malteada favorita es la de cereza. Pide la tuya cuando llegues y levántala conmigo para el primer brindis.",
  },
  {
    suffix: "-detail",
    alt: "El salón retro del Club de la Cereza preparado para la fiesta",
    caption: "La cabina para las fotos de colección.",
    text: "Guardé las fotos viejas del colegio para armar la pared de la cabina. Busca una cara conocida y sácate otra foto con ella.",
  },
  {
    suffix: "-story-2",
    alt: "Antonia se apoya en la rockola del Club de la Cereza",
    caption: "La rockola que abre la pista.",
    text: "Cuando cambien las luces del mostrador, suena la primera canción. Trae tu paso de siempre y luego te enseño el mío.",
  },
] as const;

export function Club({ demo }: DemoProps) {
  const [stamps, setStamps] = useState<number[]>([]);
  const [station, setStation] = useState(0);
  const [flavour, setFlavour] = useState("cereza");
  const stop = clubStations[station];
  const icons = ["♥", "✷", "♫"];
  function stamp(index: number) {
    setStamps((items) => (items.includes(index) ? items : [...items, index]));
  }
  return (
    <div className="xv-route diner">
      <header className="diner-sign">
        <p>Antonia invita · Mis quince años</p>
        <h2>{demo.title}</h2>
        <Arrival demo={demo} />
      </header>
      <div className="diner-counter">
        <aside className="diner-member">
          <Portrait demo={demo} />
          <h3>Credencial de Antonia</h3>
          <p>
            Bienvenida a mi club de los quince. ¿Me ayudas a llenar tu tarjeta
            con los sellos de la fiesta?
          </p>
          <div className="diner-chits" aria-hidden="true">
            {demo.moments.map(([label], index) => (
              <b key={label}>
                {stamps.includes(index) && <i>{icons[index]}</i>}
              </b>
            ))}
          </div>
          <p role="status">
            {stamps.length === 3
              ? "Credencial completa. ¡Nos vemos en la pista!"
              : `${stamps.length} de 3 sellos`}
          </p>
        </aside>
        <section className="diner-orders">
          <div
            className="diner-picks"
            role="group"
            aria-label="Estaciones para sellar"
          >
            {demo.moments.map(([label], index) => (
              <button
                type="button"
                key={label}
                aria-pressed={station === index}
                onClick={() => {
                  setStation(index);
                  stamp(index);
                }}
              >
                <span aria-hidden="true">
                  {stamps.includes(index) ? icons[index] : "○"}
                </span>{" "}
                {label}
              </button>
            ))}
          </div>
          <article key={stop.suffix}>
            <Scene
              demo={demo}
              suffix={stop.suffix}
              alt={stop.alt}
              caption={stop.caption}
            />
            <div aria-live="polite">
              <p>{stop.text}</p>
            </div>
            {station === 0 && (
              <div className="diner-flavour" data-flavour={flavour}>
                <span className="diner-glass" aria-hidden="true">
                  <i key={flavour} />
                </span>
                <label>
                  ¿De qué sabor será tu brindis?
                  <select
                    value={flavour}
                    onChange={(event) => {
                      setFlavour(event.target.value);
                      stamp(0);
                    }}
                  >
                    <option value="cereza">Cereza</option>
                    <option value="vainilla">Vainilla</option>
                    <option value="fresa">Fresa</option>
                  </select>
                </label>
                <output>Malteada de {flavour} · ¡Salud!</output>
              </div>
            )}
          </article>
        </section>
      </div>
      <div className="diner-booth">
        <section
          className="diner-receipt"
          tabIndex={-1}
          id="datos-cereza"
          aria-label="Datos del evento"
        >
          <h3>La cuenta del club</h3>
          <Arrival demo={demo} />
          <Countdown demo={demo} />
          <Sequence demo={demo} />
          <Doors demo={demo} />
          <Notes demo={demo} />
          <Calendar demo={demo} />
        </section>
        <DemoConfirmation demo={demo} />
      </div>
      <DemoGallery demo={demo} />
    </div>
  );
}

const forestStops = [
  {
    suffix: "-story-1",
    alt: "Jade sostiene un farol entre las hojas del sendero",
    caption: "Parada 1 · Cerca de la entrada",
    text: "Mi lugar favorito del jardín siempre ha sido donde dejan que las hojas crezcan sobre el camino. Allí empieza nuestra expedición.",
  },
  {
    suffix: "-story-2",
    alt: "Jade junto a hojas y flores tropicales bajo una luz cálida",
    caption: "Parada 2 · Donde empiezan los faroles",
    text: "Mi familia escogió dos faroles para señalar el lugar del vals. Cuando los veas juntos, habrás llegado al claro.",
  },
  {
    suffix: "-detail",
    alt: "Pista de baile rodeada de hojas verdes y faroles dorados",
    caption: "Parada 3 · El claro",
    text: "En el claro ya no se necesita linterna. Nos vamos a reconocer por las pulseras y por las ganas de bailar.",
  },
] as const;

export function Forest({ demo }: DemoProps) {
  const [spot, setSpot] = useState(0);
  const stop = forestStops[spot];
  const [light, setLight] = useState({ x: 50, y: 55 });
  const [lit, setLit] = useState(false);
  const trail = useRef<HTMLElement>(null);
  function illuminate(element: HTMLElement, x: number, y: number) {
    const image = element.querySelector("img");
    if (!image) return;
    const b = image.getBoundingClientRect();
    if (x < b.left || x > b.right || y < b.top || y > b.bottom) return;
    setLit(true);
    setLight({
      x: ((x - b.left) * 100) / b.width,
      y: ((y - b.top) * 100) / b.height,
    });
  }
  return (
    <div className="xv-route jade-journal">
      <header className="jade-entrance">
        <h2>{demo.title}</h2>
        <div className="jade-glow" aria-hidden="true">
          {Array.from({ length: 12 }, (_, index) => (
            <i
              key={index}
              style={{
                left: `${(index * 37) % 97}%`,
                top: `${(index * 19) % 90}%`,
                animationDelay: `${index * -0.4}s`,
              }}
            />
          ))}
        </div>
        <figure>
          <Portrait demo={demo} />
          <figcaption>Jade · Expedición de quince años</figcaption>
        </figure>
        <div>
          <p>{demo.invitation}</p>
          <Arrival demo={demo} />
          <button
            type="button"
            onClick={() => {
              setLit(true);
              trail.current?.focus({ preventScroll: true });
              trail.current?.scrollIntoView({ block: "start" });
            }}
          >
            {lit ? "Volver al sendero" : "Encender mi linterna"}{" "}
            <span aria-hidden="true">✧</span>
          </button>
        </div>
      </header>
      <section
        ref={trail}
        id="sendero"
        className="jade-map"
        tabIndex={-1}
        data-lit={lit}
      >
        <nav aria-label="Paradas del sendero">
          {demo.moments.map(([label], index) => (
            <button
              key={label}
              type="button"
              aria-pressed={spot === index}
              onClick={() => {
                setSpot(index);
                setLit(true);
                setLight({ x: 22 + index * 28, y: 50 });
              }}
            >
              <i aria-hidden="true">{index + 1}</i>
              {label}
            </button>
          ))}
        </nav>
        <div
          className="jade-lightbox"
          style={
            { "--x": `${light.x}%`, "--y": `${light.y}%` } as CSSProperties
          }
          onPointerDown={(event) =>
            illuminate(event.currentTarget, event.clientX, event.clientY)
          }
          onPointerMove={(event) => {
            if (lit || event.buttons)
              illuminate(event.currentTarget, event.clientX, event.clientY);
          }}
        >
          <Scene
            key={spot}
            demo={demo}
            suffix={stop.suffix}
            alt={stop.alt}
            caption={stop.caption}
          />
        </div>
        <div className="jade-entry">
          <button
            className="jade-switch"
            type="button"
            aria-pressed={lit}
            onClick={() => setLit((value) => !value)}
          >
            <span aria-hidden="true" />
            {lit ? "Apagar la linterna" : "Encender la linterna"}
          </button>
          <label>
            Mover la linterna
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(light.x)}
              onChange={(event) => {
                setLit(true);
                setLight({ x: event.currentTarget.valueAsNumber, y: 50 });
              }}
            />
          </label>
          <div aria-live="polite">
            <h3>{demo.schedule[spot]}</h3>
            <p>{stop.text}</p>
          </div>
        </div>
      </section>
      <section
        className="jade-field"
        id="datos-selva"
        tabIndex={-1}
        aria-label="Datos del evento"
      >
        <div>
          <h3>Mapa de bolsillo</h3>
          <Arrival demo={demo} />
          <Doors demo={demo} />
          <Calendar demo={demo} />
        </div>
        <div>
          <Sequence demo={demo} />
          <Notes demo={demo} />
          <Countdown demo={demo} />
        </div>
      </section>
      <DemoGallery demo={demo} />
      <section className="jade-camp">
        <h3>¿Vienes a caminar conmigo?</h3>
        <DemoConfirmation demo={demo} />
      </section>
    </div>
  );
}

const cakeScenes = [
  {
    suffix: "-story-1",
    alt: "Lola decora su torta de fresas con una manga pastelera",
    caption: "Del cuaderno de la abuela.",
    note: "Todavía tengo la hoja con las cantidades mal apuntadas. La guardé porque al lado mi abuela escribió «hazla otra vez, veremos qué sale».",
  },
  {
    suffix: "-story-2",
    alt: "Lola sonríe entre velas y fresas en la mesa de la merienda",
    caption: "La mesa que preparamos juntas.",
    note: "Probamos tres rellenos y todas volvimos a la fresa. Si tienes una receta de familia, tráela escrita para guardarla con la de mi abuela.",
  },
] as const;

export function Cake({ demo }: DemoProps) {
  const [answer, setAnswer] = useState<boolean | null>(null);
  const [layers, setLayers] = useState(0);
  const [wish, setWish] = useState(false);
  const done = layers === 3;
  const memory = cakeScenes[Math.max(0, layers - 1) % 2];
  return (
    <div className="xv-route lola-recipe">
      <header className="lola-header">
        <span>De la cocina de {demo.names}</span>
        <Arrival demo={demo} />
      </header>
      <div className="lola-counter">
        <article className="lola-notebook">
          <h2>{demo.title}</h2>
          <Portrait demo={demo} />
          <blockquote>{demo.invitation}</blockquote>
          <p>
            Quince velas y una receta que heredé de mi abuela. ¿Me ayudas a
            prepararla?
          </p>
        </article>
        <section className="lola-workbench">
          <h3>Mi primera torta de quince</h3>
          <div className="lola-dessert" data-wish={wish} aria-hidden="true">
            <div className="lola-platter" />
            {demo.moments.map(
              ([label], index) =>
                layers > index && (
                  <i className={`lola-layer lola-layer-${index}`} key={label} />
                ),
            )}
            {done && (
              <div className="lola-candles">
                {Array.from({ length: 15 }, (_, index) => {
                  // Alternar frente y fondo para que se distingan las quince llamas.
                  const position = (index - 7) / 7;
                  const back = index % 2 === 1;
                  return (
                    <i
                      key={index}
                      style={
                        {
                          left: `${48 + 46 * position}%`,
                          bottom: `${16 + (back ? 16 : -16) * Math.sqrt(1 - position ** 2)}%`,
                          "--wait": `${index * 26}ms`,
                        } as CSSProperties
                      }
                    />
                  );
                })}
              </div>
            )}
          </div>
          <div className="lola-tools">
            {done ? (
              <button type="button" onClick={() => setWish((value) => !value)}>
                {wish ? "Encender las velas" : "Soplar las velas"}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setLayers((value) => Math.min(3, value + 1))}
              >
                Añadir {demo.moments[layers][0].toLowerCase()}
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setLayers(0);
                setWish(false);
              }}
            >
              Volver a empezar
            </button>
          </div>
          <p role="status">
            {done ? "¡La torta está lista!" : `${layers} de 3 capas`}
          </p>
          {layers > 0 && <p key={layers}>{demo.moments[layers - 1][1]}</p>}
          {done ? (
            <div className="lola-wishes">
              {wish && (
                <p>
                  Ya pedí el mío. ¿Me escribes el tuyo en una tarjeta el día de
                  la fiesta?
                </p>
              )}
              <QuickReply
                answer={answer}
                onChange={setAnswer}
                title="¿Soplas las velas con Lola?"
                yes="Sí, quiero una porción"
                no="No iré, mando un deseo"
              />
              <Jump to="rsvp-glaseado">Revisar mi respuesta ↘</Jump>
            </div>
          ) : (
            <div key={memory.suffix} className="lola-note">
              <Scene
                demo={demo}
                suffix={memory.suffix}
                alt={memory.alt}
                caption={memory.caption}
              />
              <p>{memory.note}</p>
            </div>
          )}
        </section>
      </div>
      <section
        tabIndex={-1}
        className="lola-card"
        id="datos-glaseado"
        aria-label="Datos del evento"
      >
        <div>
          <h3>La merienda</h3>
          <Arrival demo={demo} />
          <Doors demo={demo} />
          <Calendar demo={demo} />
        </div>
        <div>
          <Sequence demo={demo} />
          <Notes demo={demo} />
          <Countdown demo={demo} />
        </div>
      </section>
      <div className="lola-souvenir">
        <DemoConfirmation
          demo={demo}
          attending={answer ?? true}
          onAttendanceChange={setAnswer}
        />
        <Scene
          demo={demo}
          suffix="-story-2"
          alt={cakeScenes[1].alt}
          caption="Mi ingrediente favorito siempre es la compañía."
        />
      </div>
      <DemoGallery demo={demo} />
    </div>
  );
}
