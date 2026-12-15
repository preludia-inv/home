import { useState } from "react";
import type { CSSProperties } from "react";
import { asset } from "../config";
import { demoLogistics } from "../lib/demo-logistics";
import { DemoConfirmation } from "./DemoGuestDetails";
import { DemoGallery } from "./DemoGallery";
import { Calendar, Countdown, Jump, type DemoProps } from "./demo-parts";
import { Directions, Time, WeddingDate } from "./wedding-parts";
import "./reunions.css";

function Moment({
  demo,
  frame = "",
  alt,
}: DemoProps & { frame?: string; alt: string }) {
  return (
    <img
      src={asset("images/portraits/" + demo.id + frame + ".webp")}
      width="620"
      height="620"
      loading={frame ? "lazy" : "eager"}
      alt={alt}
    />
  );
}

const snacks = ["Limonada", "Pan", "Torta"];
function Basket({ packed }: { packed: number[] }) {
  return (
    <svg className="sunday-basket" viewBox="0 0 360 263" aria-hidden="true">
      <defs>
        <pattern
          id="wicker"
          width="28"
          height="22"
          patternUnits="userSpaceOnUse"
        >
          <rect width="28" height="22" fill="#ac5026" />
          <path
            d="M1 6H26M-13 17H12M16 17H41"
            stroke="#ea994d"
            strokeWidth="9"
          />
          <path
            d="M2 3H25M-13 14H11M17 14H41"
            stroke="#ffc075"
            strokeWidth="2"
          />
        </pattern>
      </defs>
      <ellipse
        cx="180"
        cy="242"
        rx="136"
        ry="12"
        fill="#533312"
        opacity=".17"
      />
      <path d="M57 131 Q180 84 303 131 L274 218H85Z" fill="#783815" />
      <path
        d="M81 155 C83 -17 277 -17 279 155"
        stroke="#89431e"
        strokeWidth="15"
        fill="none"
      />
      <path
        d="M81 155 C83 -17 277 -17 279 155"
        stroke="#eba759"
        strokeWidth="10"
        strokeDasharray="8 2"
        fill="none"
      />
      <g transform="rotate(-14 122 170)">
        <g className="packed-item" data-in={packed.includes(0)}>
          <path
            d="M104 38H133V74Q150 83 150 98V184H85V98Q85 84 104 74Z"
            fill="#a4cfc1"
            stroke="#23574d"
            strokeWidth="4"
          />
          <path d="M91 103H144V181H91Z" fill="#ffdd62" />
          <rect x="99" y="30" width="38" height="14" rx="4" fill="#b02e18" />
          <path
            d="M112 48V74L96 92"
            fill="none"
            stroke="white"
            strokeWidth="5"
          />
          <circle cx="118" cy="124" r="17" fill="#fff2ba" />
          <circle cx="118" cy="124" r="12" fill="#e59e08" />
        </g>
      </g>
      <g transform="rotate(20 236 159)">
        <g className="packed-item" data-in={packed.includes(1)}>
          <rect
            x="202"
            y="12"
            width="65"
            height="204"
            rx="35"
            fill="#e98c35"
            stroke="#883712"
            strokeWidth="4"
          />
          {[36, 65, 94, 123].map((y) => (
            <path
              key={y}
              d={`M211 ${y + 16}q12-25 46-16q-21 22-46 16`}
              fill="#ffda8d"
            />
          ))}
        </g>
      </g>
      <g className="packed-item" data-in={packed.includes(2)}>
        <path
          d="M138 90H223L232 163H130Z"
          fill="#e6921e"
          stroke="#953f10"
          strokeWidth="4"
        />
        <path d="M132 121L227 119" stroke="#a72910" strokeWidth="9" />
        <path
          d="M132 90Q146 67 178 76Q216 68 229 89L221 107Q212 93 205 103Q189 115 177 99Q164 91 154 102Q141 115 132 90"
          fill="#fffaf1"
        />
        <circle cx="180" cy="73" r="13" fill="#c62b14" />
        <path
          d="M180 70Q177 52 197 47"
          stroke="#264f29"
          strokeWidth="4"
          fill="none"
        />
      </g>
      <path
        d="M57 138Q176 163 303 138L272 231Q185 254 88 231Z"
        fill="url(#wicker)"
        stroke="#803912"
        strokeWidth="4"
      />
      <path
        d="M54 134Q180 157 306 134"
        fill="none"
        stroke="#7c300f"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path
        d="M54 132Q180 155 306 132"
        fill="none"
        stroke="#ffb663"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M180 154C111 117 120 188 180 160C244 191 246 115 180 154L160 219L181 199L196 218Z"
        fill="#b72f1a"
        stroke="#882713"
        strokeWidth="3"
      />
    </svg>
  );
}

