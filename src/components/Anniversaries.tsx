import { useId, useState } from "react";
import type { CSSProperties } from "react";
import { asset } from "../config";
import { demoLogistics } from "../lib/demo-logistics";
import { Calendar, Countdown, DateText, Jump } from "./demo-parts";
import type { DemoProps } from "./demo-parts";
import { Directions, Time, WeddingDate } from "./wedding-parts";
import { DemoConfirmation } from "./DemoGuestDetails";
import { DemoGallery } from "./DemoGallery";
import "./anniversaries.css";
export { anniversaryRoutes } from "./anniversary/routes";

function Photograph({
  demo,
  alt,
  scene = "",
}: DemoProps & {
  alt: string;
  scene?: "" | "-detail" | "-story-1" | "-story-2";
}) {
  return (
    <img
      className="anniversary-print"
      alt={alt}
      width="620"
      height="620"
      src={asset(`images/portraits/${demo.id}${scene}.webp`)}
      loading={scene ? "lazy" : "eager"}
      fetchPriority={scene ? "auto" : "high"}
      decoding="async"
    />
  );
}

// Botanical engraving repeated on the cover and below the signatures.
function Filigree() {
  return (
    <svg
      className="jubilee-vine"
      viewBox="0 0 300 46"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      {[0, 1].map((i) => (
        <g key={i} transform={i ? "translate(300) scale(-1 1)" : undefined}>
          <path d="M3 23 Q30 23 60 23 C98 23 98 46 82 37 C72 32 96 10 130 23 Q146 30 150 23 M52 23 C95 23 91 4 112 7 C125 9 121 17 116 13" />
          <path
            d="M45 23 Q63 22 67 13 Q49 12 45 23 M130 23 Q111 20 109 35 Q126 33 130 23"
            fill="currentColor"
          />
          <circle cx="9" cy="23" r="2" />
        </g>
      ))}
      <path
        d="M150 5 Q150 22 166 23 Q150 24 150 41 Q150 24 134 23 Q150 22 150 5"
        fill="currentColor"
      />
    </svg>
  );
}

function WatchFace({ index }: { index: number }) {
  const metal = useId();
  return (
    <svg
      className="jubilee-face"
      viewBox="0 0 320 320"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={metal} x1="0" y1="0" x2="1" y2="0.35">
          {[
            "#925e2f",
            "#fee7ac",
            "#ad6827",
            "#e6b66b",
            "#fff1c9",
            "#90591c",
          ].map((color, i) => (
            <stop key={color} offset={i / 5} stopColor={color} />
          ))}
        </linearGradient>
      </defs>
      <circle cx="160" cy="160" r="158" fill={`url(#${metal})`} />
      <g stroke="#583412">
        <circle cx="160" cy="160" r="154" />
        <circle
          cx="160"
          cy="160"
          r="149"
          strokeWidth="4"
          strokeDasharray="1 2"
        />
        <circle cx="160" cy="160" r="143" strokeWidth="3" fill="#fff6dc" />
        <circle cx="160" cy="160" r="138" />
        {Array.from({ length: 60 }, (_, i) => (
          <path
            key={i}
            transform={`rotate(${i * 6} 160 160)`}
            d={i % 5 === 0 ? "M160 25V36" : "M160 25V30"}
            strokeWidth={i % 5 === 0 ? 2.5 : 1}
          />
        ))}
      </g>
      <g stroke="#95602e" opacity=".48">
        <circle cx="160" cy="160" r="77" />
        <circle cx="160" cy="160" r="74" strokeDasharray="1 3" />
        {Array.from({ length: 28 }, (_, i) => (
          <ellipse
            key={i}
            cx="160"
            cy="160"
            rx="30"
            ry="69"
            strokeWidth=".45"
            transform={`rotate(${(i * 180) / 28} 160 160)`}
          />
        ))}
      </g>
      <g
        className="jubilee-index"
        style={{ transform: `rotate(${index * 60}deg)` }}
      >
        <path
          d="M160 69 171 107 163 114 163 179 168 190 160 203 152 190 157 179 157 114 149 107Z"
          fill="#193948"
          stroke="#cda369"
        />
        <circle cx="160" cy="104" r="4" fill="#e8c786" />
      </g>
      <path
        d="M160 43V183"
        className="jubilee-second"
        stroke="#921b32"
        strokeWidth="1.4"
      />
      <circle
        cx="160"
        cy="160"
        r="8"
        fill="#815027"
        stroke="#f7d996"
        strokeWidth="3"
      />
    </svg>
  );
}

