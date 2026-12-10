import { useEffect, useRef, useState } from "react";
import type { Demo } from "../demos";

export function DemoFeature({
  demo,
  onProgress,
}: {
  demo: Demo;
  onProgress?: (index: number) => void;
}) {
  const [step, setStep] = useState(0);
  const [visited, setVisited] = useState<number[]>([]);
  const [light, setLight] = useState(20);
  const [playing, setPlaying] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const moment = demo.moments[step];
  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
      if (audio.current) void audio.current.close().catch(() => {});
    },
    [],
  );

  function select(index: number) {
    setStep(index);
    onProgress?.(index);
    setVisited((current) =>
      current.includes(index) ? current : [...current, index],
    );
  }

  function play(index: number) {
    select(index);
    window.clearTimeout(timer.current);
    if (audio.current) void audio.current.close().catch(() => {});
    try {
      const context = new AudioContext();
      audio.current = context;
      const score = [
        [261.63, 329.63, 392],
        [293.66, 349.23, 440],
        [329.63, 392, 523.25],
      ][index];
      score.forEach((frequency, note) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        const start = context.currentTime + note * 0.24;
        oscillator.type = "sine";
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.13, start + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.5);
        oscillator.connect(gain).connect(context.destination);
        oscillator.start(start);
        oscillator.stop(start + 0.5);
      });
      setPlaying(true);
      timer.current = window.setTimeout(() => setPlaying(false), 1100);
    } catch {
      setPlaying(false);
    }
  }

  const indexButtons = (className = "feature-buttons") => (
    <div className={className}>
      {demo.moments.map(([label], index) => (
        <button
          type="button"
          key={label}
          aria-pressed={step === index}
          onClick={() => select(index)}
        >
          {label}
        </button>
      ))}
    </div>
  );
  const story = (
    <div className="feature-story" aria-live="polite" key={step}>
      <strong>{moment[0]}</strong>
      <p>{moment[1]}</p>
    </div>
  );
  const arrows = (
    <div className="feature-arrows">
      <button
        type="button"
        onClick={() => select((step + 2) % 3)}
        aria-label="Anterior"
      >
        ←
      </button>
      <span>{step + 1} / 3</span>
      <button
        type="button"
        onClick={() => select((step + 1) % 3)}
        aria-label="Siguiente"
      >
        →
      </button>
    </div>
  );

  switch (demo.id) {
    case "jardin":
      return (
        <div className="feature-herbarium">
          {indexButtons("herbarium-leaves")}
          {story}
        </div>
      );
    case "cine":
      return (
        <div className="feature-film">
          <div className="film-screen">
            <span aria-hidden="true">0{step + 1}</span>
            {story}
          </div>
          {arrows}
        </div>
      );
    case "marea":
      return (
        <div className={`feature-horizon phase-${step}`}>
          <div className="horizon-sky" aria-hidden="true">
            <i />
          </div>
          {indexButtons()}
          {story}
        </div>
      );
    case "correo":
      return (
        <div className="feature-letters">
          {demo.moments.map(([label, detail]) => (
            <details key={label}>
              <summary>
                <span aria-hidden="true">✉</span>
                {label}
              </summary>
              <p>{detail}</p>
            </details>
          ))}
        </div>
      );
    case "cordillera":
      return (
        <div className="feature-trail">
          <div className="trail-route">{indexButtons("trail-stops")}</div>
          {story}
        </div>
      );
    case "vinilo":
      return (
        <div className="feature-record">
          <div
            className={playing ? "record-disc spinning" : "record-disc"}
            aria-hidden="true"
          >
            <i />
          </div>
          <div>
            {demo.moments.map(([label], index) => (
              <button
                className="track-button"
                type="button"
                key={label}
                onClick={() => play(index)}
                aria-pressed={playing && step === index}
              >
                ▶ {label}
              </button>
            ))}
            {story}
          </div>
        </div>
      );
    case "archivo":
      return (
        <div className="feature-paper">
          <div className="paper-masthead">La edición de domingo</div>
          {indexButtons()}
          {story}
        </div>
      );
    case "atelier":
      return (
        <div className="feature-menu">
          {demo.moments.map(([label, detail], index) => (
            <details key={label} name="demo-menu">
              <summary>
                <span>0{index + 1}</span>
                {label}
              </summary>
              <p>{detail}</p>
            </details>
          ))}
        </div>
      );
    case "origami":
      return (
        <div className={`feature-fold fold-${step}`}>
          <div className="fold-paper" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          {story}
          <button type="button" onClick={() => select((step + 1) % 3)}>
            {step === 2 ? "Volver a plegar" : "Abrir el siguiente pliegue"}
          </button>
        </div>
      );
    case "vitral":
      return (
        <div className={`feature-glass glass-${step}`}>
          <div className="glass-panes">{indexButtons("glass-colors")}</div>
          {story}
        </div>
      );
    case "orbita":
      return (
        <div className="feature-stars">
          {indexButtons("star-points")}
          {story}
        </div>
      );
    case "arcade":
      return (
        <div className="feature-game">
          <p>Encuentra los tres niveles tocando cada símbolo.</p>
          {indexButtons()}
          <p role="status">
            {visited.length === 3
              ? "¡Nivel quince desbloqueado!"
              : `${visited.length} de 3 niveles descubiertos`}
          </p>
          {story}
        </div>
      );
    case "runway":
      return (
        <div className={`feature-fashion look-${step}`}>
          <div className="fashion-look" aria-hidden="true">
            <i />
          </div>
          <div>
            {story}
            {arrows}
          </div>
        </div>
      );
    case "mariposa":
      return (
        <div className="feature-wings">
          <div className="wings" data-open={step} aria-hidden="true">
            <i />
            <i />
          </div>
          <label>
            Apertura de las alas{" "}
            <input
              type="range"
              min="0"
              max="2"
              value={step}
              onChange={(event) => select(event.currentTarget.valueAsNumber)}
            />
          </label>
          {story}
        </div>
      );
    case "mixtape":
      return (
        <div className="feature-tape">
          <div
            className={playing ? "cassette spinning" : "cassette"}
            aria-hidden="true"
          >
            <i />
            <i />
          </div>
          <div className="feature-buttons">
            <button type="button" onClick={() => play(step)}>
              ▶ Escuchar{" "}
              {step === 2 ? "pista extra" : `lado ${step === 1 ? "B" : "A"}`}
            </button>
            <button type="button" onClick={() => select(step === 1 ? 0 : 1)}>
              Girar casete
            </button>
            <button type="button" onClick={() => select(2)}>
              Pista extra
            </button>
          </div>
          {story}
        </div>
      );
    case "manga":
      return (
        <div className="feature-comic">
          {demo.moments.map(([label, detail], index) => (
            <div className="comic-panel" key={label}>
              <button
                type="button"
                aria-expanded={visited.includes(index)}
                onClick={() => select(index)}
              >
                {label} <span aria-hidden="true">{["✦", "!", "♥"][index]}</span>
              </button>
              {visited.includes(index) && <p>{detail}</p>}
            </div>
          ))}
        </div>
      );
    case "aurora":
      return (
        <div className={`feature-lights phase-${step}`}>
          <div className="aurora-field" aria-hidden="true" />
          {indexButtons()}
          {story}
        </div>
      );
    case "cereza":
      return (
        <div className="feature-pass">
          <div className="pass-header">
            <b>CLUB CEREZA</b>
            <span>Credencial de invitado</span>
          </div>
          <div className="feature-buttons">
            {demo.moments.map(([label], index) => (
              <button
                type="button"
                key={label}
                aria-pressed={visited.includes(index)}
                onClick={() => select(index)}
              >
                {visited.includes(index) ? "✓ " : ""}
                {label}
              </button>
            ))}
          </div>
          <p role="status">{visited.length} de 3 sellos</p>
          {story}
        </div>
      );
    case "selva":
      return (
        <div className="feature-forest">
          <div
            className="forest-scene"
            style={{ "--beam": `${light}%` } as React.CSSProperties}
            aria-hidden="true"
          >
            <span>✦</span>
            <span>✧</span>
            <span>✦</span>
          </div>
          <label>
            Mover la linterna{" "}
            <input
              type="range"
              min="0"
              max="100"
              value={light}
              onChange={(event) => {
                const value = event.currentTarget.valueAsNumber;
                setLight(value);
                select(Math.min(2, Math.floor(value / 34)));
              }}
            />
          </label>
          {story}
        </div>
      );
    case "glaseado":
      return (
        <div className="feature-cake">
          <div className="cake-layers" aria-hidden="true">
            {demo.moments.map(([label], index) => (
              <i
                key={label}
                className={visited.includes(index) ? "layer-added" : ""}
              />
            ))}
          </div>
          <div className="feature-buttons">
            <button
              type="button"
              disabled={visited.length === 3}
              onClick={() => select(visited.length)}
            >
              Añadir{" "}
              {demo.moments[Math.min(visited.length, 2)][0].toLowerCase()}
            </button>
            <button
              type="button"
              onClick={() => {
                setVisited([]);
                setStep(0);
                onProgress?.(0);
              }}
            >
              Volver a empezar
            </button>
          </div>
          <p role="status">
            {visited.length === 3
              ? "¡La torta está lista!"
              : `${visited.length} de 3 capas`}
          </p>
          {story}
        </div>
      );
    default:
      return story;
  }
}
