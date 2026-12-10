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

export function Orbit({ demo }: DemoProps) {
  const [star, setStar] = useState(0);
  return (
    <div className="orbit-observatory">
      <header>
        <h2>{demo.title}</h2>
        <p>{demo.invitation}</p>
      </header>
      <div className="orbit-sky">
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
        {star === 1 && <Agenda demo={demo} variant="cards" />}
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
      <header>
        <h2>{demo.title}</h2>
        <span>
          {demo.names} · Nivel {unlocked.length}
        </span>
      </header>
      <div className="arcade-window">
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
          <>
            <Ticket demo={demo} />
            <Agenda demo={demo} variant="expandable" />
            <Attire demo={demo} />
          </>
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
      <div className="runway-spread">
        <Artwork demo={demo} />
        <div className="runway-index">
          <h2>{demo.title}</h2>
          <p>{demo.invitation}</p>
          <nav aria-label="Índice de la revista">
            <Jump to="looks">Pasarela ↘</Jump>
            <Jump to="backstage">Backstage ↘</Jump>
            <Jump to="lista">Lista de entrada ↘</Jump>
          </nav>
        </div>
      </div>
      <section id="looks" tabIndex={-1} className="runway-looks">
        <Feature demo={demo} onProgress={setLook} />
        <figure>
          <small>Escena asociada al estilismo</small>
          <figcaption>{demo.schedule[look]}</figcaption>
        </figure>
      </section>
      <div className="runway-backstage">
        <section id="backstage" tabIndex={-1}>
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
      <h2>{demo.title}</h2>
      <p>{demo.invitation}</p>
      <Countdown demo={demo} />
      <div className="wing-layout">
        <Feature demo={demo} onProgress={setStage} />
        <div aria-live="polite" className="wing-reveal">
          <h3>{demo.schedule[stage]}</h3>
          {stage === 0 && <Ticket demo={demo} />}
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
      <div className="tape-title">
        <h2>{demo.title}</h2>
        <p>{demo.names} · Edición única</p>
      </div>
      <div className="tape-spread">
        <Feature demo={demo} onProgress={setSide} />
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
      <p>{demo.invitation}</p>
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
      <header>
        <h2>{demo.title}</h2>
        <p>{demo.invitation}</p>
      </header>
      <div className="comic-pages">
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
      <div className="aurora-scan">
        <h2>{demo.title}</h2>
        <DateText demo={demo} />
        <Countdown demo={demo} />
        <Feature demo={demo} onProgress={setColor} />
      </div>
      <div className="aurora-channel" aria-live="polite">
        <h3>
          Canal {color + 1} · {demo.schedule[color]}
        </h3>
        {color === 0 && <Place demo={demo} />}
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
      <aside>
        <h2>{demo.title}</h2>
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
      <header>
        <h2>{demo.title}</h2>
        <p>{demo.invitation}</p>
      </header>
      <div className="forest-explorer">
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
      <div className="cake-recipe">
        <h2>{demo.title}</h2>
        <blockquote>{demo.invitation}</blockquote>
        <Feature demo={demo} onProgress={(index) => setDone(index === 2)} />
        {done && (
          <div className="cake-candle">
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
