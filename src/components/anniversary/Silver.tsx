import { useId, useState } from "react";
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
import "./silver.css";

function Sunset({ progress }: { progress: number }) {
  const sea = useId();
  const x = 148 + 2.1 * progress,
    y = 75 + 1.65 * progress;
  return (
    <svg viewBox="0 0 660 310" className="silver-sunset" aria-hidden="true">
      <defs>
        <linearGradient id={sea} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#688794" />
          <stop offset="1" stopColor="#0b2036" />
        </linearGradient>
      </defs>
      <rect width="660" height="310" fill="#f5ac76" />
      <rect width="660" height="310" fill="#18233f" opacity={progress / 100} />
      <g opacity={progress / 100} fill="#f5f3eb">
        {Array.from({ length: 48 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 193 + 40) % 648}
            cy={(i * i * 41 + 9) % 145}
            r={i % 3 === 0 ? 1.8 : 1}
          />
        ))}
        <path d="M108 57a17 17 0 1 0 21 21A18 18 0 0 1 108 57" />
      </g>
      <circle cx={x} cy={y} r="68" fill="#ffcd8c" opacity=".26" />
      <circle cx={x} cy={y} r="48" fill="#fff0ba" />
      <path d="M0 176l60-22 30 7 45-11 60 26h465v50H0" fill="#875362" />
      <path d="M0 176H660V310H0z" fill={`url(#${sea})`} />
      <g
        className="silver-ripples"
        stroke={progress > 75 ? "#ccedff" : "#ffdd94"}
        strokeLinecap="round"
      >
        {Array.from({ length: 20 }, (_, i) => (
          <path
            key={i}
            strokeWidth={(i % 4) + 1}
            opacity={1 - i / 28}
            d={`M${x - 41 + ((i * 37) % 31)} ${180 + i * 6}h${35 + ((i * 17) % 37)}`}
          />
        ))}
      </g>
      <g transform={`translate(${66 + progress * 3.6},208)`}>
        <g className="silver-sail">
          <path fill="#fbf0df" d="M0 -51V-6h-28zM4-40v34h25z" />
          <path d="M-36 0H38l-11 10h-54z" fill="#192439" />
        </g>
      </g>
      <g stroke="#161f30" strokeWidth="4">
        <path
          d="M446 253l25-21 36 3 18-24 75-8 65-40v147H371z"
          fill="#102840"
        />
        <path d="M524 213l14-121h32l14 121z" fill="#fae5bf" />
        <path d="M529 170l2-29h45l4 29z" fill="#ba5243" />
        <path d="M526 91h56l-7 10h-43zM532 61l22-19 22 19z" fill="#462a36" />
        <path
          d="M539 63h30v26h-30z"
          fill={progress > 60 ? "#ffe7a8" : "#464760"}
        />
        <path d="M547 211v-16q7-12 14 0v16z" fill="#492c32" />
      </g>
      <path
        className="silver-beam"
        opacity={Math.max(0, progress - 60) / 105}
        d="M554 76L1 9v136z"
        fill="#ffe6a6"
      />
    </svg>
  );
}

export function Silver({ demo }: DemoProps) {
  const [position, setPosition] = useState(16);
  const tone = position < 35 ? 0 : position < 72 ? 1 : 2;
  const [shade, story] = demo.moments[tone];
  return (
    <article className="anni silver">
      <header>
        <div>
          <span className="anni-note">Bodas de plata · Cartagena</span>
          <h2>{demo.title}</h2>
          <span className="silver-names">{demo.names}</span>
        </div>
        <div className="silver-post">
          <Print demo={demo} alt="Marina y Joel ante el mar de Cartagena" />
          <WeddingDate demo={demo} />
        </div>
        <div>
          <p>{demo.invitation}</p>
          <Jump to="silver-view">{demo.action} ↓</Jump>
        </div>
      </header>
      <section id="silver-view" tabIndex={-1} aria-label="El atardecer">
        <figure>
          <Sunset progress={position} />
          <figcaption>
            <label htmlFor="silver-sun">
              Desliza el sol hasta que caiga la noche
            </label>
            <input
              type="range"
              min="0"
              max="100"
              id="silver-sun"
              value={position}
              aria-valuetext={shade}
              onChange={(e) => setPosition(Number(e.target.value))}
            />
            <div>
              {demo.moments.map(([label], i) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={i === tone}
                  onClick={() => setPosition([0, 55, 100][i])}
                >
                  {label}
                </button>
              ))}
            </div>
          </figcaption>
        </figure>
        <aside>
          <span className="anni-note">¿De qué color lo ves?</span>
          <div role="status">
            <h3>{shade}</h3>
            <p key={shade}>{story}</p>
          </div>
          <Jump to="rsvp-faro">Elegir {shade.toLowerCase()} y responder ↓</Jump>
        </aside>
      </section>
      <div className="silver-night">
        <Countdown demo={demo} />
      </div>
      <section
        className="silver-shore"
        id="datos-faro"
        aria-label="Datos del evento"
        tabIndex={-1}
      >
        <Venue demo={demo} />
        <article>
          <h3>Al pie del farol</h3>
          <Program demo={demo} />
          <p>{demo.dress}</p>
        </article>
      </section>
      <DemoGallery demo={demo} />
      <footer>
        <aside>
          <Print demo={demo} shot="-detail" alt="El farol de los abuelos" />
          <Gifts demo={demo} />
        </aside>
        <DemoConfirmation
          demo={demo}
          detail={`Para mí el mar tiene color ${shade.toLowerCase()}.`}
        />
      </footer>
    </article>
  );
}
