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
import "./coffee.css";

function Kitchen({ step, flavor }: { step: number; flavor: number }) {
  return (
    <svg
      className="fonda-cup"
      data-step={step}
      viewBox="0 0 390 260"
      aria-hidden="true"
    >
      <ellipse cx="211" cy="233" rx="154" ry="10" fill="#6b311c24" />
      <g
        transform="translate(22 106)"
        fill="#80411f"
        stroke="#532c1c"
        strokeWidth="3"
      >
        <rect x="0" width="95" height="126" rx="7" />
        <rect x="6" y="10" width="83" height="106" rx="4" fill="#af6835" />
        <rect x="13" y="77" width="69" height="30" rx="4" />
        <circle cx="48" cy="92" r="6" fill="#dfb368" />
        <path d="M11-38h73Q80 0 48 0T11-38" fill="#b77939" />
        <g className="fonda-crank">
          <path d="M48-38v-16h43v-11" fill="none" strokeWidth="6" />
          <ellipse cx="91" cy="-70" rx="9" ry="13" />
        </g>
        <circle cx="48" cy="44" r="21" fill="#edb960" />
        <path d="M48 23v42M27 44h42" className="fonda-gear" fill="none" />
      </g>
      <path
        className="fonda-stream"
        d="M226 94q26-5 28 65"
        fill="none"
        stroke="#5c271a"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <g className="fonda-pot" stroke="#1b4137" strokeWidth="3">
        <path d="M165 105q-52-3-39-36q5-12 29-6" fill="none" strokeWidth="9" />
        <path
          d="M151 43H210L214 80L236 53L243 57L226 104L215 109L220 133H143Z"
          fill="#317863"
        />
        <path d="M143 43q38-45 75 0z" fill="#72a38a" />
        <circle cx="180" cy="19" r="8" fill="#54351c" />
        <path stroke="#fbce78" d="M155 118h53M155 112h53" />
      </g>
      <path
        d="M322 170C382 136 374 211 318 206"
        stroke="#26577c"
        fill="none"
        strokeWidth="11"
      />
      <path
        d="M197 154q6 77 41 77h52q34-5 39-77"
        fill="#fdf9e8"
        stroke="#26577c"
        strokeWidth="6"
      />
      <ellipse
        cx="263"
        cy="154"
        rx="66"
        ry="13"
        fill="#faf5dd"
        stroke="#26577c"
        strokeWidth="5"
      />
      <ellipse
        className="fonda-pour"
        cx="263"
        cy="156"
        rx="58"
        ry="8"
        fill={["#592415", "#c78d5c", "#844120"][flavor]}
      />
      <text
        x="264"
        y="210"
        fontFamily="Georgia,serif"
        fontSize="27"
        fill="#26577c"
        textAnchor="middle"
      >
        1988
      </text>
      {step === 2 &&
        [0, 1, 2].map((n) => (
          <path
            className="fonda-steam"
            key={n}
            style={{ animationDelay: -0.5 * n + "s" }}
            stroke="#a15f34"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            d={`M${252 + n * 17} 134q-11-13 0-24t0-27`}
          />
        ))}
    </svg>
  );
}
export function Coffee({ demo }: DemoProps) {
  const [step, setStep] = useState(0);
  const [flavor, setFlavor] = useState(0);
  const [drink, story] = demo.moments[flavor];
  return (
    <div className="anni fonda">
      <header>
        <div className="anni-note">
          Salento · Aniversario 40 · <WeddingDate demo={demo} />
        </div>
        <h2>{demo.title}</h2>
        <div className="fonda-house">
          <Print demo={demo} alt="Amalia y Samuel en la finca cafetera" />
          <article>
            <h3>{demo.names}</h3>
            <p>{demo.invitation}</p>
            <Jump to="fonda-mesa">{demo.action} ☕</Jump>
          </article>
        </div>
      </header>
      <section
        className="fonda-tray"
        id="fonda-mesa"
        tabIndex={-1}
        aria-label="Cafetería"
      >
        <div className="fonda-menu">
          <span className="anni-note">El menú de la casa</span>
          <h3>¿Cómo te gusta?</h3>
          {demo.moments.map(([label], i) => (
            <button
              key={label}
              type="button"
              aria-pressed={flavor === i}
              onClick={() => {
                setFlavor(i);
                setStep(0);
              }}
            >
              {label}
              <span aria-hidden="true" />
              <b aria-hidden="true">{flavor === i ? "✓" : "○"}</b>
            </button>
          ))}
          <p>{story}</p>
        </div>
        <div className="fonda-work">
          <Kitchen step={step} flavor={flavor} />
          <button type="button" onClick={() => setStep((step + 1) % 3)}>
            {["Moler los granos", "Servir el café", "Preparar otra taza"][step]}
          </button>
          <p role="status">
            {
              [
                "Elige un café y gira la manivela.",
                "Café recién molido. Ya puedes servirlo.",
                `Listo para ti · ${drink}`,
              ][step]
            }
          </p>
        </div>
      </section>
      <div
        id="datos-cafe"
        className="fonda-board"
        tabIndex={-1}
        role="region"
        aria-label="Datos del evento"
      >
        <aside>
          <h3>La mañana en la finca</h3>
          <Program demo={demo} />
          <p>{demo.dress}</p>
          <Countdown demo={demo} />
        </aside>
        <Venue demo={demo} />
      </div>
      <DemoGallery demo={demo} />
      <footer>
        <div>
          <Gifts demo={demo} />
          <Print
            demo={demo}
            shot="-detail"
            alt="Café servido en el balcón de la finca"
          />
        </div>
        <DemoConfirmation
          demo={demo}
          detail={step === 2 ? `Mi café de la mañana · ${drink}.` : undefined}
        />
      </footer>
    </div>
  );
}
