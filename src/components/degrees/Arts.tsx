import { useEffect, useRef, useState } from "react";
import { Countdown, Jump, type DemoProps } from "../demo-parts";
import { DemoConfirmation } from "../DemoGuestDetails";
import { DemoGallery } from "../DemoGallery";
import { WeddingDate } from "../wedding-parts";
import { Agenda, Portrait, Venue } from "./Details";

const strings = ["Do", "Sol", "Re", "La"];
const frequency = [65.41, 98, 146.83, 220];

function Fingerboard() {
  const [bars, setBars] = useState<number[]>([]);
  const [beat, setBeat] = useState(-1);
  const [silent, setSilent] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const timeouts = useRef<number[]>([]);
  function stop() {
    timeouts.current.forEach(clearTimeout);
    timeouts.current = [];
  }
  useEffect(
    () => () => {
      stop();
      void audio.current?.close();
    },
    [],
  );

  function pluck(index: number) {
    try {
      const context = (audio.current ??= new AudioContext());
      if (context.state === "suspended")
        void context.resume().catch(() => setSilent(true));
      const now = context.currentTime;
      const env = context.createGain();
      env.gain.setValueAtTime(0, now);
      env.gain.linearRampToValueAtTime(0.075, now + 0.028);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
      env.connect(context.destination);
      // A plucked string has a strong fundamental and softer upper partials.
      const wave = context.createPeriodicWave(
        new Float32Array(6),
        new Float32Array([0, 1, 0.86, 0.46, 0.29, 0.18]),
      );
      const vibrato = context.createOscillator();
      const depth = context.createGain();
      const osc = context.createOscillator();
      vibrato.frequency.value = 5.1;
      depth.gain.value = 4;
      vibrato.connect(depth).connect(osc.detune);
      osc.setPeriodicWave(wave);
      osc.frequency.value = frequency[index];
      osc.connect(env);
      vibrato.start(now);
      osc.start(now);
      osc.stop(now + 1.15);
      vibrato.stop(now + 1.15);
    } catch {
      setSilent(true);
    }
  }
  function add(index: number) {
    stop();
    pluck(index);
    setBeat(bars.length);
    setBars([...bars, index]);
  }
  function play() {
    stop();
    bars.forEach((note, i) => {
      const ring = () => {
        setBeat(i);
        pluck(note);
      };
      if (i === 0) ring();
      else timeouts.current.push(window.setTimeout(ring, i * 430));
    });
  }
  return (
    <div className="suite-score" id="cuerdas" tabIndex={-1}>
      <div>
        <span className="suite-small">Interludio</span>
        <h3>Ocho notas para mí</h3>
        <p>
          Pulsa las cuerdas para escribir una frase musical. ¿Qué tal empezar
          con sol, re y la?
        </p>
      </div>
      <div className="suite-stave">
        <svg viewBox="0 0 360 123" aria-hidden="true">
          <g stroke="currentColor" strokeWidth=".9">
            {[28, 41, 54, 67, 80].map((y) => (
              <path key={y} d={"M4 " + y + "H355"} />
            ))}
          </g>
          <path
            fill="currentColor"
            d="M8 40C13 19 43 22 40 44Q39 69 9 85Q32 62 31 41Q30 23 14 36C27 36 22 52 12 47Q7 46 8 40Z"
          />
          <circle fill="currentColor" cx="48" cy="34" r="2" />
          <circle fill="currentColor" cx="48" cy="48" r="2" />
          {bars.map((note, i) => (
            <g
              key={i}
              transform={
                "translate(" + (73 + i * 37) + " " + (106 - 26 * note) + ")"
              }
              fill={i === beat ? "#ab2a38" : "currentColor"}
            >
              <g className="suite-note" key={String(i === beat)}>
                <ellipse rx="8" ry="5.8" transform="rotate(-24)" />
                {note === 0 && (
                  <path d="M-13 0H13M-13 -13H13" stroke="currentColor" />
                )}
                <rect
                  width="1.5"
                  height="31"
                  x={note < 2 ? 6 : -7.5}
                  y={note < 2 ? -31 : 0}
                />
              </g>
            </g>
          ))}
        </svg>
        <span role="status">
          {bars.length
            ? bars.map((i) => strings[i]).join(" · ")
            : "Tu partitura aparecerá aquí"}
        </span>
      </div>
      <div className="suite-strings">
        {strings.map((label, i) => (
          <button
            type="button"
            key={label}
            disabled={bars.length === 8}
            onClick={() => add(i)}
            aria-label={"Tocar " + label}
          >
            <span>{label}</span>
            <i
              key={beat + ":" + bars.length}
              className={bars[beat] === i ? "suite-vibrating" : ""}
              aria-hidden="true"
            />
          </button>
        ))}
      </div>
      <nav>
        <button type="button" onClick={play} disabled={!bars.length}>
          ▶ Escuchar mi frase
        </button>
        <button
          type="button"
          onClick={() => {
            stop();
            setBars([]);
            setBeat(-1);
          }}
          disabled={!bars.length}
        >
          Borrar notas
        </button>
      </nav>
      {silent && (
        <p>
          El audio no está disponible en este navegador. Puedes seguir
          escribiendo sobre el pentagrama.
        </p>
      )}
    </div>
  );
}

