import { useEffect, useId, useRef, useState } from "react";
import { asset } from "../config";
import {
  demoLogistics,
  formatDemoTime,
  googleDemoCalendar,
} from "../lib/demo-logistics";
import { Calendar, Countdown, Jump, type DemoProps } from "./demo-parts";
import { DemoConfirmation } from "./DemoGuestDetails";
import { DemoGallery } from "./DemoGallery";
import "./graduation.css";
import { Recital, Darkroom } from "./degrees/Arts";
import { Law, Botany } from "./degrees/Roots";
import { Kitchen, Circuit } from "./degrees/AtTable";
import { Printmaking, Prism } from "./degrees/Light";
import "./degrees/studio.css";
import "./degrees/arts.css";
import "./degrees/roots.css";
import "./degrees/at-table.css";
import "./degrees/light.css";

export const graduationRoutes = {
  pentagrama: Recital,
  foco: Darkroom,
  sentencia: Law,
  semilla: Botany,
  receta: Kitchen,
  codigo: Circuit,
  tinta: Printmaking,
  cosmos: Prism,
};

const bogotaDate = new Intl.DateTimeFormat("es-CO", {
  timeZone: "America/Bogota",
  dateStyle: "long",
});

function DegreePhoto({
  demo,
  suffix = "",
  alt,
}: DemoProps & { suffix?: string; alt: string }) {
  return (
    <img
      src={asset(`images/portraits/${demo.id}${suffix}.webp`)}
      alt={alt}
      width={620}
      height={620}
      loading={suffix ? "lazy" : "eager"}
      decoding="async"
      className="degree-photo"
    />
  );
}

// The horizontal axes of the model both rise by half a unit per unit
// of depth. Each wall keeps its own vertical plane when it rises.
const floor = "matrix(1 -.5 -1 -.5 0 0)";
const front = "matrix(1 -.5 0 1 0 0)";
const side = "matrix(-1 -.5 0 1 0 0)";

