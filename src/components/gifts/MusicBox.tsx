import { useId, useRef, useState } from "react";
import { useChimes } from "./useChimes";
import type { CSSProperties } from "react";
import "./music-box.css";

const tracks = [
  {
    title: "Que te sobre la risa",
    note: "Como aquella tarde en que se nos cayó el pastel y terminamos comiendo helado en el andén.",
    tune: [0, 2, 3, 5, 3, 2, 0, 1],
  },
  {
    title: "Que siempre haya baile",
    note: "Incluso un martes, incluso en medias, incluso si la única pista disponible es nuestra cocina.",
    tune: [1, 3, 4, 2, 3, 1, 0, 2],
  },
  {
    title: "Que se cumpla el tuyo",
    note: "Ese que no me quisiste contar en el bus. Cierra los ojos un segundo y pídelo otra vez.",
    tune: [3, 5, 4, 2, 1, 3, 2, 0],
  },
];
const keys = ["Do", "Re", "Mi", "Sol", "La", "Do alto"];
const mane = "#a15036";

function Steed({ coat, seat }: { coat: string; seat: string }) {
  return (
    <g fill={coat} stroke="#74341e" strokeWidth="1.4" strokeLinejoin="round">
      <path
        d="M47 5Q88 -14 86 20Q95 26 104 19Q103 37 83 33Q95 41 96 54Q76 55 70 26Q61 14 45 25"
        fill={mane}
      />
      <path
        d="M-34 3L-60 12L-78 49L-70 51L-47 22L-22 20M39 7L71 26L64 55L55 55L55 34L21 27"
        fill="#ca8c51"
      />
      <path d="M-21 -32Q-2 -5 22 0C46 -9 65 -2 60 20L78 37L90 39L96 50Q63 49 42 25Q18 37 -9 21L-40 12L-68 -1L-88 19L-95 11Q-79 -19 -68 -19L-43 -13Q-47 -32 -58 -40L-72 -28L-89 -36L-75 -62L-76 -79L-66 -69L-61 -80L-55 -69Q-29 -64 -21 -32Z" />
      <path
        fill={mane}
        d="M-64 -67Q-43 -89 -17 -57Q-27 -59 -32 -53Q-13 -52 -6 -42Q-15 -46 -20 -38Q1 -33 10 -14Q-12 -25 -16 -15Q-39 -28 -42 -49Q-48 -67 -64 -67Z"
      />
      <path
        d="M-78 -53L-64 -41L-16 -10M-70 -59Q-54 -34 -72 -29M-34 -19Q-28 -31 -21 -31"
        fill="none"
        stroke={seat}
        strokeWidth="4"
      />
      <circle cx="-70" cy="-57" r="2.6" fill="#2c2018" />
      <path d="M-17 -10Q10 0 36 -5L27 20Q10 25 -8 14Z" fill={seat} />
      <path
        d="M-14 -5Q10 4 32 0L25 15Q10 22 -5 10Z"
        fill="none"
        stroke="#ffc55c"
        strokeWidth="2.5"
      />
      <path
        d="M-62 -26Q-37 15 2 -7M-30 -27L-43 -18L-25 8L-12 -4"
        fill="none"
        stroke="#69323a"
        strokeWidth="2"
      />
      <path
        d="M-95 11L-88 19L-98 26L-101 20ZM-78 49L-70 51L-74 58L-86 55ZM55 55H65V64H54ZM90 39L96 50H104L98 39Z"
        fill="#742a36"
      />
      <circle cx="12" cy="8" r="5" fill="#f9c97a" />
    </g>
  );
}

function MirrorHorses({ prefix, rear }: { prefix: string; rear: boolean }) {
  return (
    <g className={rear ? "calliope-back" : "calliope-front"}>
      {[-1, 1, -1, 1].map((direction, i) => (
        <g
          key={i}
          transform={`translate(${342 + direction * 112} ${i < 2 ? 338 : 309})`}
          opacity={i >= 2 === rear ? 1 : 0}
          className="calliope-orbit"
          style={{ "--offset": 0.1 - i * 2.5 + "s" } as CSSProperties}
        >
          <path d="M-5 -136H5V123H-5Z" fill={`url(#${prefix}-gold)`} />
          <path
            d="M-4 -109L4 -101M-4 -85L4 -77M-4 77L4 85M-4 101L4 109"
            fill="none"
            stroke="#973528"
            strokeWidth="3"
          />
          <g className="calliope-steed">
            <use href={`#${prefix}-horse-${i % 2}`} />
          </g>
        </g>
      ))}
    </g>
  );
}

