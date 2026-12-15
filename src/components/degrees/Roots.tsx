import { useState } from "react";
import { Countdown, Jump, type DemoProps } from "../demo-parts";
import { DemoConfirmation } from "../DemoGuestDetails";
import { DemoGallery } from "../DemoGallery";
import { WeddingDate } from "../wedding-parts";
import { Agenda, Portrait, Venue } from "./Details";

function Scales({ demo }: DemoProps) {
  const [left, setLeft] = useState(false);
  const [right, setRight] = useState(false);
  const tilt = (Number(right) - Number(left)) * 12;
  const memory = left && right ? 2 : right ? 1 : left ? 0 : -1;
  return (
    <section className="lex-balance" id="balanza" tabIndex={-1}>
      <h3>El peso de las palabras</h3>
      <p>Coloca las dos palabras que más me enseñaron en los platillos.</p>
      <svg
        viewBox="0 0 400 232"
        aria-hidden="true"
        stroke="currentColor"
        strokeLinejoin="round"
      >
        <path
          d="M120 218H280M141 210H259M174 203Q194 187 194 128V41Q184 22 200 8Q216 22 206 41V128Q206 187 226 203Z"
          fill="currentColor"
          strokeWidth="3"
        />
        <g style={{ transform: "rotate(" + tilt + "deg)" }}>
          <path
            d="M66 75Q129 41 200 45T334 75Q293 38 200 32Q107 38 66 75Z"
            fill="currentColor"
          />
          <circle cx="200" cy="42" r="12" fill="#f8efdb" strokeWidth="6" />
          {[left, right].map((active, i) => (
            <g key={i} transform={"translate(" + (i ? 334 : 66) + " 74)"}>
              <g style={{ transform: "rotate(" + -tilt + "deg)" }}>
                <circle r="5" fill="currentColor" />
                <path fill="none" d="M-55 92L0 0L55 92" strokeWidth="2" />
                <path
                  fill="currentColor"
                  d="M-57 92H57Q30 127 -30 114Q-48 108 -57 92Z"
                />
                {active && (
                  <g className="lex-weight" fill="#f4d390" stroke="#f4d390">
                    <circle cy="52" r="7" />
                    <path d="M-12 59H12L22 90H-22Z" />
                  </g>
                )}
              </g>
            </g>
          ))}
        </g>
      </svg>
      <div className="lex-choices">
        <button
          type="button"
          aria-pressed={left}
          onClick={() => setLeft(!left)}
        >
          Escuchar
        </button>
        <button
          type="button"
          aria-pressed={right}
          onClick={() => setRight(!right)}
        >
          Defender
        </button>
      </div>
      <div role="status">
        {memory !== -1 ? (
          <blockquote key={memory}>
            <strong>{demo.moments[memory][0]}</strong>
            {demo.moments[memory][1]}
          </blockquote>
        ) : (
          <p>¿Con cuál empezarías tú?</p>
        )}
      </div>
    </section>
  );
}

export function Law({ demo }: DemoProps) {
  return (
    <div className="degree-art lex">
      <article className="lex-book">
        <header>
          <div className="lex-insignia" aria-hidden="true">
            GT
          </div>
          <span>Derecho · Bogotá</span>
          <h2>{demo.title}</h2>
          <Portrait demo={demo} />
          <strong>{demo.names}</strong>
          <WeddingDate demo={demo} />
        </header>
        <section className="lex-letter">
          <h3>Para mi testigo de honor</h3>
          <p>{demo.invitation}</p>
          <p>
            Tu apoyo tiene un lugar en cada una de las páginas que vienen.
            Quiero compartir contigo algunos recuerdos de los años de estudio.
          </p>
          <span>Gabriela</span>
          <Jump to="balanza">Abrir mi balanza ↓</Jump>
        </section>
      </article>
      <Scales demo={demo} />
      <div className="lex-act">
        <section
          id="datos-sentencia"
          tabIndex={-1}
          aria-label="Datos del evento"
        >
          <span>Acta de grado · 01</span>
          <h3>Orden del día</h3>
          <WeddingDate demo={demo} />
          <Agenda demo={demo} />
          <Venue demo={demo} />
        </section>
        <aside>
          <Countdown demo={demo} />
          <DemoConfirmation demo={demo} />
        </aside>
      </div>
      <DemoGallery demo={demo} />
    </div>
  );
}