function Pavilion({ stage }: { stage: number }) {
  return (
    <svg className="draft-model" viewBox="0 0 520 372" aria-hidden="true">
      <g fill="none" stroke="#95bdee" strokeWidth=".8">
        <path d="M15 233 274 363 M51 266 284 149 M238 357 496 228 M457 232 227 117 M25 217 279 90 M229 95 490 225" />
        <path
          strokeDasharray="3 5"
          d="M82 34V285 M258 116V362 M449 36V263 M12 309H506 M12 151H488"
        />
        <path d="M34 244 226 340 M34 239v11 m192 86v11 M271 339 479 235 M479 230v11 M271 334v11" />
      </g>
      <g fill="#cadfff" fontSize="12" fontFamily="monospace">
        <text x="120" y="302" transform="rotate(26.565 120 302)">
          8,50 m
        </text>
        <text x="374" y="300" transform="rotate(-26.565 374 300)">
          11,00 m
        </text>
        <text x="62" y="42">
          N
        </text>
        <path d="m62 48-9 23 9-5 9 5z" fill="none" stroke="currentColor" />
        <path d="m62 48-9 23 9-5z" />
      </g>
      <g
        transform="translate(236 312)"
        stroke="#153775"
        strokeWidth="1.2"
        strokeLinejoin="round"
      >
        <path
          d="M-26 0 0 14 225 -98 225 -87 0 25 -171 -61 -171 -72Z"
          fill="#8ba7c5"
        />
        <path d="M0 14 225 -98 225 -87 0 25Z" fill="#d3e3ee" />
        <path d="M-171 -72 0 14 225 -98 54 -184Z" fill="#f5f1e3" />
        <g transform={floor} fill="none">
          <path
            stroke="#9eb5cb"
            d="M0 0H195V119H0Z M-8 0V135 M207 0V135 M-10 131H208 M-9 0H206"
          />
          <path
            className="draft-ink"
            strokeWidth="3"
            pathLength="1"
            d="M0 0H195V119H0V0 M50 0V95 M0 67H50 M50 67H85 M115 67H195 M145 67V119 M0 92H30 M85 67V119"
          />
          <path
            className="draft-ink"
            pathLength="1"
            strokeWidth="1.5"
            d="M0 23H25V48H0 M62 10H105V40H62Z M115 67V37A30 30 0 0 0 85 67 M52 87H68 M52 95H68 M52 103H68 M52 111H68 M128 8H178V41H128Z"
          />
        </g>
        <g
          className="draft-trace"
          stroke="#afcbf8"
          opacity={stage ? 0.2 : 0.83}
          strokeDasharray="5 4"
          fill="none"
        >
          <path d="M0 0V-80L195 -177V-98 M0 -80 -119 -139.5V-60 M-119 -139.5 76 -237 195 -177 M58 -109V-165L166 -219V-163 M58 -165 -22 -205 86 -259 166 -219 M-22 -205V-149" />
        </g>
        <g className="draft-level" data-shown={stage >= 1}>
          <g transform={side}>
            <rect y="-77" width="119" height="77" fill="#97b6cb" />
            <rect x="12" y="-69" width="56" height="40" fill="#264673" />
            {Array.from({ length: 10 }, (_, i) => (
              <path
                key={i}
                stroke="#f4e4c5"
                strokeWidth="2"
                d={`M${13 + i * 6} -69V-29`}
              />
            ))}
            <path d="M79 0v-61h25V0" fill="#ca5739" />
          </g>
          <g transform={front}>
            <rect y="-77" width="195" height="77" fill="#f8edd7" />
            <path d="M16 0V-60H180V0Z" className="draft-window" />
            <path
              stroke="#fcf1c9"
              strokeWidth="2"
              d="M43 0V-60 M70 0V-60 M97 0V-60 M124 0V-60 M151 0V-60"
            />
            <path stroke="#153775" d="M16 -8H180 M16 -52H180" />
          </g>
          <path
            d="M-126 -136V-145L76 -246 201 -184V-175L-1 -74Z"
            fill="#b7c4c9"
          />
          <path d="M-126 -145 76 -246 201 -184 -1 -83Z" fill="#fff7e6" />
          <path d="M-1 -83V-74L201 -175V-184Z" fill="#f98d58" />
        </g>
        <g
          className="draft-level"
          data-shown={stage >= 2}
          transform="translate(49 -120)"
        >
          <g transform={front}>
            <rect y="-52" width="108" height="52" fill="#f8edd7" />
            <rect
              className="draft-window"
              y="-44"
              x="11"
              width="86"
              height="42"
            />
            <path
              stroke="#fff0d1"
              strokeWidth="2"
              d="M32 -44V-2 M53 -44V-2 M74 -44V-2"
            />
          </g>
          <g transform={side}>
            <rect y="-52" width="80" height="52" fill="#c4532b" />
            {Array.from({ length: 12 }, (_, i) => (
              <path
                key={i}
                stroke="#ffad66"
                strokeWidth="2"
                d={`M${6 + i * 6} -51V-1`}
              />
            ))}
          </g>
          <path d="M-89 -92V-98L25 -155 116 -110V-104L2 -47Z" fill="#93aebf" />
          <path d="M-89 -98 25 -155 116 -110 2 -53Z" fill="#fff7e6" />
          <path d="M2 -53V-47L116 -104V-110Z" fill="#f8edd7" />
          <path
            fill="none"
            d="M-99 -3V-21L-49 4 -49 23 M-49 4 128 -84 M128 -84V-66 M-22 9V-9 M7 -5V-24 M36 -20V-38 M65 -33V-53 M94 -48V-67"
          />
        </g>
      </g>
      <g className="draft-garden" stroke="#07274f" strokeWidth="2">
        {[
          [88, 217],
          [52, 239],
          [450, 203],
        ].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <ellipse
              cy="-30"
              rx="15"
              ry="31"
              fill={i === 0 ? "#c6df84" : "#87be9d"}
            />
            <path d="M0 14V-46 M0 -27L9 -38 M0 -18 -9 -26" fill="none" />
          </g>
        ))}
      </g>
      <g
        className="draft-sun"
        transform="translate(417 55)"
        fill="#ffd69a"
        stroke="#ffd69a"
      >
        <circle r="19" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} transform={`rotate(${i * 30})`} d="M0 -24V-32" />
        ))}
      </g>
    </svg>
  );
}