function PocketWatch({ demo }: DemoProps) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const history = [
    ...demo.moments,
    [
      "2007",
      "Estrenamos la palabra «abuelos». En el reverso del reloj hicimos grabar una inicial diminuta. Después llegaron otras cuatro.",
    ],
    [
      "2017",
      "Para los cuarenta años volvimos al pueblo. La camioneta de las flores seguía allí, ahora de color azul.",
    ],
    [
      "2027",
      "Hoy el reloj vuelve a dar las tres. Nos toca abrir la pista y queremos tenerte cerca cuando suene el primer bolero.",
    ],
  ];
  return (
    <section
      className="jubilee-history"
      id="reloj-historia"
      tabIndex={-1}
      aria-label="El reloj de los recuerdos"
    >
      <div className="jubilee-watch">
        <div className="jubilee-crown" aria-hidden="true" />
        <WatchFace index={index} />
        <div role="group" aria-label="Elegir un año" inert={!open}>
          {history.map(([year], i) => {
            const angle = (i * Math.PI) / 3;
            return (
              <button
                key={year}
                type="button"
                className="jubilee-year"
                aria-pressed={index === i}
                style={{
                  left: `${50 + 32 * Math.sin(angle)}%`,
                  top: `${50 - 32 * Math.cos(angle)}%`,
                }}
                onClick={() => setIndex(i)}
              >
                {year}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          className="jubilee-lid"
          aria-label="Abrir el reloj de bolsillo"
          disabled={open}
          aria-hidden={open}
          onClick={(event) => {
            setOpen(true);
            const scope = event.currentTarget.closest(".jubilee-history");
            requestAnimationFrame(() =>
              scope
                ?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')
                ?.focus({ preventScroll: true }),
            );
          }}
        >
          <Filigree />
          <span>
            R<span>&amp;</span>H
          </span>
          <b>Abrir el reloj</b>
          <Filigree />
        </button>
      </div>
      <div className="jubilee-entry">
        <div aria-live="polite" aria-atomic="true">
          <div key={open ? index : "cover"} className="jubilee-memory">
            <span className="jubilee-kicker">
              {open ? "Toca un año en la esfera" : "Herencia de familia"}
            </span>
            <h3>{open ? history[index][0] : "Un reloj en el bolsillo"}</h3>
            <p>
              {open
                ? history[index][1]
                : "En el bolsillo del traje de Hernán había un reloj que le dejó su papá. Todavía le damos cuerda cada aniversario. Toca la tapa para recorrer medio siglo con nosotros."}
            </p>
          </div>
        </div>
        {open && (
          <div className="jubilee-wind">
            <button
              type="button"
              onClick={() => setIndex((index + 1) % history.length)}
            >
              {index === history.length - 1
                ? "Volver a 1977"
                : "Siguiente década"}{" "}
              <span aria-hidden="true">↻</span>
            </button>
            <button
              type="button"
              onClick={(event) => {
                const lid = event.currentTarget
                  .closest(".jubilee-history")
                  ?.querySelector<HTMLButtonElement>(".jubilee-lid");
                setOpen(false);
                setIndex(0);
                requestAnimationFrame(() =>
                  lid?.focus({ preventScroll: true }),
                );
              }}
            >
              Cerrar la tapa
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export function Timepiece({ demo }: DemoProps) {
  const {
    sites: [site],
    agenda,
    access,
    gifts,
  } = demoLogistics(demo);
  return (
    <div className="jubilee">
      <header className="jubilee-heirloom">
        <div className="jubilee-vows">
          <span className="jubilee-kicker">Bodas de oro · 1977 — 2027</span>
          <Filigree />
          <h2>{demo.title}</h2>
          <p className="jubilee-signature">{demo.names}</p>
          <p>{demo.invitation}</p>
          <div className="jubilee-date">
            <WeddingDate demo={demo} /> · {demo.city}
          </div>
          <Jump to="reloj-historia">
            {demo.action} <span aria-hidden="true">↓</span>
          </Jump>
        </div>
        <figure>
          <Photograph
            demo={demo}
            alt="Rosa y Hernán bailan bajo las flores en sus bodas de oro"
          />
          <figcaption>
            <b>50</b> años
          </figcaption>
        </figure>
      </header>
      <PocketWatch demo={demo} />
      <section
        className="jubilee-afternoon"
        id="datos-reloj"
        tabIndex={-1}
        aria-label="Datos del evento"
      >
        <span className="jubilee-kicker">Nos reunimos de nuevo</span>
        <h3>{site.name}</h3>
        <DateText demo={demo} />
        <p>
          {site.area} · {demo.city}
        </p>
        <Directions site={site} demo={demo} />
        <div className="jubilee-program">
          <Photograph
            demo={demo}
            scene="-detail"
            alt="El reloj de bolsillo junto a los anillos y las rosas"
          />
          <article>
            <h4>El programa de la tarde</h4>
            <ol>
              {agenda.map((slot) => (
                <li key={slot.label}>
                  <Time date={slot.date} />
                  <span>{slot.label}</span>
                </li>
              ))}
            </ol>
            <p>{access}</p>
            <p>{demo.dress}</p>
            <Calendar demo={demo} label="Guardar la fecha" />
          </article>
        </div>
        <div className="jubilee-count">
          <span className="jubilee-kicker">Faltan</span>
          <Countdown demo={demo} />
        </div>
      </section>
      <DemoGallery demo={demo} />
      <footer className="jubilee-finale">
        <div className="jubilee-goodbye">
          <Photograph
            demo={demo}
            scene="-story-1"
            alt="Rosa y Hernán pasean entre los arcos de la casona"
          />
          <p>{gifts}</p>
          <Filigree />
          <span>{demo.names}</span>
        </div>
        <DemoConfirmation demo={demo} />
      </footer>
    </div>
  );
}

const mixers = ["#ffb629", "#ee3c74", "#9cee83"];
const skyline = [
  25, 43, 33, 66, 36, 16, 44, 19, 105, 64, 21, 35, 22, 56, 61, 77, 40, 30, 52,
  78, 84, 34, 15, 38, 26, 18, 33, 79, 48, 59, 24, 12,
];

function Skyline() {
  const windows = useId();
  return (
    <svg
      aria-hidden="true"
      className="azotea-sky"
      viewBox="0 0 960 134"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern
          id={windows}
          patternUnits="userSpaceOnUse"
          width="25"
          height="41"
          fill="#ffce6d"
        >
          <path d="M3 6h6v6H3zM14 6h6v6h-6zM14 18h6v6h-6zM3 30h6v6H3z" />
        </pattern>
      </defs>
      <path
        fill="#65294a"
        d="M0 53 45 14 189 75 223 66 303 100 394 73 476 77 751 30 820 57 897 10 960 25V134H0Z"
      />
      <path
        fill="#3d1a51"
        d="M0 44 64 76 112 47 301 103 479 87 590 91 819 48 960 86V134H0Z"
      />
      {skyline.map((height, i) => (
        <g key={i} transform={`translate(${i * 30} ${134 - height})`}>
          <rect width="31" height={height} fill="#171228" />
          <rect
            className="azotea-windows"
            width="25"
            height={height - 4}
            fill={`url(#${windows})`}
            style={{ animationDelay: `-${i % 7}s` }}
          />
        </g>
      ))}
    </svg>
  );
}

function Flute({ mirrored }: { mirrored: boolean }) {
  const mask = useId();
  const sheen = useId();
  const bowl = "M87 58L90 139 Q92 168 116 169 Q140 168 142 139L145 58Z";
  return (
    <g transform={mirrored ? "translate(380) scale(-1 1)" : undefined}>
      <defs>
        <clipPath id={mask}>
          <path d={bowl} />
        </clipPath>
        <linearGradient id={sheen}>
          <stop stopColor="#fff" stopOpacity=".04" />
          <stop offset=".18" stopColor="#fff" stopOpacity=".4" />
          <stop offset=".28" stopColor="#fff" stopOpacity=".04" />
          <stop offset=".8" stopColor="#fff" stopOpacity=".07" />
          <stop offset=".91" stopColor="#fff" stopOpacity=".4" />
          <stop offset="1" stopColor="#fff" stopOpacity=".04" />
        </linearGradient>
      </defs>
      <g className="azotea-flute">
        <g clipPath={`url(#${mask})`}>
          <g className="azotea-juice">
            <rect fill="var(--drink)" x="80" y="90" width="72" height="110" />
            <ellipse
              cx="116"
              cy="90"
              rx="28"
              ry="4"
              fill="var(--drink)"
              stroke="#ffefa8"
            />
            {Array.from({ length: 12 }, (_, i) => (
              <circle
                key={i}
                cx={98 + ((i * 7) % 35)}
                cy="171"
                r={(i % 3) + 0.9}
                fill="none"
                stroke="white"
                className="azotea-fizz"
                style={{ animationDelay: `-${i * 0.23}s` }}
              />
            ))}
          </g>
        </g>
        <g stroke="#fff5d8" strokeWidth="2">
          <path d={bowl} fill={`url(#${sheen})`} />
          <ellipse cx="116" cy="58" rx="29" ry="4" fill="none" />
          <path
            d="M115 169V228Q115 235 87 237 M117 169V228Q117 235 145 237"
            fill="none"
          />
          <ellipse cx="116" cy="238" rx="29" ry="3" fill={`url(#${sheen})`} />
        </g>
        <path
          stroke="white"
          fill="none"
          d="M99 70L101 130Q102 148 107 152"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    </g>
  );
}

function RooftopBar({
  demo,
  flavour,
  onMix,
}: DemoProps & { flavour: number; onMix: (next: number) => void }) {
  const [cheers, setCheers] = useState(0);
  const [serving, setServing] = useState(0);
  return (
    <section
      id="brindis-barra"
      className="azotea-bar"
      tabIndex={-1}
      aria-label="Barra de brindis"
      style={{ "--drink": mixers[flavour] } as CSSProperties}
    >
      <header>
        <span className="azotea-label">Cócteles sin alcohol</span>
        <h3>¿Por qué brindamos?</h3>
        <p>
          Elige un sabor para servir las copas y descubrir uno de nuestros
          recuerdos.
        </p>
        <div
          className="azotea-mixers"
          role="group"
          aria-label="Sabor del brindis"
        >
          {demo.moments.map(([flavor], i) => (
            <button
              key={flavor}
              type="button"
              aria-pressed={flavour === i}
              style={{ "--base": mixers[i] } as CSSProperties}
              onClick={() => {
                onMix(i);
                setServing((n) => n + 1);
                setCheers(0);
              }}
            >
              <span aria-hidden="true" />
              {flavor}
            </button>
          ))}
        </div>
      </header>
      <div className="azotea-barware">
        <svg
          key={serving}
          viewBox="0 0 380 270"
          aria-hidden="true"
          className="azotea-coupe"
        >
          <g key={cheers} data-cheers={cheers > 0}>
            <Flute mirrored={false} />
            <Flute mirrored />
            {cheers > 0 &&
              Array.from({ length: 14 }, (_, i) => (
                <g key={i} transform={`rotate(${(i * 360) / 14} 190 74)`}>
                  <path
                    d="M190 58v-9"
                    className="azotea-spark"
                    stroke={i % 2 ? "var(--drink)" : "#fff2b0"}
                    strokeWidth={i % 2 ? 3 : 2}
                    strokeLinecap="round"
                  />
                </g>
              ))}
          </g>
        </svg>
        <button
          type="button"
          className="azotea-clink"
          onClick={() => setCheers((n) => n + 1)}
        >
          {cheers ? "Brindar otra vez" : "Chocar las copas"}
        </button>
        <Jump to="rsvp-brindis">
          Elegir {demo.moments[flavour][0].toLocaleLowerCase("es-CO")} y
          responder ↓
        </Jump>
      </div>
      <div className="azotea-wish" aria-live="polite">
        <p key={`${flavour}-${cheers}`}>
          <b>{cheers ? "¡Salud!" : demo.moments[flavour][0]}</b>
          {demo.moments[flavour][1]}
        </p>
      </div>
    </section>
  );
}

export function Toast({ demo }: DemoProps) {
  const {
    sites: [site],
    agenda,
    access,
    gifts,
  } = demoLogistics(demo);
  const [flavour, setFlavour] = useState(0);
  const [attending, setAttending] = useState(true);
  return (
    <div className="azotea">
      <header className="azotea-panorama">
        <div className="azotea-lights" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <i key={i} style={{ animationDelay: `-${i * 1.3}s` }} />
          ))}
        </div>
        <span className="azotea-label">Aniversario · 10 años de casados</span>
        <h2>{demo.title}</h2>
        <figure>
          <Photograph
            demo={demo}
            alt="Irene y Félix levantan sus copas en la terraza al caer la noche"
          />
          <figcaption>{demo.names}</figcaption>
        </figure>
        <div className="azotea-invite">
          <span>{demo.city}</span>
          <WeddingDate demo={demo} />
          <p>{demo.invitation}</p>
          <nav aria-label="La terraza">
            <Jump to="brindis-barra">{demo.action} ↓</Jump>
            <Jump to="datos-brindis">Ver el programa</Jump>
          </nav>
        </div>
        <Skyline />
      </header>
      <RooftopBar demo={demo} flavour={flavour} onMix={setFlavour} />
      <div className="azotea-neon">
        <span className="azotea-label">La noche comienza en</span>
        <Countdown demo={demo} />
      </div>
      <div
        className="azotea-floors"
        id="datos-brindis"
        tabIndex={-1}
        role="region"
        aria-label="Datos del evento"
      >
        <article>
          <span className="azotea-label">Nos vemos arriba</span>
          <h3>{site.name}</h3>
          <DateText demo={demo} />
          <p>
            {site.area} · {demo.city}
          </p>
          <Directions demo={demo} site={site} />
          <p>{access}</p>
          <Calendar demo={demo} label="Agendar la noche" />
        </article>
        <div>
          <Photograph
            demo={demo}
            scene="-detail"
            alt="Las copas del brindis sobre la terraza"
          />
          <dl>
            {agenda.map(({ label, date }) => (
              <div key={label}>
                <dt>
                  <Time date={date} />
                </dt>
                <dd>{label}</dd>
              </div>
            ))}
          </dl>
          <p>{demo.dress}</p>
        </div>
      </div>
      <section className="azotea-reserve" aria-label="Tu lugar en la terraza">
        <aside>
          <span className="azotea-label">Una mesa para todos</span>
          <Photograph
            demo={demo}
            scene="-story-2"
            alt="Irene y Félix con sus invitados"
          />
          <p>{gifts}</p>
        </aside>
        <div>
          <div className="azotea-order" aria-live="polite">
            {attending ? (
              <>
                <span
                  className="azotea-picked"
                  style={{ "--drink": mixers[flavour] } as CSSProperties}
                >
                  Tu brindis de{" "}
                  {demo.moments[flavour][0].toLocaleLowerCase("es-CO")}
                </span>
                <Jump to="brindis-barra">Cambiar sabor ↑</Jump>
              </>
            ) : (
              <span>Brindaremos por ti desde la terraza.</span>
            )}
          </div>
          <DemoConfirmation
            demo={demo}
            attending={attending}
            onAttendanceChange={setAttending}
            detail={`Para el brindis elijo ${demo.moments[flavour][0].toLocaleLowerCase("es-CO")}.`}
          />
        </div>
      </section>
      <DemoGallery demo={demo} />
    </div>
  );
}
