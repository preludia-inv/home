import { useState } from "react";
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
import "./bloom.css";

const buds = [
  [73, 139],
  [154, 112],
  [218, 180],
  [256, 83],
  [351, 130],
  [423, 83],
  [500, 131],
  [568, 68],
  [574, 185],
  [475, 221],
  [318, 195],
  [198, 54],
];
function Branch({ amount }: { amount: number }) {
  return (
    <svg className="april-branch" viewBox="0 0 642 300" aria-hidden="true">
      <g fill="none" stroke="#75503d" strokeLinecap="round">
        <path
          d="M-20 297Q110 266 171 207T335 164Q415 158 457 131T632 143"
          strokeWidth="10"
        />
        <path
          d="M110 247Q115 128 198 54M125 167L73 139M151 116L163 116M262 168L256 83M318 163L351 130M310 164L318 195M428 147Q415 125 423 83M439 141L574 185M468 131L475 221M525 124L568 68"
          strokeWidth="5"
        />
      </g>
      {buds.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${i * 22})`}>
          <path
            d="M0 7Q19 6 36 32Q7 31 0 7M-7-3Q-23-1-28-26Q-7-27-7-3"
            fill={i % 2 ? "#577e61" : "#72926d"}
          />
          {i < amount ? (
            <g
              className="april-bloom"
              style={{ animationDelay: (i % 4) * 0.16 + "s" }}
            >
              {[0, 1, 2, 3, 4].map((n) => (
                <g key={n} transform={`rotate(${72 * n})`}>
                  <path
                    d="M0 0Q-27-20-11-34Q-5-39 0-31Q9-43 15-31Q22-15 0 0Z"
                    fill={i % 2 ? "#ffdee7" : "#fffaf2"}
                    stroke="#b95672"
                    strokeWidth="1.2"
                  />
                  <path d="M0 0L3-21" stroke="#e55f84" strokeWidth="2" />
                  <circle cx="3" cy="-17" r="3.5" fill="#ba671d" />
                </g>
              ))}
              <circle r="9" fill="#cf5076" />
            </g>
          ) : (
            <ellipse
              rx="10"
              ry="16"
              fill="#e2879b"
              stroke="#993550"
              strokeWidth="2"
            />
          )}
        </g>
      ))}
    </svg>
  );
}

export function Bloom({ demo }: DemoProps) {
  const [phase, setPhase] = useState(0);
  const [season, letter] = demo.moments[Math.max(phase - 1, 0)];
  const [kept, setKept] = useState(false);
  return (
    <div className="anni april">
      <div className="april-crown">
        <span className="anni-note">Primer aniversario de {demo.names}</span>
        <h2>{demo.title}</h2>
        <Branch amount={phase * 4} />
        <button type="button" onClick={() => setPhase((phase + 1) % 4)}>
          {
            [
              demo.action,
              "Abrir cuatro flores más",
              "Completar el ramo",
              "Volver a los brotes",
            ][phase]
          }
        </button>
        <div role="status">
          {phase === 0
            ? "Abre las flores para leer nuestros recuerdos."
            : `${season} · ${phase * 4} de 12 flores`}
          <blockquote key={phase}>
            {phase ? letter : "Doce flores pequeñas, una por cada mes juntos."}
          </blockquote>
        </div>
      </div>
      <article className="april-letter">
        <figure>
          <Print
            demo={demo}
            alt="Elisa y Mateo en un jardín de árboles florecidos"
          />
          <figcaption>{demo.names}</figcaption>
        </figure>
        <section>
          <WeddingDate demo={demo} /> · Bogotá
          <p>{demo.invitation}</p>
          <Jump to="datos-cerezo">Ven al jardín ↓</Jump>
        </section>
      </article>
      <DemoGallery demo={demo} />
      <section
        className="april-petal"
        id="datos-cerezo"
        tabIndex={-1}
        aria-label="Datos del evento"
      >
        <div>
          <h3>El sábado en familia</h3>
          <Program demo={demo} />
          <p>{demo.dress}</p>
        </div>
        <Venue demo={demo} />
        <aside>
          <Countdown demo={demo} />
          <Gifts demo={demo} />
        </aside>
      </section>
      <footer>
        <aside>
          <Print demo={demo} shot="-detail" alt="El cerezo en flor" />
          <button
            aria-pressed={kept}
            type="button"
            onClick={() => setKept(!kept)}
          >
            {kept ? "Devolver el pétalo" : "Pedir un pétalo para mi carta"}
          </button>
          {kept && <span className="april-loose" aria-hidden="true" />}
        </aside>
        <DemoConfirmation
          demo={demo}
          detail={kept ? "Guárdenme un pétalo en mi carta." : undefined}
        />
      </footer>
    </div>
  );
}