const construction = [
  "Levantar los muros",
  "Montar el estudio",
  "Encender las luces",
  "Volver al plano",
];

export function Blueprint({ demo }: DemoProps) {
  const [stage, setStage] = useState(0);
  const {
    sites: [site],
    agenda,
    access,
    gifts,
  } = demoLogistics(demo);
  return (
    <div className="moreno">
      <header className="moreno-cover">
        <div className="draft-key">
          <span>EM / 01</span>
          <span>Grado de Arquitectura</span>
        </div>
        <div className="moreno-info">
          <h2>{demo.title}</h2>
          <strong>{demo.names}</strong>
          <time dateTime={demo.date}>{bogotaDate.format(site.arrival)}</time>
        </div>
        <figure className="draft-portrait">
          <DegreePhoto
            demo={demo}
            alt="Elisa Moreno celebra su grado de arquitecta"
          />
          <figcaption>Fig. 01 — {demo.city}, Colombia</figcaption>
        </figure>
        <div className="draft-intro">
          <p>{demo.invitation}</p>
          <nav>
            <Jump to="pabellon">Explorar la maqueta ↓</Jump>
            <Jump to="datos-plano">Ver el programa ↗</Jump>
          </nav>
        </div>
      </header>
      <section
        id="pabellon"
        className="draft-workbench"
        tabIndex={-1}
        data-stage={stage}
      >
        <div className="draft-sheet">
          <div className="draft-key">
            <span>EM / 02</span>
            <span>Maqueta · Vista isométrica</span>
          </div>
          <Pavilion stage={stage} />
          <div className="draft-scale" aria-hidden="true">
            0 <i /> 5 m
          </div>
        </div>
        <div className="draft-console">
          <h3>Construye conmigo</h3>
          <div className="draft-controls">
            <button type="button" onClick={() => setStage((stage + 1) % 4)}>
              <b aria-hidden="true">{stage === 3 ? "↺" : "+"}</b>{" "}
              {construction[stage]}
            </button>
            <span className="draft-progress" aria-hidden="true">
              {[1, 2, 3].map((n) => (
                <i key={n} data-on={n <= stage} />
              ))}
            </span>
          </div>
          <div aria-live="polite" aria-atomic="true">
            <article key={stage}>
              <strong>
                {stage === 0
                  ? "00 / El boceto"
                  : `0${stage} / ${demo.moments[stage - 1][0]}`}
              </strong>
              <p>
                {stage === 0
                  ? "Esta es la casa que dibujaba en los márgenes de mis cuadernos. Monta las tres piezas para descubrir quién me ayudó a construirla."
                  : demo.moments[stage - 1][1]}
              </p>
              {stage === 3 && <Jump to="rsvp-plano">Acompañar a Elisa →</Jump>}
            </article>
          </div>
        </div>
      </section>
      <section
        className="draft-legend"
        id="datos-plano"
        tabIndex={-1}
        aria-label="Datos del evento"
      >
        <div className="draft-key">
          <span>EM / 03</span>
          <span>Programa de grado</span>
        </div>
        <div className="draft-site">
          <h3>{site.name}</h3>
          <p>
            {site.area} · {demo.city}
          </p>
          <p>{access}</p>
          <nav>
            <a href={site.mapUrl} target="_blank" rel="noreferrer">
              Ver en el mapa ↗
            </a>
            <a
              href={googleDemoCalendar(demo, site)}
              target="_blank"
              rel="noreferrer"
            >
              Google Calendar ↗
            </a>
          </nav>
        </div>
        <div className="draft-schedule">
          <time dateTime={demo.date}>{bogotaDate.format(site.arrival)}</time>
          <ol>
            {agenda.map(({ date, label }) => (
              <li key={label}>
                <time dateTime={date.toISOString()}>
                  {formatDemoTime(date)}
                </time>
                <span>{label}</span>
              </li>
            ))}
          </ol>
          <Calendar demo={demo} label="Guardar fecha de grado" />
        </div>
        <aside className="draft-notes">
          <strong>Vestuario</strong>
          <p>{demo.dress}</p>
          {gifts && <p>{gifts}</p>}
        </aside>
        <Countdown demo={demo} />
      </section>
      <DemoGallery demo={demo} />
      <div className="draft-finale">
        <figure>
          <DegreePhoto
            demo={demo}
            suffix="-story-2"
            alt="Elisa junto a quienes la acompañaron durante la carrera"
          />
          <figcaption>
            Fig. 02 — Las personas que hacen de un lugar una casa.
          </figcaption>
        </figure>
        <DemoConfirmation demo={demo} />
      </div>
    </div>
  );
}