export function Recital({ demo }: DemoProps) {
  return (
    <div className="degree-art suite">
      <header className="suite-curtain">
        <span className="suite-small">Recital de grado · Violonchelo</span>
        <h2>{demo.title}</h2>
        <figure>
          <svg viewBox="0 0 800 340" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((n) => (
              <path
                key={n}
                d="M0 230 C140 50 200 360 400 205 S630 54 800 175"
                transform={"translate(0 " + (n * 12 - 22) + ")"}
                pathLength="1"
              />
            ))}
          </svg>
          <Portrait demo={demo} />
        </figure>
        <strong>{demo.names}</strong>
        <WeddingDate demo={demo} />
        <p>{demo.invitation}</p>
        <Jump to="cuerdas">Tocar conmigo ↓</Jump>
      </header>
      <div className="suite-leaf">
        <Fingerboard />
        <section
          className="suite-program"
          id="datos-pentagrama"
          tabIndex={-1}
          aria-label="Datos del evento"
        >
          <span className="suite-small">Función única</span>
          <h3>Programa de mano</h3>
          <WeddingDate demo={demo} />
          <Agenda demo={demo} />
          <Venue demo={demo} />
          <Countdown demo={demo} />
        </section>
      </div>
      <aside className="suite-movements">
        <h3>Para quienes me escucharon ensayar</h3>
        {demo.moments.map(([title, story], i) => (
          <details key={title}>
            <summary>
              <i>{["I", "II", "III"][i]}.</i> {title}
            </summary>
            <p>{story}</p>
          </details>
        ))}
      </aside>
      <DemoGallery demo={demo} />
      <footer className="suite-encore">
        <span aria-hidden="true">♪</span>
        <DemoConfirmation demo={demo} />
        <span aria-hidden="true">♫</span>
      </footer>
    </div>
  );
}

export function Darkroom({ demo }: DemoProps) {
  const [roll, setRoll] = useState(0);
  const [developed, setDeveloped] = useState<boolean[]>([false, false, false]);
  const print = demo.moments[roll];
  return (
    <div className="degree-art darkroom">
      <header className="iso-title">
        <span>Fotografía / Muestra de grado</span>
        <h2>{demo.title}</h2>
        <div>
          <strong>{demo.names}</strong>
          <WeddingDate demo={demo} />
        </div>
      </header>
      <div className="iso-panels">
        <figure>
          <Portrait demo={demo} />
          <figcaption>00 / Autorretrato · Bogotá</figcaption>
        </figure>
        <aside>
          <i aria-hidden="true">
            35<span>mm</span>
          </i>
          <p>{demo.invitation}</p>
          <nav>
            <Jump to="laboratorio">Revelar las fotos ↘</Jump>
            <Jump to="datos-foco">Ver horarios →</Jump>
          </nav>
        </aside>
      </div>
      <section className="iso-lab" id="laboratorio" tabIndex={-1}>
        <div className="iso-tray">
          <div data-wet={developed[roll]} key={roll}>
            <Portrait
              demo={demo}
              frame={(["-detail", "-story-1", "-story-2"] as const)[roll]}
              alt={
                developed[roll]
                  ? print[0] + " · Colección de Andrés"
                  : "Papel fotográfico bajo luz de seguridad"
              }
            />
          </div>
        </div>
        <article>
          <strong>ASA 400 / Copia {roll + 1} de 3</strong>
          <h3>Cuarto oscuro</h3>
          <button
            type="button"
            className="iso-switch"
            onClick={() =>
              setDeveloped(
                developed.map((value, i) => (roll === i ? !value : value)),
              )
            }
          >
            <b aria-hidden="true" />
            {developed[roll] ? "Volver al negativo" : "Sumergir en revelador"}
          </button>
          <p role="status">
            {developed[roll] ? (
              <>
                <b>{print[0]}.</b> {print[1]}
              </>
            ) : (
              "Elige una toma y sumerge el papel para descubrir un recuerdo."
            )}
          </p>
          <nav>
            {demo.moments.map(([title], i) => (
              <button
                type="button"
                aria-label={"Toma " + (i + 1)}
                key={title}
                onClick={() => setRoll(i)}
                aria-pressed={i === roll}
              >
                0{i + 1}{" "}
                <span aria-hidden="true">{developed[i] ? "✓" : "○"}</span>
              </button>
            ))}
          </nav>
        </article>
      </section>
      <DemoGallery demo={demo} />
      <section
        className="iso-run"
        id="datos-foco"
        tabIndex={-1}
        aria-label="Datos del evento"
      >
        <header>
          <h3>Una tarde en el museo</h3>
          <WeddingDate demo={demo} />
          <Countdown demo={demo} />
        </header>
        <Agenda demo={demo} />
        <Venue demo={demo} />
      </section>
      <footer>
        <DemoConfirmation demo={demo} />
      </footer>
    </div>
  );
}
