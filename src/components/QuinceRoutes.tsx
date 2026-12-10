import { useState } from "react";
import { asset } from "../config";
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
}: DemoProps & {
  alt: string;
  caption: string;
  className?: string;
}) {
  return (
    <figure className={`quince-scene ${className}`}>
      <img
        src={asset(`images/portraits/${demo.id}-detail.webp`)}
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

export function Orbit({ demo }: DemoProps) {
  const [star, setStar] = useState(0);
  return (
    <div className="orbit-observatory">
      <header className="orbit-cinematic">
        <Portrait demo={demo} />
        <span className="orbit-halo" aria-hidden="true" />
        <div className="quince-hero-copy">
          <p>Mis quince años</p>
          <h2>{demo.title}</h2>
          <DateText demo={demo} />
          <Jump to="carta-astral">
            Abrir carta astral <span aria-hidden="true">↓</span>
          </Jump>
        </div>
      </header>
      <div id="carta-astral" tabIndex={-1} className="orbit-sky">
        <h3>El cielo de esa noche</h3>
        <p>
          {demo.invitation} Elige una estrella para descubrir la fecha, el vals
          o el vestuario.
        </p>
        <Feature demo={demo} onProgress={setStar} />
      </div>
      <aside className="orbit-telescope" aria-live="polite">
        <p>Coordenadas de {demo.moments[star][0]}</p>
        {star === 0 && (
          <>
            <DateText demo={demo} />
            <Countdown demo={demo} />
            <Place demo={demo} />
          </>
        )}
        {star === 1 && (
          <>
            <Scene
              demo={demo}
              alt="Mesa de celebración lavanda con decoración inspirada en el cielo"
              caption="Una constelación en cada mesa."
            />
            <Agenda demo={demo} variant="cards" />
          </>
        )}
        {star === 2 && <Attire demo={demo} />}
      </aside>
      <details>
        <summary>Datos completos de la observación</summary>
        <Ticket demo={demo} />
        <Agenda demo={demo} />
        <Attire demo={demo} />
      </details>
      <Reply title="¿Nos acompañas?" />
    </div>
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
          <span>Nivel {unlocked.length} / 3</span>
          <Jump to="consola">
            Jugar <span aria-hidden="true">↓</span>
          </Jump>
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
            <button type="button" onClick={() => setScreen("score")}>
              Abrir pase desbloqueado →
            </button>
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
          <>
            <p>Progreso de esta partida: {unlocked.length}/3.</p>
            <Reply
              title="Registra tu pase de jugador"
              yes="Me uno a la partida"
              no="No podré jugar"
            />
          </>
        )}
      </div>
    </div>
  );
}

export function Runway({ demo }: DemoProps) {
  const [look, setLook] = useState(0);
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
          <nav aria-label="Índice de la revista">
            <Jump to="looks">Pasarela ↘</Jump>
            <Jump to="backstage">Backstage ↘</Jump>
            <Jump to="lista">Lista de entrada ↘</Jump>
          </nav>
        </div>
      </div>
      <section id="looks" tabIndex={-1} className="runway-looks">
        <div className="runway-introduction">
          <h3>Detrás del vestido</h3>
          <p>{demo.invitation}</p>
        </div>
        <Feature demo={demo} onProgress={setLook} />
        <figure>
          <small>Escena asociada al estilismo</small>
          <figcaption>{demo.schedule[look]}</figcaption>
        </figure>
      </section>
      <div className="runway-backstage">
        <section id="backstage" tabIndex={-1}>
          <Scene
            demo={demo}
            alt="Entrada a la pasarela entre cortinas rojas de terciopelo"
            caption="Detrás del telón empieza la noche."
          />
          <Attire demo={demo} />
          <Agenda demo={demo} />
          <Calendar demo={demo} />
        </section>
        <aside id="lista" tabIndex={-1}>
          <Ticket demo={demo} />
          <Reply
            title="¿Te apuntamos en la lista?"
            yes="Sí, tengo mi look"
            no="No podré ir a la pasarela"
          />
        </aside>
      </div>
    </div>
  );
}