function Laurel({ mirrored = false }: { mirrored?: boolean }) {
  return (
    <svg
      viewBox="0 0 72 210"
      aria-hidden="true"
      className="rivera-laurel"
      data-mirrored={mirrored}
    >
      <path
        d="M67 202Q-18 121 54 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      {Array.from({ length: 11 }, (_, i) => {
        const t = i / 11;
        const x = 67 * (1 - t) ** 2 - 36 * (1 - t) * t + 54 * t * t;
        const y = 202 * (1 - t) ** 2 + 242 * (1 - t) * t + 14 * t * t;
        return (
          <g
            key={i}
            transform={`translate(${x} ${y}) rotate(${-44 + t * 84})`}
            fill="currentColor"
          >
            <path d="M0 0 Q-19 -4 -20 -27 Q-6 -23 0 0" />
            <path d="M0 0 Q18 -8 16 -27 Q1 -18 0 0" opacity=".7" />
          </g>
        );
      })}
    </svg>
  );
}

// Two independent motions. The cord crosses the mortarboard, then the
// freely hanging fringe swings around the point where it meets the rim.
function Mortarboard({ moved }: { moved: boolean }) {
  const silk = useId();
  const top = useId();
  const cord = useRef<SVGPathElement>(null);
  const threads = useRef<SVGGElement>(null);
  const position = useRef(0);
  useEffect(() => {
    const goal = moved ? 1 : 0;
    const initial = position.current;
    if (initial === goal) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const start = performance.now();
    let request = 0;
    function swing(now: number) {
      const t = reduce.matches
        ? 1
        : Math.min(1, Math.max(0, (now - start) / 1570));
      const s = Math.min(1, t * 1.8);
      const p = initial + (goal - initial) * s * s * (3 - 2 * s);
      const x = 296 - 232 * p;
      const y = p === 1 ? 104 : 104 - Math.sin(p * Math.PI) * 63;
      const angle =
        (goal - initial) *
        Math.sin(4.5 * Math.PI * t) *
        69 *
        Math.sin(Math.PI * t) *
        (1 - t);
      cord.current?.setAttribute(
        "d",
        `M180 88Q${(180 + x) / 2} ${(88 + y) / 2 + 8} ${x} ${y}`,
      );
      threads.current?.setAttribute(
        "transform",
        `translate(${x} ${y}) rotate(${angle})`,
      );
      position.current = p;
      if (t < 1) request = requestAnimationFrame(swing);
    }
    request = requestAnimationFrame(swing);
    return () => cancelAnimationFrame(request);
  }, [moved]);
  return (
    <svg aria-hidden="true" viewBox="0 0 360 244" className="rivera-cap">
      <defs>
        <linearGradient id={silk}>
          <stop stopColor="#77521b" />
          <stop offset=".23" stopColor="#ffcd66" />
          <stop offset=".48" stopColor="#fff1b4" />
          <stop offset=".74" stopColor="#e8b24e" />
          <stop offset="1" stopColor="#a76c24" />
        </linearGradient>
        <linearGradient id={top} x1="0" y1="0" x2=".8" y2="1">
          <stop stopColor="#68777b" />
          <stop offset=".36" stopColor="#273a42" />
          <stop offset=".8" stopColor="#0d1821" />
        </linearGradient>
      </defs>
      <path
        d="M96 109V166Q180 206 264 166V109Z"
        fill={`url(#${top})`}
        stroke="#edcc80"
      />
      <path
        d="M96 150Q180 190 264 150V162Q180 202 96 162Z"
        fill={`url(#${silk})`}
      />
      <path
        d="M8 88L180 24L352 88V95L180 159L8 95Z"
        fill="#0c1a20"
        stroke="#b59555"
      />
      <path
        d="M8 88L180 24L352 88L180 152Z"
        fill={`url(#${top})`}
        stroke="#ffe199"
        strokeWidth="1.5"
      />
      <path
        d="M23 88L180 30L337 88L180 146Z"
        fill="none"
        stroke="#d3b47b"
        strokeDasharray="2 3"
      />
      <path
        ref={cord}
        d="M180 88Q238 104 296 104"
        stroke="#ffdf88"
        strokeWidth="4.5"
        fill="none"
      />
      <ellipse cx="180" cy="88" rx="12" ry="6" fill={`url(#${silk})`} />
      <g ref={threads} transform="translate(296 104)">
        <path d="M0 0 L0 45" fill="none" stroke="#ffcf63" strokeWidth="4" />
        <path d="M-4 43H4L12 109Q0 116 -12 109Z" fill={`url(#${silk})`} />
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            d={`M${(i - 6) * 0.8} 56L${(i - 6) * 2} ${113 + (i % 4)}`}
            stroke={i % 2 ? "#ffe595" : "#a2661b"}
            opacity=".74"
          />
        ))}
        <rect
          x="-7"
          y="44"
          rx="2"
          width="14"
          height="12"
          fill={`url(#${silk})`}
        />
        <ellipse rx="8" ry="9" cy="39" fill={`url(#${silk})`} />
      </g>
    </svg>
  );
}

