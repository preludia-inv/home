import { useState } from "react";
import { Eyes, Heart } from "./LittleThings";
import "./kite.css";

const papers = [
  ["Mango", "#fda625", "#d85823"],
  ["Laguna", "#47b6ae", "#057575"],
  ["Guayaba", "#ee6375", "#a4354b"],
];
const tails = [
  ["Azul", "#226496"],
  ["Roja", "#d85234"],
  ["Morada", "#795693"],
];
const letters = [
  "¿Te acuerdas del agosto en que se rompió nuestra cometa? Nos prometiste otra, aunque faltaban dos semanas para que te pagaran.",
  "Te levantaste temprano, recortaste el periódico y nos dejaste escoger los colores. Ese día fuiste nuestro héroe.",
  "Te vimos correr más que a nadie por el potrero. Hoy nos toca a nosotros sostener el hilo.",
  "Abre la puerta, papá. Estamos abajo con una cometa de verdad, dos panes de queso y toda la tarde para ti. Te queremos. Tus mellos, Oli y Dani.",
];
export function Flight({
  paper = 0,
  tail = 0,
  height = 3,
}: {
  paper?: number;
  tail?: number;
  height?: number;
}) {
  return (
    <svg className="keepsake-art" viewBox="0 0 800 600" aria-hidden="true">
      <rect width="800" height="600" fill="#9cd9ee" />
      <circle cx="151" cy="123" r="76" fill="#fef4a6" />
      {[
        [116, 192],
        [600, 245],
        [575, 85],
      ].map(([x, y], i) => (
        <g
          key={x}
          transform={
            "translate(" + x + " " + y + ") scale(" + (1 - i * 0.18) + ")"
          }
        >
          <path
            className="kite-cloud"
            style={{ animationDelay: -i * 4 + "s" }}
            d="M-80 16q-20-38 30-44c8-68 97-68 100-13q42-18 61 27q52-16 59 30Z"
            fill="#fffcf1"
          />
        </g>
      ))}
      <path
        d="M0 445Q126 338 278 444T577 450Q684 381 800 396V600H0"
        fill="#5d9d87"
      />
      {Array.from({ length: 10 }, (_, i) => (
        <g
          key={i}
          transform={
            "translate(" + i * 89 + " " + (435 + ((i * 47) % 63)) + ")"
          }
        >
          <rect width="60" height="70" fill={i % 2 ? "#f5d894" : "#ffe9c6"} />
          <path d="M-8 0L28-26L68 0Z" fill={i % 3 ? "#b54c33" : "#3a5661"} />
          <path d="M9 13H21V27H9ZM34 13H46V27H34Z" fill="#5c6c79" />
        </g>
      ))}
      <path d="M0 562Q120 462 364 509T800 448V600H0" fill="#409477" />
      <path d="M0 555Q212 490 386 549T800 516V600H0" fill="#a6bd56" />
      <path
        className="kite-thread"
        fill="none"
        strokeWidth="3"
        stroke="#354c39"
        d={
          "M153 600Q390 494 " + (423 + height * 15) + " " + (322 - height * 42)
        }
      />
      <g
        style={{
          transform:
            "translate(" +
            (423 + height * 15) +
            "px," +
            (322 - height * 42) +
            "px)",
        }}
        className="kite-rise"
      >
        <g className="kite-float">
          <g transform="rotate(19)">
            <path
              d="M0 -152L136 -21L0 172L-136 -21Z"
              fill="#fff3c0"
              stroke="#57371d"
              strokeWidth="6"
            />
            {paper >= 0 && (
              <g key={"paper-" + paper} className="gift-pop">
                <path
                  d="M0 -148L131 -21H0ZM-131 -21H0V167Z"
                  fill={papers[paper][1]}
                />
                <path
                  d="M0 -148L-131 -21H0ZM131 -21H0V167Z"
                  fill={papers[paper][2]}
                />
              </g>
            )}
            <path
              d="M0 -149V168M-130 -21H130"
              stroke="#683222"
              strokeWidth="4"
            />
            <g transform="translate(0 -15) scale(1.5)">
              <circle r="53" fill="#ffecac" />
              <Eyes smile={height > 1} />
            </g>
            {tail >= 0 && (
              <g
                className="kite-unfurl"
                style={{ transform: "scaleY(" + (0.52 + height * 0.16) + ")" }}
              >
                <g key={"tail-" + tail} className="kite-tail">
                  <path
                    d="M0 165C74 232 -65 250 36 352"
                    stroke={tails[tail][1]}
                    strokeWidth="8"
                    fill="none"
                  />
                  {[
                    [14, 191, 56],
                    [-3, 246, 12],
                    [2, 306, -23],
                  ].map(([x, y, a]) => (
                    <g
                      key={x}
                      transform={
                        "translate(" + x + " " + y + ") rotate(" + a + ")"
                      }
                    >
                      <path
                        d="M-34-17L34 17V-17L-34 17Z"
                        fill={tails[tail][1]}
                      />
                      <circle r="6" fill="#fff3c0" />
                    </g>
                  ))}
                </g>
              </g>
            )}
          </g>
        </g>
      </g>
      {height === 3 &&
        [
          [221, 307],
          [668, 127],
          [593, 354],
        ].map(([x, y], i) => (
          <g
            key={x}
            transform={
              "translate(" + x + " " + y + ") scale(" + (1 - i * 0.16) + ")"
            }
          >
            <g className="gift-heart">
              <Heart color="#de524b" />
            </g>
          </g>
        ))}
    </svg>
  );
}
export function Kite() {
  const [paper, choose] = useState(-1),
    [tail, tie] = useState(-1),
    [height, rise] = useState(0);
  function reset() {
    choose(-1);
    tie(-1);
    rise(0);
  }
  return (
    <section className="keepsake kite">
      <div className="kite-canvas">
        <header>
          <small>Oli + Dani ♡ Para papá</small>
          <h1>Más alto, papá</h1>
        </header>
        <div className="kite-outside">
          <Flight height={height} paper={paper} tail={tail} />
        </div>
        <div className="kite-kit">
          <h2>
            {height === 3 ? "Un secreto a dos voces" : "Taller de cometas"}
          </h2>
          <div aria-live="polite">
            <p key={height}>{letters[height]}</p>
          </div>
          {height === 0 && (
            <div className="kite-swatches">
              <div>
                <strong>1. Papel</strong>
                {papers.map(([label, ink], i) => (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={paper === i}
                    onClick={() => choose(i)}
                  >
                    <i style={{ background: ink }} />
                    {label}
                  </button>
                ))}
              </div>
              <div>
                <strong>2. Cola</strong>
                {tails.map(([label, ink], i) => (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={tail === i}
                    onClick={() => tie(i)}
                  >
                    <i style={{ background: ink }} />
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}
          <button
            type="button"
            className="kite-launch"
            disabled={paper < 0 || tail < 0}
            onClick={() => (height === 3 ? reset() : rise(height + 1))}
          >
            {
              [
                "Lanzar la cometa ↑",
                "Soltar más hilo ↑",
                "Alcanzar la nube ↑",
                "Armar otra cometa ↺",
              ][height]
            }
          </button>
        </div>
      </div>
    </section>
  );
}
