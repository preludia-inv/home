import { useState } from "react";
import { Eyes, Heart } from "./LittleThings";
import "./chocolate.css";

const recipe = [
  [
    "Partir la pastilla",
    "Una receta tuya",
    "Mami, hoy te invito yo. Saqué la taza con la orejita torcida, esa que me ayudaste a pintar cuando tenía seis años.",
  ],
  [
    "Servir la leche",
    "Un cuadrito a escondidas",
    "¿Creías que no me daba cuenta? Cada domingo me dejabas una esquinita de chocolate en el bolsillo del delantal.",
  ],
  [
    "Batir la espuma",
    "Tu truco secreto",
    "Primero la leche, después tres vueltas de molinillo. Una por cada peca que tengo en la nariz, decías.",
  ],
  [
    "Batir la espuma",
    "Una por las mañanas",
    "Por cada madrugada que me esperaste despierta hasta que oíste la llave en la puerta.",
  ],
  [
    "Batir la espuma",
    "Otra por las tardes",
    "Por el día que te subiste a la patineta para demostrarme que daba risa caerse.",
  ],
  [
    "Destapar la sorpresa",
    "Y la última por ti",
    "Para que hoy te quedes en la cama cinco minuticos más. Acércate, hay algo entre las burbujas.",
  ],
  [
    "Preparar otro chocolate",
    "Vale por doce domingos",
    "Este mes y los dos que siguen, yo llevo el desayuno. Tú pones esa risa que hace bailar el mantel. Te quiero hasta la última gotica. Tu hija, Malú.",
  ],
];
export function Cup({ step = 6 }: { step?: number }) {
  return (
    <svg className="keepsake-art" viewBox="0 0 800 600" aria-hidden="true">
      <rect width="800" height="600" fill="#fbdda3" />
      <circle cx="388" cy="280" r="252" fill="#ffefc6" />
      <ellipse cx="390" cy="485" rx="267" ry="71" fill="#c4814e" />
      <ellipse
        cx="390"
        cy="470"
        rx="270"
        ry="69"
        fill="#fff1c9"
        stroke="#b55d3d"
        strokeWidth="10"
      />
      <ellipse cx="390" cy="469" rx="221" ry="47" fill="#de9661" />
      <ellipse
        cx="572"
        cy="302"
        rx="83"
        ry="85"
        fill="none"
        stroke="#ae462f"
        strokeWidth="40"
      />
      <ellipse
        cx="572"
        cy="302"
        rx="83"
        ry="85"
        fill="none"
        stroke="#f17c50"
        strokeWidth="21"
      />
      <path
        d="M183 223Q199 438 290 468Q386 500 475 468Q563 430 579 223"
        fill="#a3442d"
      />
      <path
        d="M183 223Q199 438 290 460Q370 476 437 451Q510 404 525 223"
        fill="#d65c37"
      />
      <path
        d="M224 304Q241 409 294 424"
        stroke="#ffa468"
        strokeWidth="15"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M200 284Q375 375 566 282M250 433Q374 495 515 429"
        stroke="#ffd78e"
        strokeDasharray="4 12"
        strokeWidth="7"
        fill="none"
      />
      <g transform="translate(385 381) scale(1.94)">
        <Eyes ink="#471c1c" smile={step >= 5} />
      </g>
      <ellipse
        cx="381"
        cy="223"
        rx="197"
        ry="75"
        fill="#782e1d"
        stroke="#ffb96e"
        strokeWidth="13"
      />
      {step >= 2 && (
        <ellipse
          className="choco-milk"
          cx="381"
          cy="232"
          rx="177"
          ry="55"
          fill="#a85e38"
        />
      )}
      {step === 2 && (
        <path
          className="choco-pour"
          d="M546 -24 Q496 40 512 137 Q519 190 492 240"
          fill="none"
          stroke="#fff5dc"
          strokeWidth="21"
          strokeLinecap="round"
          pathLength="1"
        />
      )}
      {step < 2 && (
        <g transform="translate(364 111) rotate(-16)">
          <g className={step ? "choco-break" : "gift-heart"}>
            {Array.from({ length: 6 }, (_, i) => (
              <g
                key={i}
                className="choco-square"
                transform={
                  "translate(" +
                  (-78 + 52 * (i % 3)) +
                  " " +
                  (-49 + 51 * Math.floor(i / 3)) +
                  ")"
                }
              >
                <rect width="53" height="53" fill="#59291f" />
                <rect width="45" height="43" rx="4" fill="#9e5430" />
                <path
                  d="M4 40V4H40"
                  stroke="#cb7446"
                  strokeWidth="5"
                  fill="none"
                />
                <g transform="translate(24 24) scale(.44)">
                  <Heart color="#f4bc72" />
                </g>
              </g>
            ))}
          </g>
        </g>
      )}
      {step >= 2 && step < 6 && (
        <g key={step} className="choco-stir">
          <path
            d="M376 243L439 44"
            stroke="#754425"
            strokeWidth="19"
            strokeLinecap="round"
          />
          <path
            d="M378 223L436 43"
            stroke="#e39b4d"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </g>
      )}
      {Array.from({ length: Math.max(0, step - 2) * 10 }, (_, i) => (
        <g
          key={i}
          transform={
            "translate(" +
            (251 + ((i * 97) % 261)) +
            " " +
            (217 + ((i * 39) % 46)) +
            ")"
          }
        >
          <circle
            className="gift-pop"
            r={9 + (i % 5) * 4}
            fill={i % 3 ? "#f6cb93" : "#fff5d1"}
          />
        </g>
      ))}
      {step >= 3 &&
        [0, 1, 2].map((i) => (
          <path
            key={i}
            className="choco-steam"
            d={"M" + (255 + i * 115) + " 184q40-42 0-77q-32-29 4-63"}
            stroke="#fff"
            strokeWidth="13"
            fill="none"
            style={{ animationDelay: -i * 0.45 + "s" }}
            strokeLinecap="round"
          />
        ))}
      {step === 6 && (
        <g transform="translate(384 119) scale(2.6)">
          <g className="gift-heart">
            <Heart color="#b03529" />
            <g transform="scale(.4)">
              <Eyes smile ink="#ffeac9" />
            </g>
          </g>
        </g>
      )}
    </svg>
  );
}

export function Chocolate() {
  const [step, set] = useState(0);
  const [action, title, story] = recipe[step];
  const done = step === 6;
  return (
    <section className="keepsake choco">
      <div className="choco-paper">
        <header>
          <small>El recetario de Malú · Para dos</small>
          <h1>
            Chocolate <em>para mamá</em>
          </h1>
        </header>
        <div className="choco-plate">
          <Cup step={step} />
          <div className="choco-spoons">
            {["Cacao", "Leche", "Espuma"].map((t, i) => (
              <span key={t} data-ready={step > i}>
                {step > i ? "✓ " : ""}
                {t}
                {i === 2 && step > 2 ? " " + Math.min(step - 2, 3) + "/3" : ""}
              </span>
            ))}
          </div>
        </div>
        <div className="choco-note">
          <div aria-live="polite">
            <article key={step}>
              <h2>{title}</h2>
              <p>{story}</p>
            </article>
          </div>
          <button type="button" onClick={() => set(done ? 0 : step + 1)}>
            {action} {done ? "↺" : "♡"}
          </button>
        </div>
      </div>
    </section>
  );
}