function Hats() {
  return (
    <div className="rivera-toss" aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => (
        <span
          key={i}
          style={{
            left: ((i * 41) % 90) + 2 + "%",
            animationDelay: (i % 4) * 0.13 + "s",
            animationDuration: 1.6 + (i % 5) * 0.24 + "s",
          }}
        >
          <svg viewBox="0 0 60 40">
            <path
              d="M13 17V31Q30 41 47 31V17ZM2 14L30 3L58 14L30 25Z"
              fill="#071a23"
              stroke="#eac984"
            />
            <path
              d="M30 14L50 19V34"
              stroke="#f6ca6c"
              fill="none"
              strokeWidth="2"
            />
          </svg>
        </span>
      ))}
    </div>
  );
}

function Pulse() {
  const pulseLine =
    "M0 26H69q9 -12 18 0h14l6 9 8 -30 11 42 7 -21h17M181 26h37q9 -12 18 0h94";
  return (
    <svg className="rivera-pulse" viewBox="0 0 330 52" aria-hidden="true">
      <path d={pulseLine} opacity=".5" />
      <path className="rivera-echo" d={pulseLine} pathLength="1" />
      <path
        d="M165 39Q141 20 155 15Q161 12 165 20Q169 12 175 15Q189 20 165 39Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Tassel({ demo }: DemoProps) {
  const [moved, setMoved] = useState(false);
  const [signed, setSigned] = useState(false);
  const [guest, setGuest] = useState("");
  const {
    sites: [site],
    agenda,
    access,
    gifts,
  } = demoLogistics(demo);
  return (
    <div className="rivera">
      <header className="rivera-overture">
        <span className="rivera-sub">
          Medicina · Promoción {demo.date.slice(0, 4)}
        </span>
        <h2>{demo.title}</h2>
        <div className="rivera-wreath">
          <Laurel />
          <DegreePhoto
            demo={demo}
            alt="Retrato de graduación de Tomás Rivera"
          />
          <Laurel mirrored />
        </div>
        <strong>{demo.names}</strong>
        <time dateTime={demo.date}>
          {bogotaDate.format(site.arrival)} · {demo.city}
        </time>
        <p>{demo.invitation}</p>
        <Jump to="ceremonia-tomas">Acompáñame a la ceremonia ↓</Jump>
      </header>
      <div id="ceremonia-tomas" className="rivera-ritual" tabIndex={-1}>
        <div className="rivera-stage">
          {moved && <Hats />}
          <button
            type="button"
            aria-pressed={moved}
            onClick={() => setMoved(!moved)}
          >
            <Mortarboard moved={moved} />
            <span>
              {moved
                ? "Volver a poner la borla"
                : "Pasar la borla a la izquierda"}
            </span>
          </button>
          <p role="status">
            {moved
              ? "¡Lo logramos! Hoy empiezo a firmar como médico."
              : "Cambia la borla de lado conmigo para celebrar el grado."}
          </p>
        </div>
        <article className="rivera-diploma" data-signed={signed}>
          <span className="rivera-sub">Diploma de gratitud</span>
          <h3>Este logro también es tuyo</h3>
          <p>Por cada madrugada, cada abrazo y cada vez que creíste en mí.</p>
          <label>
            <span>Escribe tu nombre para la dedicatoria</span>
            <input
              value={guest}
              maxLength={36}
              autoComplete="off"
              placeholder="Tu nombre"
              onChange={(event) => {
                setGuest(event.target.value);
                setSigned(false);
              }}
            />
          </label>
          <div className="rivera-signature" role="status">
            {signed && (
              <strong>
                Para {guest.trim() || "quien siempre estuvo conmigo"}
              </strong>
            )}
            <span>{demo.names}</span>
          </div>
          <button type="button" onClick={() => setSigned(!signed)}>
            {signed ? "Retirar el sello" : "Sellar mi diploma"}
          </button>
          <div aria-hidden="true" className="rivera-seal">
            TR
          </div>
        </article>
      </div>
      <section
        className="rivera-book"
        id="datos-birrete"
        tabIndex={-1}
        aria-label="Datos del evento"
      >
        <div>
          <Pulse />
          <h3>El día del grado</h3>
          <time dateTime={demo.date}>{bogotaDate.format(site.arrival)}</time>
          <Countdown demo={demo} />
        </div>
        <ol>
          {agenda.map(({ date, label }) => (
            <li key={label}>
              <time dateTime={date.toISOString()}>{formatDemoTime(date)}</time>
              {label}
            </li>
          ))}
        </ol>
        <div className="rivera-venue">
          <strong>{site.name}</strong>
          <p>
            {site.area} · {demo.city}
          </p>
          <p>{access}</p>
          <p>
            {demo.dress} {gifts}
          </p>
        </div>
        <nav>
          <a href={site.mapUrl} target="_blank" rel="noreferrer">
            Cómo llegar ↗
          </a>
          <a
            href={googleDemoCalendar(demo, site)}
            target="_blank"
            rel="noreferrer"
          >
            Google Calendar ↗
          </a>
          <Calendar demo={demo} label="Descargar la fecha" />
        </nav>
      </section>
      <section className="rivera-history">
        <h3>Lo que llevo en la bata</h3>
        {demo.moments.map(([label, detail], index) => (
          <details key={label}>
            <summary>
              {label}
              <span aria-hidden="true">+</span>
            </summary>
            <div>
              <DegreePhoto
                demo={demo}
                suffix={["-story-1", "-story-2", "-detail"][index]}
                alt={
                  [
                    "Tomás de bata blanca con su estetoscopio",
                    "Tomás celebra con quienes lo acompañaron",
                    "El birrete de Tomás",
                  ][index]
                }
              />
              <blockquote>{detail}</blockquote>
            </div>
          </details>
        ))}
      </section>
      <section className="rivera-response">
        <DemoConfirmation demo={demo} />
      </section>
      <DemoGallery demo={demo} />
    </div>
  );
}
