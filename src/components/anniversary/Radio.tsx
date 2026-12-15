import { useEffect, useRef, useState } from "react";
import {
  Countdown,
  DemoConfirmation,
  DemoGallery,
  Gifts,
  Jump,
  Print,
  Program,
  Venue,
  WeddingDate,
  type DemoProps,
} from "./parts";
import "./radio.css";

const stations = ["88.5", "94.7", "102.3"];
const riffs = [
  [60, 64, 67, 69, 67, 64, 62, 60],
  [70, 69, 67, 62, 64, 67, 69, 74],
  [64, 67, 71, 74, 72, 69, 67, 60],
];
// Short, original call signs. The radio only plays after pressing the listen button.
function useCallSign() {
  const context = useRef<AudioContext | null>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  useEffect(
    () => () => {
      void context.current?.close();
      context.current = null;
    },
    [],
  );
  function stop() {
    const player = context.current;
    context.current = null;
    if (player) void player.close();
    setPlaying(false);
  }
  async function play(index: number) {
    stop();
    try {
      const player = new AudioContext();
      context.current = player;
      await player.resume();
      if (player !== context.current) return;
      setPlaying(true);
      setError(false);
      const now = player.currentTime;
      riffs[index].forEach((note, i) => {
        const start = now + [0, 0.28, 0.43, 0.8, 0.97, 1.22, 1.51, 1.74][i];
        const oscillator = player.createOscillator(),
          gain = player.createGain();
        oscillator.type = "triangle";
        oscillator.frequency.value = 440 * Math.pow(2, (note - 69) / 12);
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.13, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.47);
        oscillator.connect(gain).connect(player.destination);
        if (i === 7)
          oscillator.onended = () => {
            if (player === context.current) stop();
          };
        oscillator.start(start);
        oscillator.stop(start + 0.5);
      });
    } catch {
      stop();
      setError(true);
    }
  }
  return { playing, error, play, stop };
}

export function Radio({ demo }: DemoProps) {
  const [station, setStation] = useState(1);
  const [song, setSong] = useState("");
  const { playing, play, stop, error } = useCallSign();
  const [label, greeting] = demo.moments[station];
  return (
    <div className="anni patio">
      <header>
        <div className="patio-cover">
          <span className="anni-note">Desde Cali · {demo.names}</span>
          <h2>{demo.title}</h2>
          <p>Veinte años de casados</p>
          <WeddingDate demo={demo} />
          <Jump to="patio-fm">{demo.action} ↓</Jump>
        </div>
        <figure>
          <Print demo={demo} alt="Rita y Óscar bailan salsa en el patio" />
        </figure>
      </header>
      <blockquote>{demo.invitation}</blockquote>
      <section id="patio-fm" tabIndex={-1} aria-label="Emisora del patio">
        <div className="patio-box" data-playing={playing}>
          <div className="patio-speaker" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="patio-tuner">
            <div className="patio-band" aria-hidden="true">
              <span>FM</span>
              <span>88</span>
              <span>96</span>
              <span>104</span>
              <i style={{ left: [26, 52, 84][station] + "%" }} />
            </div>
            <div className="patio-dial">
              <button
                type="button"
                aria-label="Emisora anterior"
                onClick={() => {
                  stop();
                  setStation((station + 2) % 3);
                }}
              >
                −
              </button>
              <i
                aria-hidden="true"
                style={{ rotate: (station - 1) * 95 + "deg" }}
              />
              <button
                type="button"
                aria-label="Emisora siguiente"
                onClick={() => {
                  stop();
                  setStation((station + 1) % 3);
                }}
              >
                +
              </button>
            </div>
          </div>
        </div>
        <article>
          <span className="anni-note">Cambia de frecuencia con − y +</span>
          <div role="status">
            <h3>
              {label} · {stations[station]}
            </h3>
            <p key={station}>{greeting}</p>
          </div>
          <button
            type="button"
            onClick={(event) => {
              if (playing) stop();
              else {
                event.currentTarget
                  .closest(".experience")
                  ?.querySelector("audio")
                  ?.pause();
                void play(station);
              }
            }}
          >
            {playing ? "Detener sintonía" : "Escuchar sintonía"}
          </button>
          {error && (
            <p role="alert">
              No pudimos reproducir la sintonía. Puedes leer la dedicatoria
              arriba.
            </p>
          )}
        </article>
      </section>
      <section id="datos-vitrola" aria-label="Datos del evento" tabIndex={-1}>
        <Venue demo={demo} />
        <div className="patio-gig">
          <h3>En vivo</h3>
          <Program demo={demo} />
          <p>{demo.dress}</p>
          <Countdown demo={demo} />
        </div>
      </section>
      <DemoGallery demo={demo} />
      <section className="patio-dedicate">
        <aside>
          <Print
            demo={demo}
            shot="-detail"
            alt="El radio de madera de la familia"
          />
          <Gifts demo={demo} />
          <label>
            Tu pedido para la pista
            <input
              value={song}
              maxLength={60}
              placeholder="Canción y artista"
              autoComplete="off"
              onChange={(e) => setSong(e.target.value)}
            />
          </label>
          <small>Se agrega al mensaje de ejemplo.</small>
        </aside>
        <DemoConfirmation
          demo={demo}
          detail={
            song.trim()
              ? `Mi canción para la fiesta es «${song.trim()}».`
              : undefined
          }
        />
      </section>
    </div>
  );
}