export function Wings({ demo }: DemoProps) {
  const [stage, setStage] = useState(0);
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
        </div>
      </header>
      <div id="alas" tabIndex={-1} className="wing-layout">
        <Feature demo={demo} onProgress={setStage} />
        <div aria-live="polite" className="wing-reveal">
          <h3>{demo.schedule[stage]}</h3>
          {stage === 0 && (
            <>
              <Ticket demo={demo} />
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
            <Reply
              title="¿Vuelas al jardín?"
              yes="Abro mis alas"
              no="Envío un deseo"
            />
          )}
        </div>
      </div>
      <Scene
        demo={demo}
        className="wing-garden-scene"
        alt="Mesa de jardín en rosa con mariposas entre las flores"
        caption="Una mesa entre flores para celebrar los primeros vuelos."
      />
      <details>
        <summary>Ver todo el programa y confirmar</summary>
        <Agenda demo={demo} />
        <Ticket demo={demo} />
        <Reply title="Confirmación directa" />
      </details>
    </div>
  );
}

export function Tape({ demo }: DemoProps) {
  const [side, setSide] = useState(0);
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
        </div>
      </header>
      <div className="tape-spread">
        <div id="reproductor" tabIndex={-1}>
          <Feature demo={demo} onProgress={setSide} />
        </div>
        <article className="tape-booklet" aria-live="polite">
          {side === 0 && (
            <>
              <h3>Cara A · La llegada</h3>
              <Ticket demo={demo} />
              <Calendar demo={demo} />
            </>
          )}
          {side === 1 && (
            <>
              <h3>Cara B · Subimos el volumen</h3>
              <Scene
                demo={demo}
                alt="Casete vintage rodeado de luces de baile"
                caption="La pista está lista para la cara B."
              />
              <Agenda demo={demo} />
              <Attire demo={demo} />
            </>
          )}
          {side === 2 && (
            <Reply
              title="Pista extra · Confirma"
              yes="Cuenta conmigo en la pista"
              no="Escucho desde lejos"
            />
          )}
        </article>
      </div>
      <details>
        <summary>Datos y confirmación sin reproducir</summary>
        <Ticket demo={demo} />
        <Agenda demo={demo} />
        <Reply title="Confirmación directa" />
      </details>
    </div>
  );
}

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
        </div>
      </header>
      <div id="vinyetas" tabIndex={-1} className="comic-pages">
        {demo.moments.map(([name, text], index) => (
          <article key={name} className={`comic-page issue-${index}`}>
            <button
              type="button"
              aria-expanded={revealed.includes(index)}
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
            {revealed.includes(index) && (
              <div>
                <p>{text}</p>
                {index === 0 && <Ticket demo={demo} />}
                {index === 1 && (
                  <>
                    <Scene
                      demo={demo}
                      alt="Escenografía de fiesta con temática de historieta en tonos ocre"
                      caption="El escenario de la segunda viñeta."
                    />
                    <Agenda demo={demo} />
                    <Attire demo={demo} />
                  </>
                )}
                {index === 2 && (
                  <Reply
                    title="Aparece en la última viñeta"
                    yes="Sí, salgo en la foto"
                    no="Esta vez no salgo"
                  />
                )}
              </div>
            )}
          </article>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setRevealed(revealed.length === 3 ? [] : [0, 1, 2])}
      >
        {revealed.length === 3 ? "Cerrar viñetas" : "Leer el capítulo completo"}
      </button>
    </div>
  );
}

