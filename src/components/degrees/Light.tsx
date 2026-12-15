import { useRef, useState } from "react";
import { Countdown, Jump, type DemoProps } from "../demo-parts";
import { DemoConfirmation } from "../DemoGuestDetails";
import { DemoGallery } from "../DemoGallery";
import { WeddingDate } from "../wedding-parts";
import { Agenda, Portrait, Venue } from "./Details";

const inks = [
  ["Carmín", "#c93237"],
  ["Cobalto", "#2553ac"],
  ["Jade", "#166a56"],
];

export function Printmaking({ demo }: DemoProps) {
  const [color, setColor] = useState(0);
  const [layer, setLayer] = useState(0);
  const paper = useRef<SVGSVGElement>(null);
  function download() {
    if (!paper.current || layer !== 2) return;
    const file = new Blob(
      [new XMLSerializer().serializeToString(paper.current)],
      { type: "image/svg+xml;charset=utf-8" },
    );
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "Estampa-de-Valentina.svg";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }
  return (
    <div className="degree-art silk">
      <header className="silk-poster">
        <div>
          <span>Ilustración · Edición de grado</span>
          <WeddingDate demo={demo} />
        </div>
        <h2>{demo.title}</h2>
        <figure>
          <Portrait demo={demo} />
          <figcaption>{demo.names}</figcaption>
        </figure>
        <section>
          <p>{demo.invitation}</p>
          <Jump to="taller-tinta">Entrar al taller ↘</Jump>
        </section>
      </header>
      <section
        aria-label="Serigrafía"
        id="taller-tinta"
        tabIndex={-1}
        className="silk-shop"
      >
        <div className="silk-press">
          <svg
            ref={paper}
            viewBox="0 0 320 380"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label={
              [
                "Papel de dibujo",
                "Sol de tinta dorada",
                "Gato entre los rayos del sol",
              ][layer]
            }
          >
            <rect fill="#fffaec" width="320" height="380" />
            <rect
              x="12"
              y="12"
              width="296"
              height="356"
              fill="none"
              stroke="#263323"
            />
            {layer >= 1 && (
              <g className="silk-pass" fill="#ffbb25">
                <circle cx="160" cy="144" r="63" />
                {Array.from({ length: 24 }, (_, i) => (
                  <path
                    key={i}
                    transform={"rotate(" + i * 15 + " 160 144)"}
                    d="M156 72L160 24L165 72Z"
                  />
                ))}
                <ellipse cx="160" cy="300" rx="103" ry="14" />
              </g>
            )}
            {layer === 2 && (
              <g className="silk-pass" fill={inks[color][1]}>
                <path d="M122 195Q72 214 86 303H220Q226 234 179 198L184 169L168 182Q147 175 131 183L113 165Z" />
                <path
                  d="M193 291Q266 312 251 236T267 188"
                  stroke={inks[color][1]}
                  strokeLinecap="round"
                  strokeWidth="15"
                  fill="none"
                />
                <g
                  stroke="#fffaec"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                >
                  <path d="M130 194Q136 202 140 194M158 194Q163 201 168 194M147 203L150 205L154 203M136 210L118 207M165 210L180 207M136 214L120 217M164 214L179 217M134 254L130 302M168 252L171 302" />
                </g>
              </g>
            )}
            <text
              x="160"
              y="343"
              textAnchor="middle"
              fontFamily="Georgia,serif"
              fontSize="14"
              fill="#20231e"
            >
              Valentina Ruiz · 2028 · 1/1
            </text>
          </svg>
          {layer > 0 && (
            <i
              key={layer}
              aria-hidden="true"
              style={{
                backgroundColor: layer === 1 ? "#ffbb25" : inks[color][1],
              }}
            />
          )}
        </div>
        <aside>
          <h3>El gato solar</h3>
          <p>
            Primero el sol dorado. Después, el gato en el tono que tú elijas.
          </p>
          <nav aria-label="Color de la estampa">
            {inks.map(([name, hex], i) => (
              <button
                type="button"
                key={hex}
                aria-pressed={i === color}
                onClick={() => {
                  setColor(i);
                  if (layer === 2) setLayer(1);
                }}
              >
                <i style={{ backgroundColor: hex }} aria-hidden="true" />
                {name}
              </button>
            ))}
          </nav>
          <button
            type="button"
            className="silk-draw"
            onClick={() => setLayer((layer + 1) % 3)}
          >
            {
              ["Estampar el sol", "Imprimir el gato", "Volver a imprimir"][
                layer
              ]
            }
          </button>
          {layer === 2 && (
            <button type="button" onClick={download}>
              Guardar estampa ↓
            </button>
          )}
          <div role="status">
            <strong>{demo.moments[layer][0]}</strong>
            <p>{demo.moments[layer][1]}</p>
          </div>
        </aside>
      </section>
      <section
        className="silk-dates"
        id="datos-tinta"
        tabIndex={-1}
        aria-label="Datos del evento"
      >
        <h3>Taller abierto</h3>
        <Venue demo={demo} />
        <div>
          <WeddingDate demo={demo} />
          <Agenda demo={demo} />
          <Countdown demo={demo} />
        </div>
      </section>
      <div className="silk-sign">
        <DemoConfirmation demo={demo} />
        <div aria-hidden="true">✷</div>
      </div>
      <DemoGallery demo={demo} />
    </div>
  );
}