export function Carousel({ turns }: { turns: number }) {
  const id = useId();
  const gold = `url(#${id}-gold)`,
    wine = `url(#${id}-wine)`;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 800 600"
      className="calliope-art"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id + "-gold"}>
          <stop stopColor="#965123" />
          <stop offset=".12" stopColor="#ffcb77" />
          <stop offset=".45" stopColor="#fff1bb" />
          <stop offset=".7" stopColor="#eba14c" />
          <stop offset=".93" stopColor="#f9cf88" />
          <stop offset="1" stopColor="#96411f" />
        </linearGradient>
        <linearGradient id={id + "-wine"}>
          <stop stopColor="#6f141e" />
          <stop offset=".25" stopColor="#e74e31" />
          <stop offset=".65" stopColor="#be2922" />
          <stop offset=".98" stopColor="#6c131e" />
        </linearGradient>
        <radialGradient id={id + "-halo"} cx=".42" cy=".48" r=".6">
          <stop stopColor="#db6344" />
          <stop offset=".72" stopColor="#8d222d" />
          <stop offset="1" stopColor="#591626" />
        </radialGradient>
        <g id={id + "-horse-0"}>
          <Steed seat="#b3282b" coat="#fff3cc" />
        </g>
        <g id={id + "-horse-1"}>
          <Steed seat="#206153" coat="#ffdfaa" />
        </g>
        <g id={id + "-spark"}>
          <path
            d="M0 -13Q2 -2 9 0Q2 2 0 13Q-2 2 -9 0Q-2 -2 0 -13Z"
            fill="#ffe9a3"
          />
        </g>
      </defs>
      <path d="M0 0H800V600H0Z" fill={`url(#${id}-halo)`} />
      <g stroke="#ffcb74" fill="none" opacity=".38">
        <path
          d="M58 495V306a284 284 0 0 1 568 0V380M48 460V306a294 294 0 0 1 588 0V385"
          strokeDasharray="2 7"
          strokeWidth="2"
        />
        {Array.from({ length: 23 }, (_, n) => (
          <path
            key={n}
            transform={`rotate(${n * 15} 342 301)`}
            d="M342 144V23"
            opacity=".5"
          />
        ))}
      </g>
      {Array.from({ length: 52 }, (_, n) => (
        <circle
          key={n}
          cx={25 + ((n * 97) % 742)}
          cy={21 + ((n * 137) % 564)}
          r={1 + (n % 2)}
          fill="#ffdb92"
          opacity=".6"
        />
      ))}
      {[
        [112, 171],
        [63, 357],
        [547, 114],
        [613, 256],
        [681, 345],
        [678, 131],
        [718, 246],
        [91, 488],
        [495, 569],
      ].map(([x, y]) => (
        <use
          key={x}
          href={"#" + id + "-spark"}
          x={x}
          y={y}
          className="calliope-spark"
          style={{ animationDelay: (-y % 9) * 0.56 + "s" }}
        />
      ))}
      <ellipse cx="361" cy="528" rx="273" ry="31" fill="#491122" opacity=".5" />
      <path d="M156 484V519Q342 580 528 519V484Z" fill={wine} />
      <path d="M144 488Q342 558 540 488V507Q342 578 144 507Z" fill={gold} />
      <path d="M527 441H676V463H527Z" fill={gold} />
      <g key={turns} className={turns ? "calliope-winding" : ""}>
        <path
          d="M656 455C611 441 626 381 667 391C707 401 690 439 672 452C710 479 697 517 664 517C622 517 615 465 656 455Z"
          fill="none"
          stroke="#6d271c"
          strokeWidth="23"
        />
        <path
          d="M656 455C611 441 626 381 667 391C707 401 690 439 672 452C710 479 697 517 664 517C622 517 615 465 656 455Z"
          fill="none"
          stroke={gold}
          strokeWidth="17"
        />
        <circle cx="661" cy="453" r="19" fill={gold} />
        <circle cx="661" cy="453" r="10" fill="#b13a28" />
      </g>
      <path
        d="M122 423V482C183 536 504 536 562 482V423Z"
        fill={wine}
        stroke="#732024"
        strokeWidth="2"
      />
      <ellipse
        cx="342"
        cy="423"
        rx="220"
        ry="43"
        fill="#953e28"
        stroke={gold}
        strokeWidth="11"
      />
      <ellipse
        cx="342"
        cy="423"
        rx="188"
        ry="29"
        fill="#c37748"
        stroke="#f4b967"
        strokeWidth="2"
      />
      <MirrorHorses prefix={id} rear />
      <path d="M303 201H381V408Q342 429 303 408Z" fill={wine} />
      <path d="M321 214H363V405H321Z" fill={gold} />
      <g fill={gold}>
        {[213, 227, 382, 399].map((y) => (
          <rect key={y} x="287" y={y} width="110" height="13" rx="8" />
        ))}
        <path d="M292 238L306 275H378L392 238M292 380L306 348H378L392 380" />
      </g>
      <MirrorHorses prefix={id} rear={false} />
      <path
        d="M122 422C183 476 504 476 562 422V482C504 536 183 536 122 482Z"
        fill={wine}
      />
      <path
        d="M122 422C183 476 504 476 562 422M122 482C183 536 504 536 562 482"
        stroke={gold}
        strokeWidth="10"
        fill="none"
      />
      {Array.from({ length: 11 }, (_, i) => (
        <g
          key={i}
          transform={`translate(${142 + i * 40} ${491 - (i - 5) ** 2 * 1.15})`}
        >
          <circle r="12.5" fill="#892229" stroke="#ffd488" strokeWidth="2" />
          <use href={"#" + id + "-spark"} transform="scale(.72)" />
        </g>
      ))}
      <ellipse cx="342" cy="204" rx="225" ry="37" fill="#67201f" />
      <path
        d="M116 177Q280 135 342 73Q406 135 568 177V212Q342 260 116 212Z"
        fill={wine}
        stroke="#623116"
        strokeWidth="3"
      />
      {[-2, -1, 0, 1, 2].map((n) => (
        <path
          key={n}
          d={`M342 76Q${342 + n * 41} 130 ${316 + n * 88} ${205 - n * n * 5}h52Q${342 + n * 41} 132 342 76`}
          fill="#ffedc3"
        />
      ))}
      <path
        d="M116 180Q342 228 568 180V210Q342 264 116 210Z"
        fill={gold}
        stroke="#ba5929"
        strokeWidth="2"
      />
      {Array.from({ length: 9 }, (_, i) => (
        <g
          key={i}
          transform={`translate(${142 + i * 50} ${228 - (i - 4) ** 2 * 1.39})`}
        >
          <path
            d="M-25 0Q0 50 25 0"
            stroke="#f3b856"
            strokeWidth="4"
            fill={i % 2 ? "#fff0ca" : "#c52d24"}
          />
          <circle
            r="6"
            cy="-10"
            fill={turns ? "#fffac6" : "#c15b36"}
            stroke="#a96424"
            strokeWidth="2"
          />
        </g>
      ))}
      <path d="M342 86V35" stroke={gold} strokeWidth="6" />
      <path
        d="M345 33Q387 23 401 41L388 45L393 57Q367 47 345 55Z"
        fill="#ffcd6b"
      />
      <circle cx="342" cy="75" r="14" fill={gold} />
      {turns === 3 && (
        <g className="calliope-sparks">
          {Array.from({ length: 26 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 13.85} 342 310)`}>
              <use href={"#" + id + "-spark"} x="342" y={24 + 12 * (i % 4)} />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

export function MusicBox() {
  const [turns, setTurns] = useState(0);
  const [sound, setSound] = useState(false);
  const [coda, setCoda] = useState<number[]>([]);
  const chimes = useChimes();
  const started = turns > 0;
  const finished = turns === 3;
  const wish = tracks[turns - 1];
  const score = useRef<HTMLDivElement>(null);
  function wind() {
    const next = finished ? 0 : turns + 1;
    setTurns(next);
    if (next === 3)
      requestAnimationFrame(() =>
        score.current?.scrollIntoView({ block: "nearest" }),
      );
    if (!next) {
      chimes.stop();
      setCoda([]);
    } else if (sound) chimes.play(tracks[next - 1].tune);
  }
  return (
    <section
      className="calliope"
      data-turn={turns}
      data-playing={chimes.playing}
    >
      <div className="calliope-stage">
        <header>
          <span>Para Inés · En tu cumpleaños</span>
          <h1>
            Una vuelta <em>al sol</em>
          </h1>
        </header>
        <div className="calliope-machine">
          <button
            type="button"
            className="calliope-toy"
            aria-label={
              finished
                ? "Reproducir la melodía completa"
                : "Girar la llave de la caja"
            }
            onClick={() => {
              if (!finished) return wind();
              setSound(true);
              chimes.play(tracks.flatMap((t) => t.tune));
            }}
          >
            <Carousel turns={turns} />
          </button>
          <div className="calliope-tools">
            <button type="button" className="calliope-wind" onClick={wind}>
              <span aria-hidden="true">⟳</span>
              {finished ? "Volver al principio" : "Dar cuerda"}
            </button>
            <button
              type="button"
              className="calliope-audio"
              aria-pressed={sound}
              onClick={() => {
                if (sound) chimes.stop();
                else chimes.play(started ? wish.tune : [0, 2, 4]);
                setSound(!sound);
              }}
            >
              <span aria-hidden="true">♫</span>{" "}
              {sound ? "Silenciar" : "Activar música"}
            </button>
          </div>
        </div>
        <div className="calliope-strip" ref={score}>
          <div className="calliope-perfs" aria-hidden="true">
            {tracks.map((w, i) => (
              <i key={w.title} data-done={i < turns}>
                {i < turns ? "✦" : "0" + (i + 1)}
              </i>
            ))}
          </div>
          <div aria-live="polite" aria-atomic="true">
            <article key={turns}>
              <small>
                {started
                  ? "Deseo " + turns + " de 3"
                  : "Una cajita con tres deseos"}
              </small>
              <h2>{wish?.title ?? "Dale cuerda, Inés"}</h2>
              <p>
                {wish?.note ??
                  "Guardé un deseo en cada vuelta de este carrusel. Activa la música para escuchar la melodía que compuse para ti."}
              </p>
            </article>
          </div>
          {finished && (
            <div className="calliope-score">
              <svg
                className="calliope-cherries"
                viewBox="0 0 128 101"
                aria-hidden="true"
              >
                <path
                  d="M32 74Q58 46 61 9Q67 42 96 69"
                  stroke="#4e6432"
                  fill="none"
                  strokeWidth="4"
                />
                <path
                  d="M59 14Q41-8 12 26Q41 36 59 14M62 11Q84-9 101 14Q79 25 62 11"
                  fill="#78833d"
                />
                {[31, 95].map((x) => (
                  <g key={x} transform={"translate(" + x + " 74)"}>
                    <circle r="23" fill="#ab2532" />
                    <path
                      d="M-13-6Q-9-14-4-13"
                      stroke="#ffcbb4"
                      strokeWidth="6"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </g>
                ))}
              </svg>
              <p>
                Todavía me dejas la cereza de tu porción. Hoy te guardé las dos.
                Toca las teclas y terminemos juntas la canción.
                <em>Feliz cumpleaños, hermanita.</em>Tu hermana, Lara
              </p>
              <button
                type="button"
                className="calliope-listen"
                onClick={() => {
                  if (chimes.playing) chimes.stop();
                  else {
                    setSound(true);
                    chimes.play(tracks.flatMap((t) => t.tune));
                  }
                }}
              >
                {chimes.playing
                  ? "Detener la música"
                  : "Escuchar la canción completa"}
              </button>
              <div role="group" aria-label="Prueba las notas de la cajita">
                {keys.map((label, i) => (
                  <button
                    type="button"
                    key={label}
                    aria-label={"Tocar " + label}
                    data-sounding={chimes.current === i}
                    onClick={() => {
                      setSound(true);
                      setCoda((previous) => [...previous, i].slice(-12));
                      chimes.play([i]);
                    }}
                  >
                    {label === "Do alto" ? "Do′" : label}
                  </button>
                ))}
              </div>
              <small>Toca hasta 12 notas para crear tu final</small>
              {coda.length > 0 && (
                <section className="calliope-coda">
                  <p aria-live="polite">
                    {coda.map((n) => (n === 5 ? "Do′" : keys[n])).join(" · ")}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSound(true);
                      chimes.play([...tracks[2].tune, ...coda]);
                    }}
                  >
                    Oír nuestro final ♫
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCoda([]);
                      chimes.stop();
                    }}
                  >
                    Borrar mis notas
                  </button>
                </section>
              )}
            </div>
          )}
          {chimes.failed && (
            <p role="status">
              No pudimos reproducir el sonido. Puedes volver a intentarlo o
              continuar en silencio.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
