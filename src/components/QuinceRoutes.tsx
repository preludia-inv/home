import { useState } from "react";
import { asset } from "../config";
import { demoLogistics, formatDemoTime } from "../lib/demo-logistics";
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
import "../quince-editorial.css";

export { Orbit } from "./OrbitInvitation";

function Portrait({ demo }: DemoProps) {
  return (
    <img
      className="quince-portrait"
      src={asset(`images/portraits/${demo.id}.webp`)}
      width="768"
      height="1024"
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
  className = "",
  suffix = "-detail",
}: DemoProps & {
  alt: string;
  caption: string;
  className?: string;
  suffix?: string;
}) {
  return (
    <figure className={`quince-scene ${className}`}>
      <img
        src={asset(`images/portraits/${demo.id}${suffix}.webp`)}
        alt={alt}
        width="768"
        height="768"
        loading="lazy"
        decoding="async"
      />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function Arcade({ demo }: DemoProps) {
  const [unlocked, setUnlocked] = useState<number[]>([]);
  const [screen, setScreen] = useState<"play" | "lobby" | "score">("play");
  return (
    <div className="arcade-machine">
      <header className="arcade-select">
        <div className="arcade-player">
          <Portrait demo={demo} />
        </div>
        <div className="quince-hero-copy">
          <p>Personaje principal · {demo.names}</p>
          <h2>{demo.title}</h2>
          <DateText demo={demo} />
          <span>Nivel {unlocked.length} / 3</span>
          <Jump to="consola">
            Jugar <span aria-hidden="true">↓</span>
          </Jump>
          <Jump to={`datos-${demo.id}`}>Ver fecha y lugar</Jump>
        </div>
      </header>
      <div id="consola" tabIndex={-1} className="arcade-window">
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
        <div hidden={screen !== "play"}>
          <p>{demo.invitation}</p>
          <Feature
            demo={demo}
            onProgress={(index) =>
              setUnlocked((current) =>
                current.includes(index) ? current : [...current, index],
              )
            }
          />
          {unlocked.length === 3 && (
            <div className="arcade-unlock">
              <Scene
                demo={demo}
                suffix="-story-1"
                alt="Isabela juega en una máquina arcade"
                caption="Primera partida completada."
              />
              <div>
                <h3>La última ficha es tuya</h3>
                <p>
                  En mi primera partida siempre perdía en el mismo nivel. Mi
                  hermano guardaba una ficha para que pudiera intentarlo otra
                  vez. Esa noche quiero guardar la última para ti.
                </p>
                <button type="button" onClick={() => setScreen("score")}>
                  Abrir pase desbloqueado →
                </button>
              </div>
            </div>
          )}
        </div>
        {screen === "lobby" && (
          <div className="arcade-lobby">
            <Scene
              demo={demo}
              alt="Sala de juegos con máquinas arcade y luces de neón"
              caption="El salón antes de que lleguen los jugadores."
            />
            <div>
              <Ticket demo={demo} />
              <Agenda demo={demo} variant="expandable" />
              <Attire demo={demo} />
            </div>
          </div>
        )}
        {screen === "score" && (
          <div className="arcade-scorecard">
            <Scene
              demo={demo}
              suffix="-story-2"
              alt="Isabela bajo las luces de la pista de baile"
              caption="Nos vemos en la pista."
            />
            <div>
              <p>Progreso de esta partida: {unlocked.length}/3.</p>
              <Reply
                title="Registra tu pase de jugador"
                yes="Me uno a la partida"
                no="No podré jugar"
              />
              <Jump to={`rsvp-${demo.id}`}>Confirmar con acompañantes ↘</Jump>
            </div>
          </div>
        )}
      </div>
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

export function Runway({ demo }: DemoProps) {
  const [look, setLook] = useState(0);
  const page = runwayLooks[look];
  const { sites } = demoLogistics(demo);
  return (
    <div className="runway-editorial">
      <div className="runway-spread runway-issue-cover">
        <figure className="runway-model">
          <Portrait demo={demo} />
          <figcaption>{demo.names} / Edición 15</figcaption>
        </figure>
        <div className="runway-index">
          <p>Invitación de quince años</p>
          <h2>{demo.title}</h2>
          <DateText demo={{ ...demo, date: sites[0].arrival.toISOString() }} />
          <nav aria-label="Índice de la revista">
            <Jump to="looks">Pasarela ↘</Jump>
            <Jump to="backstage">Backstage ↘</Jump>
            <Jump to="lista">Lista de entrada ↘</Jump>
          </nav>
        </div>
      </div>
      <section id="looks" tabIndex={-1} className="runway-looks">
        <div className="runway-introduction">
          <h3>La colección en tres actos</h3>
          <p>
            Desde niña guardo las portadas de mis revistas favoritas dentro de
            un cuaderno. Esta edición se imprime una sola vez y ustedes salen en
            ella.
          </p>
        </div>
        <div className={`runway-story runway-story-${look}`}>
          <Scene
            key={page.suffix}
            demo={demo}
            suffix={page.suffix}
            alt={page.alt}
            caption={demo.schedule[look]}
          />
          <div className="runway-story-copy">
            <div aria-live="polite">
              <p className="runway-folio">
                {String(look + 1).padStart(2, "0")} / 03
              </p>
              <h4>{page.title}</h4>
              <p>{page.note}</p>
            </div>
            <div
              className="runway-story-index"
              role="group"
              aria-label="Estilismos de Renata"
            >
              {demo.moments.map(([label], index) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={look === index}
                  onClick={() => setLook(index)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
      <div className="runway-backstage">
        <section id="backstage" tabIndex={-1}>
          <h3>Antes de salir al telón</h3>
          <p>
            Encontrarás una cámara en la entrada. Pasa primero por el espejo,
            ajusta tu look y haz una foto con alguien querido antes de que
            comience la pasarela.
          </p>
          <Attire demo={demo} />
          <Jump to={`datos-${demo.id}`}>Ver cómo llegar a cada lugar ↘</Jump>
        </section>
        <aside id="lista" tabIndex={-1}>
          <ul className="runway-call-list">
            {sites.map((site) => (
              <li key={site.name}>
                <time dateTime={site.arrival.toISOString()}>
                  {formatDemoTime(site.arrival)}
                </time>
                <span>
                  {site.title} · {site.name}
                </span>
              </li>
            ))}
          </ul>
          <h3>Tu nombre en la última página</h3>
          <p>
            Apúntate y ven listo para la foto de cierre. El estilismo es tuyo.
          </p>
          <Jump to={`rsvp-${demo.id}`}>Confirmar mi entrada ↘</Jump>
        </aside>
      </div>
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
  const [stage, setStage] = useState(0);
  const chapter = wingMoments[stage];
  const { sites } = demoLogistics(demo);
  return (
    <div className="wing-garden">
      <header className="wing-photo-opening">
        <span className="wing-wing wing-left" aria-hidden="true" />
        <span className="wing-wing wing-right" aria-hidden="true" />
        <figure>
          <Portrait demo={demo} />
        </figure>
        <div className="quince-hero-copy">
          <p>Los quince años de {demo.names}</p>
          <h2>{demo.title}</h2>
          <p>{demo.invitation}</p>
          <Jump to="alas">
            Abre las alas <span aria-hidden="true">↓</span>
          </Jump>
          <Jump to={`datos-${demo.id}`}>Ver fecha y lugar</Jump>
        </div>
      </header>
      <div id="alas" tabIndex={-1} className="wing-layout">
        <Feature demo={demo} onProgress={setStage} />
        <div className={`wing-reveal wing-reveal-${stage}`}>
          <Scene
            key={chapter.suffix}
            demo={demo}
            suffix={chapter.suffix}
            alt={chapter.alt}
            caption={chapter.caption}
          />
          <div aria-live="polite">
            <h3>{demo.schedule[stage]}</h3>
            <p>{chapter.text}</p>
          </div>
          {stage === 0 && (
            <>
              <p className="wing-meeting">
                {sites.map((site) => (
                  <span key={site.name}>
                    <time dateTime={site.arrival.toISOString()}>
                      {formatDemoTime(site.arrival)}
                    </time>{" "}
                    · {site.name}
                  </span>
                ))}
              </p>
              <Jump to={`datos-${demo.id}`}>Ver direcciones y recorrido ↘</Jump>
              <Countdown demo={demo} />
            </>
          )}
          {stage === 1 && (
            <>
              <Attire demo={demo} />
              <Calendar demo={demo} />
            </>
          )}
          {stage === 2 && (
            <Jump to={`rsvp-${demo.id}`}>Confirmar mi visita al jardín ↘</Jump>
          )}
        </div>
      </div>
      <section className="wing-postcard">
        <span aria-hidden="true">✿</span>
        <h3>Para llevarte del jardín</h3>
        <p>
          En la salida habrá un ramo de flores de papel. Llévate una en recuerdo
          del primer vuelo.
        </p>
        <Jump to={`rsvp-${demo.id}`}>¿Vienes a volar conmigo? ↘</Jump>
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

export function Tape({ demo }: DemoProps) {
  const [side, setSide] = useState(0);
  const track = tapeTracks[side];
  return (
    <div className="tape-player">
      <header className="tape-opening">
        <figure className="tape-album">
          <Portrait demo={demo} />
          <figcaption>
            {demo.names} <span>15</span>
          </figcaption>
        </figure>
        <div className="quince-hero-copy">
          <p>Una cinta de {demo.names}</p>
          <h2>{demo.title}</h2>
          <p>{demo.invitation}</p>
          <Jump to="reproductor">
            Poner el casete <span aria-hidden="true">↓</span>
          </Jump>
          <Jump to={`datos-${demo.id}`}>Ver fecha y lugar</Jump>
        </div>
      </header>
      <div className="tape-spread">
        <div id="reproductor" tabIndex={-1} className="tape-deck">
          <div className="tape-deck-window" aria-hidden="true">
            <span>{track.name}</span>
            <i />
            <i />
          </div>
          <p>La banda sonora se puede activar desde la nota musical.</p>
          <div
            className="tape-track-buttons"
            role="group"
            aria-label="Lados de la cinta"
          >
            {tapeTracks.map(({ name }, index) => (
              <button
                type="button"
                key={name}
                aria-pressed={side === index}
                onClick={() => setSide(index)}
              >
                {name}
              </button>
            ))}
          </div>
          <button
            className="tape-flip"
            type="button"
            onClick={() => setSide((index) => (index === 0 ? 1 : 0))}
          >
            Girar casete ↻
          </button>
        </div>
        <article className="tape-booklet">
          <div aria-live="polite">
            <p className="tape-label">{track.name} · Notas de Majo</p>
            <h3>{track.title}</h3>
            <p>{track.note}</p>
          </div>
          <Scene
            key={track.suffix}
            demo={demo}
            suffix={track.suffix}
            alt={track.alt}
            caption={track.caption}
          />
          {side === 0 && <DateText demo={demo} />}
          {side === 1 && <Attire demo={demo} />}
          {side === 2 && (
            <Jump to={`rsvp-${demo.id}`}>Cuenta conmigo en la pista ↘</Jump>
          )}
        </article>
      </div>
      <section className="tape-dedication">
        <h3>Esta cinta también es tuya.</h3>
        <p>
          Grábate ese momento en la memoria. Te espero en la pista.{" "}
          <i>— Majo</i>
        </p>
        <Jump to={`rsvp-${demo.id}`}>Confirmar asistencia ↘</Jump>
      </section>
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
    <div className="comic-issue">
      <header className="comic-cover">
        <Portrait demo={demo} />
        <div className="quince-hero-copy">
          <p>La historia de {demo.names}</p>
          <h2>{demo.title}</h2>
          <p>{demo.invitation}</p>
          <Jump to="vinyetas">
            Pasar a las viñetas <span aria-hidden="true">↓</span>
          </Jump>
          <Jump to={`datos-${demo.id}`}>Ver fecha y lugar</Jump>
        </div>
      </header>
      <div id="vinyetas" tabIndex={-1} className="comic-pages">
        {demo.moments.map(([name, text], index) => (
          <article key={name} className={`comic-page issue-${index}`}>
            <button
              type="button"
              aria-expanded={revealed.includes(index)}
              aria-controls={`comic-frame-${index}`}
              onClick={() =>
                setRevealed((items) =>
                  items.includes(index)
                    ? items.filter((item) => item !== index)
                    : [...items, index],
                )
              }
            >
              {name} <span aria-hidden="true">{["✦", "!", "♥"][index]}</span>
            </button>
            <div
              id={`comic-frame-${index}`}
              className="comic-frame"
              hidden={!revealed.includes(index)}
            >
              <Scene
                demo={demo}
                suffix={comicFrames[index].suffix}
                alt={comicFrames[index].alt}
                caption={comicFrames[index].caption}
              />
              <blockquote>{comicFrames[index].dialogue}</blockquote>
              <p className="comic-narration">{text}</p>
              {index === 0 && <Ticket demo={demo} />}
              {index === 1 && (
                <>
                  <Agenda demo={demo} />
                  <Attire demo={demo} />
                </>
              )}
              {index === 2 && (
                <Jump to={`rsvp-${demo.id}`}>Sí, salgo en la foto ↘</Jump>
              )}
            </div>
          </article>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setRevealed(revealed.length === 3 ? [] : [0, 1, 2])}
      >
        {revealed.length === 3 ? "Cerrar viñetas" : "Leer el capítulo completo"}
      </button>
      <section className="comic-endnote">
        <h3>Continuará en la fiesta.</h3>
        <p>Trae la pose de tu personaje favorito para la foto final.</p>
        <Jump to={`rsvp-${demo.id}`}>Aparece en la última viñeta ↘</Jump>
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
  const cue = auroraCues[color];
  return (
    <div className={`aurora-stage light-${color}`}>
      <header className="aurora-cinematic">
        <Portrait demo={demo} />
        <div className="aurora-ribbons" aria-hidden="true" />
        <div className="quince-hero-copy">
          <p>Los quince años de {demo.names}</p>
          <h2>{demo.title}</h2>
          <DateText demo={demo} />
          <Jump to="luz">
            Mezcla las luces <span aria-hidden="true">↓</span>
          </Jump>
          <Jump to={`datos-${demo.id}`}>Ver fecha y lugar</Jump>
        </div>
      </header>
      <section id="luz" tabIndex={-1} className="aurora-scan">
        <div className="aurora-console">
          <h3>Prueba las luces de la pista</h3>
          <p>
            Elegí tres colores para tres momentos de mis quince. Toca uno y mira
            cómo cambia el salón.
          </p>
          <div
            className="aurora-cues"
            role="group"
            aria-label="Luces de la pista de Luna"
          >
            {demo.moments.map(([label], index) => (
              <button
                type="button"
                key={label}
                aria-pressed={color === index}
                onClick={() => setColor(index)}
              >
                <span aria-hidden="true" /> {label}
              </button>
            ))}
          </div>
          <div className="aurora-channel" aria-live="polite">
            <h4>{demo.schedule[color]}</h4>
            <p>{cue.text}</p>
          </div>
        </div>
        <Scene
          key={cue.suffix}
          demo={demo}
          className="aurora-cue-image"
          suffix={cue.suffix}
          alt={cue.alt}
          caption={cue.caption}
        />
      </section>
      <section className="aurora-encore">
        <h3>Brilla en la última foto.</h3>
        <Attire demo={demo} />
        <Countdown demo={demo} />
        <Jump to={`rsvp-${demo.id}`}>Enciendo mi luz ↘</Jump>
      </section>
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
  const stop = clubStations[station];
  return (
    <div className="club-door">
      <header className="club-marquee">
        <div className="quince-hero-copy">
          <p>Lista de entrada · Fiesta de quince</p>
          <h2>{demo.title}</h2>
          <DateText demo={demo} />
          <Jump to="pase-club">
            Pedir mi credencial <span aria-hidden="true">↓</span>
          </Jump>
          <Jump to={`datos-${demo.id}`}>Ver fecha y lugar</Jump>
        </div>
        <figure className="club-id">
          <Portrait demo={demo} />
          <figcaption>
            {demo.names}
            <span>Fundadora del club</span>
          </figcaption>
        </figure>
      </header>
      <aside id="pase-club" tabIndex={-1}>
        <h3>Pase de entrada</h3>
        <Ticket demo={demo} />
        <p>
          Tu pase tiene tres espacios. Mira las estaciones y elige primero la
          que más te guste.
        </p>
        <div className="club-punches" aria-hidden="true">
          {demo.moments.map(([label], index) => (
            <i key={label}>{stamps.includes(index) ? "♥" : "○"}</i>
          ))}
        </div>
        <Jump to={`rsvp-${demo.id}`}>Pedir mi pase ↘</Jump>
      </aside>
      <section>
        <p>{demo.invitation}</p>
        <div className="club-rules">
          <h3>Estaciones del club</h3>
          <div
            className="club-station-buttons"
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
                  setStamps((current) =>
                    current.includes(index) ? current : [...current, index],
                  );
                }}
              >
                <span aria-hidden="true">
                  {stamps.includes(index) ? "♥ " : "○ "}
                </span>
                {label}
              </button>
            ))}
          </div>
          <p role="status">
            {stamps.length === 3
              ? "Credencial completa. ¡Nos vemos en la pista!"
              : `${stamps.length} de 3 sellos`}
          </p>
          <Scene
            key={stop.suffix}
            demo={demo}
            suffix={stop.suffix}
            alt={stop.alt}
            caption={stop.caption}
          />
          <p>{stop.text}</p>
          <Attire demo={demo} />
        </div>
      </section>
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
  return (
    <div className="forest-expedition">
      <header className="forest-fieldnote">
        <Portrait demo={demo} />
        <div className="quince-hero-copy">
          <p>Mis quince años</p>
          <h2>{demo.title}</h2>
          <p>{demo.invitation}</p>
          <Jump to="sendero">
            Entrar al sendero <span aria-hidden="true">↓</span>
          </Jump>
          <Jump to={`datos-${demo.id}`}>Ver fecha y lugar</Jump>
        </div>
      </header>
      <div id="sendero" tabIndex={-1} className="forest-explorer">
        <div className={`forest-spotlight spotlight-${spot}`}>
          <Scene
            key={stop.suffix}
            demo={demo}
            suffix={stop.suffix}
            alt={stop.alt}
            caption={stop.caption}
          />
          <div className="forest-lamp" aria-hidden="true" />
        </div>
        <div className="forest-find">
          <label htmlFor="forest-light">Mover la linterna</label>
          <input
            id="forest-light"
            type="range"
            min="0"
            max="2"
            value={spot}
            aria-valuetext={demo.moments[spot][0]}
            onChange={(event) => setSpot(event.currentTarget.valueAsNumber)}
          />
          <div
            className="forest-steps"
            role="group"
            aria-label="Paradas del sendero"
          >
            {demo.moments.map(([label], index) => (
              <button
                key={label}
                type="button"
                aria-pressed={spot === index}
                onClick={() => setSpot(index)}
              >
                {label}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <h3>{demo.schedule[spot]}</h3>
            <p>{stop.text}</p>
          </div>
          {spot === 0 && <Place demo={demo} />}
          {spot === 1 && <Attire demo={demo} />}
          {spot === 2 && (
            <Jump to={`rsvp-${demo.id}`}>Nos vemos en el claro ↘</Jump>
          )}
        </div>
      </div>
      <aside className="forest-field-card">
        <h3>Mapa de bolsillo</h3>
        <ol>
          {demo.moments.map(([label]) => (
            <li key={label}>{label}</li>
          ))}
        </ol>
        <p>
          Trae zapatos cómodos y busca la entrada señalada al llegar al jardín.
        </p>
        <Jump to={`datos-${demo.id}`}>
          Dirección y programa de la expedición ↘
        </Jump>
      </aside>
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
  const [layer, setLayer] = useState(0);
  const done = layer === 2;
  const memory = cakeScenes[Math.min(layer, 1)];
  return (
    <div className="cake-kitchen">
      <header className="cake-cookbook">
        <figure>
          <Portrait demo={demo} />
          <figcaption>De la cocina de {demo.names}, con cariño.</figcaption>
        </figure>
        <div className="quince-hero-copy">
          <p>Mis quince años</p>
          <h2>{demo.title}</h2>
          <blockquote>{demo.invitation}</blockquote>
          <Jump to="receta">
            Arma la torta <span aria-hidden="true">↓</span>
          </Jump>
          <Jump to={`datos-${demo.id}`}>Ver fecha y lugar</Jump>
        </div>
      </header>
      <div id="receta" tabIndex={-1} className="cake-recipe">
        <h3>La mesa de repostería</h3>
        <Feature demo={demo} onProgress={setLayer} />
        <article className="cake-recipe-note">
          <Scene
            key={memory.suffix}
            demo={demo}
            suffix={memory.suffix}
            alt={memory.alt}
            caption={memory.caption}
          />
          <p>{memory.note}</p>
        </article>
        {done && (
          <div className="cake-candle">
            <Scene
              demo={demo}
              alt="Torta de fresa y vainilla decorada con velas"
              caption="La torta de Lola antes de soplar las velas."
            />
            <Reply
              title="¿Soplas las velas con Lola?"
              yes="Sí, quiero una porción"
              no="Mando un deseo"
            />
          </div>
        )}
      </div>
      <aside className="cake-note">
        <h3>La tarjeta de la merienda</h3>
        <Ticket demo={demo}>
          <Calendar demo={demo} />
        </Ticket>
        <Agenda demo={demo} variant="expandable" />
        <Attire demo={demo} />
        <p>
          En la mesa habrá tarjetas para escribir un deseo. Guardo todas para
          leerlas después de soplar las velas.
        </p>
        <Jump to={`rsvp-${demo.id}`}>Confirmar mi lugar en la mesa ↘</Jump>
      </aside>
    </div>
  );
}