const spectrum = [
  "#ff7566",
  "#ff9556",
  "#ffbc4c",
  "#ffdf84",
  "#95edac",
  "#8dd7ff",
  "#839dfd",
];
export function Prism({ demo }: DemoProps) {
  const [angle, setAngle] = useState(42);
  const band = angle < 33 ? 0 : angle < 54 ? 1 : 2;
  return (
    <div className="degree-art refraction">
      <header className="refr-dome">
        <div className="refr-beam" aria-hidden="true">
          {spectrum.map((shade) => (
            <i key={shade} style={{ backgroundColor: shade }} />
          ))}
        </div>
        <span>Física / Grado en el planetario</span>
        <h2>{demo.title}</h2>
        <strong>{demo.names}</strong>
        <WeddingDate demo={demo} />
      </header>
      <article className="refr-note">
        <figure>
          <Portrait demo={demo} />
          <figcaption>Bogotá · 2028</figcaption>
        </figure>
        <div>
          <p>{demo.invitation}</p>
          <Jump to="prisma">Ver el espectro ↓</Jump>
        </div>
      </article>
      <section className="refr-lab" id="prisma" tabIndex={-1}>
        <h3>Una estrella en el bolsillo</h3>
        <p>
          Gira el prisma de esta ilustración hasta que otro color cruce el
          visor.
        </p>
        <svg viewBox="0 0 360 200" aria-hidden="true">
          <path
            d="M11 120H139L212 111"
            stroke="#fff"
            fill="none"
            strokeWidth="3"
          />
          <polygon
            points="115,155 180,43 245,155"
            fill="#cee6ff31"
            stroke="#e6eaff"
            strokeWidth="1.4"
            style={{
              transformOrigin: "180px 119px",
              transform: "rotate(" + (angle - 42) * 0.55 + "deg)",
            }}
          />
          <path
            d="M180 115L245 155M180 115L115 155M180 115V43"
            stroke="#e6eaff"
            strokeWidth=".55"
            fill="none"
            style={{
              transformOrigin: "180px 119px",
              transform: "rotate(" + (angle - 42) * 0.55 + "deg)",
            }}
          />
          <g
            style={{
              transformOrigin: "212px 111px",
              transform: "skewY(" + (42 - angle) * 0.55 + "deg)",
            }}
          >
            {spectrum.map((shade, i) => (
              <path
                key={shade}
                d={"M212 111L340 " + (69 + i * 11) + "l0 12Z"}
                fill={shade}
                opacity=".85"
              />
            ))}
          </g>
          <path
            d="M330 100H349V116H330"
            fill="none"
            stroke="white"
            strokeWidth="2"
          />
          <circle cx="13" cy="120" r="7" fill="#fff" />
        </svg>
        <label>
          Giro del prisma <output>{angle}°</output>
          <input
            type="range"
            min="14"
            max="70"
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            aria-label="Giro del prisma"
          />
        </label>
        <nav>
          {[
            ["Rojo", 18],
            ["Dorado", 42],
            ["Azul", 67],
          ].map(([name, a], i) => (
            <button
              type="button"
              key={name}
              aria-pressed={band === i}
              onClick={() => setAngle(Number(a))}
            >
              {name}
            </button>
          ))}
        </nav>
        <div role="status">
          <blockquote key={band}>
            <strong>{demo.moments[band][0]}</strong>
            <p>{demo.moments[band][1]}</p>
          </blockquote>
        </div>
      </section>
      <div className="refr-time">
        <Countdown demo={demo} />
      </div>
      <DemoGallery demo={demo} />
      <div className="refr-finish">
        <section id="datos-cosmos" tabIndex={-1} aria-label="Datos del evento">
          <h3>Una noche bajo la cúpula</h3>
          <WeddingDate demo={demo} />
          <Agenda demo={demo} />
          <Venue demo={demo} />
        </section>
        <DemoConfirmation demo={demo} />
      </div>
    </div>
  );
}
