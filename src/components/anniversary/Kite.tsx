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
import "./kite.css";

function Sky({ height, tint }: { height: number; tint: string }) {
  const x = 170 + height * 3.3;
  const y = 188 - height * 1.21;
  return (
    <svg className="wind-scene" viewBox="0 0 660 327" aria-hidden="true">
      <rect width="660" height="327" fill="#addff0" />
      <circle cx="78" cy="68" r="39" fill="#ffdf77" />
      {[54, 205, 446, 545].map((x, i) => (
        <path
          key={x}
          className="wind-cloud"
          style={{ animationDelay: -i * 3 + "s" }}
          d={`M${x} ${i % 2 ? 122 : 62} q5-18 28-16 q24-38 52-2 q30-5 39 18Z`}
          fill="#fffdf1"
        />
      ))}
      <path
        d="M0 228Q100 172 190 212T376 198T643 181L666 148V330H0Z"
        fill="#639284"
      />
      <path d="M0 278Q140 207 330 266T680 208V330H0Z" fill="#427159" />
      <path d="M0 274Q140 241 305 284T660 265V330H0Z" fill="#b2c76a" />
      <path
        d={`M88 292Q${(x + 88) / 2} 300 ${x} ${y}`}
        fill="none"
        stroke="#1c4c53"
        strokeWidth="2.3"
      />
      <g transform={`translate(${x} ${y})`}>
        <g className="wind-kite">
          <path
            d="M0 60q-27 36-56 21q-45-20-57 24"
            fill="none"
            stroke={tint}
            strokeWidth="4"
          />
          {[
            [0, 61],
            [-33, 83],
            [-68, 75],
            [-107, 93],
          ].map(([x, y]) => (
            <path
              key={x}
              d={`M${x - 9} ${y - 8}l19 16v-16l-19 16Z`}
              fill={tint}
            />
          ))}
          <path
            d="M0-48L48-8L0 61L-48-8Z"
            fill={tint}
            stroke="#fff8df"
            strokeWidth="3"
          />
          <path d="M0-48V61L48-8H-48Z" fill="#fff3c3" fillRule="evenodd" />
          <path d="M0-48V61M-48-8H48" stroke="#673249" strokeWidth="2" />
        </g>
      </g>
      <g transform="translate(80 293)">
        <g style={{ rotate: height * 8 + "deg" }}>
          <circle r="21" stroke="#855737" strokeWidth="7" fill="#fbe3ae" />
          <path d="M-19 0h38M0-19v38" stroke="#855737" strokeWidth="4" />
          <circle r="4" fill="#154237" cx="13" cy="6" />
        </g>
      </g>
    </svg>
  );
}
const ribbons = [
  ["Coral", "#c83424"],
  ["Azul", "#145aa0"],
  ["Morado", "#722876"],
];
export function Kite({ demo }: DemoProps) {
  const [height, setHeight] = useState(10);
  const [ribbon, setRibbon] = useState(0);
  const [level, story] = demo.moments[height < 30 ? 0 : height < 72 ? 1 : 2];
  return (
    <div className="anni wind">
      <header>
        <div>
          <span className="anni-note">Pícnic de aniversario · 12 años</span>
          <h2>{demo.title}</h2>
        </div>
        <p>
          {demo.names}
          <WeddingDate demo={demo} />
        </p>
      </header>
      <section className="wind-park" aria-label="Cometa y carrete">
        <Sky height={height} tint={ribbons[ribbon][1]} />
        <div className="wind-reel">
          <button
            type="button"
            disabled={height === 0}
            onClick={() => setHeight(Math.max(0, height - 30))}
          >
            Recoger hilo
          </button>
          <label>
            Hilo · {height} m{" "}
            <input
              aria-label="Metros de hilo"
              type="range"
              min="0"
              max="100"
              value={height}
              onChange={(e) => setHeight(Number(e.target.value))}
            />
          </label>
          <button
            type="button"
            disabled={height === 100}
            onClick={() => setHeight(Math.min(100, height + 30))}
          >
            {demo.action}
          </button>
        </div>
        <div className="wind-choice">
          <b>Elige tu cinta</b>
          {ribbons.map(([color, hex], i) => (
            <button
              key={color}
              type="button"
              aria-pressed={i === ribbon}
              onClick={() => setRibbon(i)}
            >
              <i style={{ backgroundColor: hex }} />
              {color}
            </button>
          ))}
        </div>
      </section>
      <section className="wind-couple">
        <blockquote role="status">
          <span className="anni-note">{level}</span>
          <p key={level}>{story}</p>
        </blockquote>
        <Print demo={demo} alt="Ana y Daniel en el parque" />
        <aside>
          <p>{demo.invitation}</p>
          <Jump to="rsvp-cometa">Voy con mi cinta ↓</Jump>
        </aside>
      </section>
      <div
        id="datos-cometa"
        role="region"
        tabIndex={-1}
        aria-label="Datos del evento"
      >
        <div className="wind-map">
          <Venue demo={demo} />
          <aside>
            <h3>En la explanada</h3>
            <Program demo={demo} />
            <p>{demo.dress}</p>
          </aside>
        </div>
        <div className="wind-start">
          <span>El próximo vuelo en</span>
          <Countdown demo={demo} />
        </div>
      </div>
      <section className="wind-knot">
        <aside>
          <Print demo={demo} shot="-detail" alt="Cometa de papel de colores" />
          <Gifts demo={demo} />
        </aside>
        <DemoConfirmation
          demo={demo}
          detail={`Llevaré una cinta de color ${ribbons[ribbon][0].toLowerCase()}.`}
        />
      </section>
      <DemoGallery demo={demo} />
    </div>
  );
}