export function Aurora({ demo }: DemoProps) {
  const [color, setColor] = useState(0);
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
        </div>
      </header>
      <div id="luz" tabIndex={-1} className="aurora-scan">
        <h3>El color de la noche</h3>
        <p>{demo.invitation}</p>
        <Feature demo={demo} onProgress={setColor} />
      </div>
      <div className="aurora-channel" aria-live="polite">
        <h3>
          Canal {color + 1} · {demo.schedule[color]}
        </h3>
        {color === 0 && (
          <>
            <Countdown demo={demo} />
            <Place demo={demo} />
          </>
        )}
        {color === 1 && (
          <>
            <Attire demo={demo} />
            <Calendar demo={demo} />
          </>
        )}
        {color === 2 && (
          <Reply
            title="¿Enciendes la pista?"
            yes="Enciendo mi luz"
            no="Esta vez miro desde lejos"
          />
        )}
      </div>
      <Scene
        demo={demo}
        className={`aurora-floor color-${color}`}
        alt="Salón iluminado por una aurora en tonos menta y violeta"
        caption="Así se transforma la pista con cada color."
      />
      <details>
        <summary>Programa completo y confirmación</summary>
        <Agenda demo={demo} variant="cards" />
        <Place demo={demo} />
        <Reply title="Confirmación directa" />
      </details>
    </div>
  );
}

export function Club({ demo }: DemoProps) {
  const [stamps, setStamps] = useState<number[]>([]);
  return (
    <div className="club-door">
      <header className="club-marquee">
        <div className="quince-hero-copy">
          <p>Lista de entrada · Fiesta de quince</p>
          <h2>{demo.title}</h2>
          <Jump to="pase-club">
            Pedir mi credencial <span aria-hidden="true">↓</span>
          </Jump>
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
        <Reply
          title="Pide tu credencial de entrada"
          yes="Reclamar mi pase"
          no="No pasaré por el club"
        />
      </aside>
      <section>
        <p>{demo.invitation}</p>
        <Feature
          demo={demo}
          onProgress={(index) =>
            setStamps((current) =>
              current.includes(index) ? current : [...current, index],
            )
          }
        />
        <div className="club-rules">
          <h3>Estaciones del club</h3>
          <Scene
            demo={demo}
            alt="Rincón de un diner retro con cerezas y bebidas"
            caption="Primera parada del club: el mostrador de cerezas."
          />
          <Agenda demo={demo} variant="cards" />
          <Attire demo={demo} />
          {stamps.length === 3 && (
            <p role="status">Credencial completa. ¡Nos vemos en la pista!</p>
          )}
        </div>
      </section>
    </div>
  );
}

export function Forest({ demo }: DemoProps) {
  const [spot, setSpot] = useState(0);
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
        </div>
      </header>
      <div id="sendero" tabIndex={-1} className="forest-explorer">
        <Feature demo={demo} onProgress={setSpot} />
        <div className="forest-find" aria-live="polite">
          <h3>Encontraste: {demo.schedule[spot]}</h3>
          {spot === 0 && <Place demo={demo} />}
          {spot === 1 && (
            <>
              <DateText demo={demo} />
              <Attire demo={demo} />
            </>
          )}
          {spot === 2 && (
            <Reply
              title="¿Te unes al sendero?"
              yes="Sí, llevo mi linterna"
              no="No podré recorrerlo"
            />
          )}
        </div>
      </div>
      <aside>
        <h3>Mapa de bolsillo</h3>
        <DateText demo={demo} />
        <Scene
          demo={demo}
          alt="Escenario de bosque interior con hojas verdes y faroles dorados"
          caption="Sigue los faroles hasta el claro."
        />
        <details>
          <summary>Ruta y confirmación sin linterna</summary>
          <Place demo={demo} />
          <Agenda demo={demo} />
          <Reply title="Confirmación directa" />
        </details>
      </aside>
    </div>
  );
}

export function Cake({ demo }: DemoProps) {
  const [done, setDone] = useState(false);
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
        </div>
      </header>
      <div id="receta" tabIndex={-1} className="cake-recipe">
        <h3>La mesa de repostería</h3>
        <Feature demo={demo} onProgress={(index) => setDone(index === 2)} />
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
        {!done && (
          <details>
            <summary>Confirmar directamente</summary>
            <Reply title="¿Nos acompañas a la merienda?" />
          </details>
        )}
      </aside>
    </div>
  );
}