export function Picnic({ demo }: DemoProps) {
  const [packed, setPacked] = useState<number[]>([]);
  const [latest, setLatest] = useState(0);
  const {
    sites: [site],
    agenda,
    access,
  } = demoLogistics(demo);
  const selection = packed.map((i) => snacks[i].toLowerCase());
  const menu = new Intl.ListFormat("es").format(selection);
  return (
    <div className="sunday">
      <header className="sunday-sun">
        <div>
          <span>Un pícnic con amigos · {demo.city}</span>
          <h2>{demo.title}</h2>
          <p>{demo.invitation}</p>
          <Jump to="cesta">Preparar mi cesta ↓</Jump>
        </div>
        <figure>
          <Moment
            demo={demo}
            alt="Los cuatro vecinos del quinto compartiendo una tarde en el jardín"
          />
          <figcaption>
            {demo.names} · <WeddingDate demo={demo} />
          </figcaption>
          <svg viewBox="0 0 100 100" aria-hidden="true">
            {Array.from({ length: 12 }, (_, i) => (
              <ellipse
                key={i}
                cx="50"
                cy="26"
                rx="9"
                ry="23"
                fill="#fffdf4"
                transform={`rotate(${i * 30} 50 50)`}
              />
            ))}
            <circle cx="50" cy="50" r="19" fill="#ffad0d" />
          </svg>
        </figure>
      </header>
      <section className="sunday-packing" tabIndex={-1} id="cesta">
        <div>
          <h3>¿Qué llevamos?</h3>
          <p>Toca lo que quieras compartir. Toca otra vez para sacarlo.</p>
          <div className="sunday-taps">
            {snacks.map((snack, i) => (
              <button
                type="button"
                key={snack}
                aria-pressed={packed.includes(i)}
                onClick={() => {
                  setLatest(i);
                  setPacked((list) =>
                    list.includes(i)
                      ? list.filter((n) => n !== i)
                      : [...list, i],
                  );
                }}
              >
                <span aria-hidden="true">{packed.includes(i) ? "−" : "+"}</span>
                {snack}
              </button>
            ))}
          </div>
          <p className="sunday-thought" key={latest}>
            {demo.moments[latest][1]}
          </p>
        </div>
        <div>
          <Basket packed={packed} />
          <output>
            {menu ? "Llevo " + menu + "." : "Con tu compañía basta."}
          </output>
          <Jump to="rsvp-mantel">Reservar sitio en el mantel ↓</Jump>
        </div>
      </section>
      <div
        className="sunday-list"
        tabIndex={-1}
        id="datos-mantel"
        role="region"
        aria-label="Datos del evento"
      >
        <div>
          <h3>Busca los cuadros rojos.</h3>
          <p>
            <b>{site.name}</b>
            <br />
            {site.area} · {demo.city}
          </p>
          <p>{access}</p>
          <Directions demo={demo} site={site} />
        </div>
        <article>
          <WeddingDate demo={demo} />
          {agenda.map(({ label, date }) => (
            <p key={label}>
              <Time date={date} /> {label}
            </p>
          ))}
          <p>{demo.dress}</p>
          <Calendar demo={demo} label="Anotar el pícnic" />
        </article>
        <Moment
          demo={demo}
          frame="-detail"
          alt="Pan, limonada y torta sobre nuestro mantel de cuadros"
        />
      </div>
      <DemoGallery demo={demo} />
      <section className="sunday-reply">
        <div>
          <Moment
            demo={demo}
            frame="-story-2"
            alt="Dos vecinos tocando la guitarra"
          />
          <Countdown demo={demo} />
        </div>
        <DemoConfirmation
          demo={demo}
          detail={menu ? "Para compartir llevo " + menu + "." : undefined}
        />
      </section>
    </div>
  );
}