function Sprout({ stage }: { stage: number }) {
  return (
    <svg className="sprout-stage" viewBox="0 0 320 310" aria-hidden="true">
      <path fill="#dae4ba" d="M0 310V160A160 160 0 0 1 320 160V310Z" />
      <circle className="sprout-sun" cx="234" cy="76" r="27" fill="#f9b83e" />
      <path fill="#243f2a" d="M0 214Q79 201 161 217T320 201V310H0Z" />
      <ellipse
        cx="161"
        cy="229"
        rx="13"
        ry="8"
        fill="#d89954"
        transform="rotate(-24 161 229)"
      />
      <g
        stroke="#e4dd98"
        strokeWidth="2.5"
        fill="none"
        className="sprout-path"
        data-grown={stage >= 1}
      >
        <path
          d="M155 231Q164 243 147 256T136 299M153 252Q133 241 105 275M155 248Q203 251 206 288M187 257Q173 253 169 285"
          pathLength="1"
        />
      </g>
      {stage === 1 &&
        [0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            className="sprout-drop"
            d="M0 0v14"
            transform={"translate(" + (108 + i * 23) + " 35)"}
            stroke="#3978a1"
            strokeWidth="4"
            strokeLinecap="round"
            style={{ animationDelay: i * 0.12 + "s" }}
          />
        ))}
      <g className="sprout-path" data-grown={stage >= 2}>
        <path
          d="M165 227Q143 164 167 118T149 59"
          stroke="#386235"
          fill="none"
          strokeWidth="5"
          pathLength="1"
        />
        <g className="sprout-leaves" fill="#437640">
          <path d="M157 181Q77 183 66 122Q119 116 157 181Z" />
          <path d="M158 155Q205 93 252 126Q224 169 158 155Z" fill="#678539" />
          <path d="M169 118Q110 129 99 73Q160 83 169 118Z" />
          <path
            d="M157 181L80 132M158 155L235 129M169 118L111 86"
            stroke="#d8d58b"
            strokeWidth="1.5"
            fill="none"
          />
        </g>
      </g>
      <g transform="translate(149 67)">
        <g className="sprout-flower" data-bloom={stage === 3}>
          {Array.from({ length: 12 }, (_, i) => (
            <ellipse
              key={i}
              cy="-21"
              rx="9"
              ry="22"
              transform={"rotate(" + 30 * i + ")"}
              fill={i % 2 ? "#f18350" : "#b62e1e"}
            />
          ))}
          <circle r="15" fill="#ffc845" />
          <circle r="8" fill="#803411" />
        </g>
      </g>
    </svg>
  );
}

export function Botany({ demo }: DemoProps) {
  const [stage, setStage] = useState(0);
  return (
    <div className="degree-art sprout">
      <header className="sprout-top">
        <div className="sprout-title">
          <span>Cuaderno de campo · Biología</span>
          <h2>{demo.title}</h2>
          <WeddingDate demo={demo} />
        </div>
        <figure>
          <Portrait demo={demo} />
          <figcaption>{demo.names}</figcaption>
        </figure>
        <aside>
          <p>{demo.invitation}</p>
          <Jump to="germinar">Acompañar mi semilla ↓</Jump>
        </aside>
      </header>
      <div className="sprout-clock">
        <span>Faltan</span>
        <Countdown demo={demo} />
      </div>
      <section id="germinar" className="sprout-bed" tabIndex={-1}>
        <Sprout stage={stage} />
        <div>
          <h3>El fríjol de mi ventana</h3>
          <button type="button" onClick={() => setStage((stage + 1) % 4)}>
            {
              [
                "Regar la semilla",
                "Dar luz al tallo",
                "Abrir la flor",
                "Volver a sembrar",
              ][stage]
            }
          </button>
          <div role="status">
            <article key={stage}>
              <strong>
                {stage
                  ? "0" + stage + " · " + demo.moments[stage - 1][0]
                  : "Día cero"}
              </strong>
              <p>
                {stage
                  ? demo.moments[stage - 1][1]
                  : "Una gota de agua, una mañana de sol y un poco de tu tiempo. ¿Me ayudas a cuidarlo?"}
              </p>
            </article>
          </div>
        </div>
      </section>
      <DemoGallery demo={demo} />
      <section
        id="datos-semilla"
        tabIndex={-1}
        aria-label="Datos del evento"
        className="sprout-walk"
      >
        <h3>Nos vemos al aire libre</h3>
        <aside>
          <WeddingDate demo={demo} />
          <Agenda demo={demo} />
        </aside>
        <Venue demo={demo} />
      </section>
      <div className="sprout-friends">
        <Portrait
          demo={demo}
          frame="-story-2"
          alt="La familia de Juan Camilo en su grado"
        />
        <DemoConfirmation demo={demo} />
      </div>
    </div>
  );
}