const sides = [
  [5],
  [1, 9],
  [1, 5, 9],
  [1, 3, 7, 9],
  [1, 3, 5, 7, 9],
  [1, 3, 4, 6, 7, 9],
];
const roles = [
  "Estratega",
  "Capitán de equipo",
  "Coleccionista de dados",
  "Maestro de reglas",
  "Cronista",
  "Guardián del reloj",
];
const turns = [
  [0, 0],
  [-90, 0],
  [0, -90],
  [0, 90],
  [90, 0],
  [0, 180],
];
export function Dice({ demo }: DemoProps) {
  const [state, setState] = useState({ roll: 0, face: 0 });
  const { roll, face } = state;
  const [x, y] = turns[face];
  const {
    sites: [site],
    agenda,
    access,
  } = demoLogistics(demo);
  const throwDice = () =>
    setState({ roll: roll + 1, face: Math.floor(Math.random() * 6) });
  return (
    <div className="board-night">
      <header className="board-cover">
        <div>
          <span>
            {demo.names} / {demo.city}
          </span>
          <h2>{demo.title}</h2>
          <WeddingDate demo={demo} /> · <Time date={site.arrival} />
        </div>
        <Moment demo={demo} alt="El club alrededor de su tablero favorito" />
        <nav aria-label="Partida de bienvenida">
          <p>{demo.invitation}</p>
          <Jump to="partida">Probar suerte ↘</Jump>
          <Jump to="datos-tablero">Ver horarios ↘</Jump>
        </nav>
      </header>
      <section className="board-game" id="partida" tabIndex={-1}>
        <div>
          <h3>El dado elige tu papel.</h3>
          <p>
            Una tirada, seis posibles misiones. Puedes volver a lanzar si
            quieres probar otra.
          </p>
          <div className="die-stage" aria-hidden="true">
            <div
              className="die-solid"
              style={{
                transform: `rotateX(${roll * 720 + x}deg) rotateY(${roll * 720 + y}deg)`,
              }}
            >
              {sides.map((side, i) => (
                <div
                  key={i}
                  style={{
                    transform: `rotateY(${-turns[i][1]}deg) rotateX(${-turns[i][0]}deg) translateZ(var(--half))`,
                  }}
                >
                  {side.map((dot) => (
                    <i
                      key={dot}
                      style={{
                        gridArea: `${Math.ceil(dot / 3)}/${((dot - 1) % 3) + 1}`,
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
          <button type="button" onClick={throwDice}>
            {roll ? "Volver a lanzar" : "Lanzar el dado"} ↻
          </button>
        </div>
        <div className="board-path">
          <ol aria-label="Las seis misiones">
            {roles.map((role, i) => (
              <li
                key={role}
                aria-current={roll > 0 && face === i ? "step" : undefined}
              >
                <b>0{i + 1}</b>
                {role}
              </li>
            ))}
            <li
              className="board-pawn"
              aria-hidden="true"
              style={
                {
                  "--col": face % 3,
                  "--row": Math.floor(face / 3),
                } as CSSProperties
              }
              data-active={!!roll}
            >
              <i />
            </li>
          </ol>
          <div aria-live="polite" className="board-result">
            {roll > 0 ? (
              <div key={roll}>
                <strong>
                  Salió el {face + 1} · {roles[face]}
                </strong>
                <p>
                  {face < 3
                    ? demo.moments[face][1]
                    : [
                        "Explica la primera regla con un ejemplo.",
                        "Inventa un apodo para cada equipo.",
                        "Vigila el minuto final de cada turno.",
                      ][face - 3]}
                </p>
                <Jump to="rsvp-tablero">Me quedo con esta misión →</Jump>
              </div>
            ) : (
              <p>
                Tu misión aparecerá aquí. También puedes venir solo a mirar y a
                tomar café.
              </p>
            )}
          </div>
        </div>
      </section>
      <article
        className="board-meet"
        tabIndex={-1}
        id="datos-tablero"
        aria-label="Datos del evento"
      >
        <header>
          <span>Primera ronda</span>
          <h3>{site.name}</h3>
          <p>
            {site.area} · {demo.city}
          </p>
          <p>{access}</p>
          <Directions demo={demo} site={site} />
        </header>
        <dl>
          {agenda.map(({ date, label }) => (
            <div key={label}>
              <dt>
                <Time date={date} />
              </dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
        <div>
          <WeddingDate demo={demo} />
          <Countdown demo={demo} />
          <p>{demo.dress}</p>
          <Calendar demo={demo} label="Guardar el viernes" />
        </div>
      </article>
      <div className="board-checkin">
        <DemoConfirmation
          demo={demo}
          detail={
            roll ? "Mi misión en la mesa es «" + roles[face] + "»." : undefined
          }
        />
        <aside>
          <Moment
            demo={demo}
            frame="-story-2"
            alt="El club celebra la victoria de la última partida"
          />
          <p>
            La mesa la hacemos entre todos. Si tienes un juego guardado en casa,
            tráelo.
          </p>
        </aside>
      </div>
      <DemoGallery demo={demo} />
    </div>
  );
}
