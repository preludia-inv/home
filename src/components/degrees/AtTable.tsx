import { useId, useState } from "react";
import { Countdown, Jump, type DemoProps } from "../demo-parts";
import { DemoConfirmation } from "../DemoGuestDetails";
import { DemoGallery } from "../DemoGallery";
import { WeddingDate } from "../wedding-parts";
import { Agenda, Portrait, Venue } from "./Details";

function Cloche({ dish, open }: { dish: number; open: boolean }) {
  const silver = useId();
  return (
    <svg className="citrus-dish" viewBox="0 0 400 295" aria-hidden="true">
      <defs>
        <linearGradient id={silver}>
          <stop stopColor="#4e5855" />
          <stop offset=".2" stopColor="#e9ede8" />
          <stop offset=".35" stopColor="#8a9891" />
          <stop offset=".63" stopColor="#fffdf3" />
          <stop offset=".8" stopColor="#c9ccc4" />
          <stop offset="1" stopColor="#666a63" />
        </linearGradient>
      </defs>
      <ellipse
        cx="207"
        cy="249"
        rx="183"
        ry="36"
        fill="#1c362c"
        opacity=".14"
      />
      <ellipse cx="200" cy="238" rx="176" ry="35" fill="#d2c1a7" />
      <ellipse
        cx="200"
        cy="230"
        rx="184"
        ry="34"
        fill="#fbfcf5"
        stroke="#c1a991"
        strokeWidth="2"
      />
      <ellipse
        cx="200"
        cy="227"
        rx="148"
        ry="24"
        stroke="#31533d"
        strokeWidth="2"
        fill="#eee6cc"
      />
      {dish === 0 &&
        [0, 1, 2, 3, 4, 5, 6].map((i) => (
          <g
            key={i}
            transform={
              "translate(" +
              (102 + (i % 4) * 57 + (i >= 4 ? 34 : 0)) +
              " " +
              (i >= 4 ? 187 : 214) +
              ") rotate(" +
              (i % 2 ? -17 : 13) +
              ")"
            }
          >
            <rect
              x="-29"
              y="-18"
              width="64"
              height="33"
              rx="6"
              fill="#ffb530"
              stroke="#ce680f"
              strokeWidth="4"
              strokeDasharray="4 2"
            />
            <ellipse cy="-4" rx="21" ry="12" fill="#ffdb81" />
          </g>
        ))}
      {dish === 1 && (
        <>
          <path
            d="M84 223Q129 140 218 167T312 219Q178 250 84 223"
            fill="#e2ae6f"
          />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <g
              key={i}
              transform={
                "translate(" +
                (113 + i * 27) +
                " " +
                (200 - Math.sin(i) * 17) +
                ") rotate(" +
                (i % 2 ? -18 : 26) +
                ")"
              }
            >
              <path d="M-6 0H6V22H-6Z" fill="#f4c78c" />
              <path d="M-18 0A18 14 0 0 1 18 0Z" fill="#8e411d" />
            </g>
          ))}
        </>
      )}
      {dish === 2 && (
        <g stroke="#c95b23" strokeWidth="3">
          <path
            d="M78 223Q115 159 296 187L315 218Q207 252 78 223Z"
            fill="#f39269"
          />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              d="M0 0Q0 21 24 39"
              fill="none"
              transform={"translate(" + (129 + i * 26) + " 185)"}
            />
          ))}
          <path
            fill="#fada41"
            stroke="#fffbc2"
            strokeWidth="5"
            d="M160 185A38 38 0 0 1 236 185H160Z"
          />
          <path
            stroke="#fffbc2"
            fill="none"
            d="M198 184V147M198 184L173 159M198 184L223 159"
          />
        </g>
      )}
      <g fill="#466729">
        <path d="M230 193Q269 156 296 159Q273 193 230 193M230 193Q219 154 254 144Q254 179 230 193" />
      </g>
      {open &&
        [0, 1, 2].map((i) => (
          <path
            className="citrus-vapor"
            key={i}
            d="M0 0Q16 -9 0 -22T0 -47"
            stroke="#718b77"
            strokeWidth="4"
            fill="none"
            style={{ animationDelay: i * 0.24 + "s" }}
            transform={"translate(" + (151 + i * 33) + " 143)"}
          />
        ))}
      <g
        fill={"url(#" + silver + ")"}
        className="citrus-cover"
        data-lifted={open}
      >
        <circle cx="200" cy="76" r="15" stroke="#737169" />
        <path
          d="M29 223C32 45 368 45 371 223Q200 263 29 223Z"
          stroke="#85857b"
        />
        <path
          d="M22 217Q200 258 378 217V228Q200 268 22 228Z"
          stroke="#87867d"
        />
        <path
          d="M64 191Q82 126 167 107"
          stroke="#fff"
          fill="none"
          strokeLinecap="round"
          opacity=".6"
          strokeWidth="6"
        />
      </g>
    </svg>
  );
}

export function Kitchen({ demo }: DemoProps) {
  const [dish, setDish] = useState(0);
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState("");
  const [title, story] = demo.moments[dish];
  return (
    <div className="degree-art citrus">
      <header className="citrus-coverlet">
        <div className="citrus-label">
          <span>MG</span>
          <strong>{demo.names}</strong>
          <WeddingDate demo={demo} />
        </div>
        <h2>{demo.title}</h2>
        <div className="citrus-card">
          <Portrait demo={demo} />
          <aside>
            <h3>Grado en gastronomía</h3>
            <p>{demo.invitation}</p>
            <Jump to="cocina">Pasar a la mesa ↓</Jump>
          </aside>
        </div>
      </header>
      <article className="citrus-menu" id="cocina" tabIndex={-1}>
        <header>
          <h3>¿Qué te sirvo?</h3>
          <span>Menú de la casa</span>
        </header>
        <nav>
          {demo.moments.map(([name], i) => (
            <button
              type="button"
              key={name}
              aria-pressed={dish === i}
              onClick={() => {
                setDish(i);
                setOpen(false);
              }}
            >
              {["I", "II", "III"][i]} · {name}
            </button>
          ))}
        </nav>
        <div className="citrus-table">
          <Cloche dish={dish} open={open} />
          <button type="button" onClick={() => setOpen(!open)}>
            {open ? "Tapar el plato" : "Levantar la campana"}
          </button>
        </div>
        <aside aria-live="polite">
          {open ? (
            <>
              <strong>{title}</strong>
              <p>{story}</p>
              <button
                type="button"
                onClick={() => setChosen(chosen === title ? "" : title)}
              >
                {chosen === title ? "Quitar mi elección" : "Elegir este plato"}
              </button>
            </>
          ) : (
            <p>
              Hay tres platos familiares bajo la campana. Destapa uno para leer
              su historia y elegirlo para tu cena.
            </p>
          )}
          {chosen && (
            <p>
              Tu elección para la confirmación de prueba: <b>{chosen}</b>.
            </p>
          )}
        </aside>
      </article>
      <section
        id="datos-receta"
        tabIndex={-1}
        aria-label="Datos del evento"
        className="citrus-supper"
      >
        <div>
          <h3>Una cena entre limoneros</h3>
          <WeddingDate demo={demo} />
          <Countdown demo={demo} />
          <Agenda demo={demo} />
          <Venue demo={demo} />
          <p>
            Si tienes alguna restricción alimentaria, cuéntamela antes de la
            cena.
          </p>
        </div>
        <DemoConfirmation
          demo={demo}
          detail={chosen ? "Para mí, " + chosen.toLowerCase() + "." : undefined}
        />
      </section>
      <DemoGallery demo={demo} />
    </div>
  );
}

const pins = ["A", "B", "C"];
export function Circuit({ demo }: DemoProps) {
  const [on, setOn] = useState([false, false, false]);
  const closed = on.every(Boolean);
  const [story, setStory] = useState(0);
  return (
    <div className="degree-art circuit">
      <div className="circuit-banner">
        <nav>
          <span>SL / Ingeniería de sistemas</span>
          <Jump to="panel-codigo">Ir al circuito ↓</Jump>
        </nav>
        <section>
          <header>
            <h2>{demo.title}</h2>
            <strong>{demo.names}</strong>
            <WeddingDate demo={demo} />
          </header>
          <figure>
            <Portrait demo={demo} />
            <figcaption>&lt; promoción 2028 /&gt;</figcaption>
          </figure>
          <p>{demo.invitation}</p>
        </section>
      </div>
      <article
        id="panel-codigo"
        tabIndex={-1}
        className="circuit-panel"
        data-live={closed}
      >
        <h3>Enciende mi aviso</h3>
        <p>Conecta las tres pistas para que la señal llegue a la pantalla.</p>
        <div className="circuit-board">
          <svg
            viewBox="0 0 330 176"
            aria-hidden="true"
            strokeWidth="4"
            fill="none"
          >
            <rect
              x="31"
              y="12"
              width="268"
              height="79"
              rx="7"
              stroke="currentColor"
              opacity=".6"
            />
            <text x="165" y="62" textAnchor="middle" fill="currentColor">
              {closed
                ? "¡ME GRADÚO!"
                : on.map((v) => (v ? "1" : "0")).join(" ")}
            </text>
            {pins.map((pin, i) => (
              <g
                key={pin}
                transform={"translate(" + (55 + i * 110) + " 0)"}
                stroke={on[i] ? "#c6ff59" : "#a1a3be"}
              >
                <path d="M0 176V156M0 118V91" />
                <circle cy="156" r="4" />
                <circle cy="118" r="4" />
                <path
                  d="M0 156V118"
                  style={{
                    transformOrigin: "0px 156px",
                    transform: on[i] ? "rotate(0)" : "rotate(-48deg)",
                  }}
                />
                {on[i] && (
                  <path
                    className="circuit-flux"
                    d="M0 176V91"
                    stroke="#fff"
                    strokeWidth="5"
                  />
                )}
              </g>
            ))}
          </svg>
          <div>
            {pins.map((pin, i) => (
              <button
                type="button"
                aria-pressed={on[i]}
                key={pin}
                onClick={() => {
                  setOn(on.map((state, j) => (i === j ? !state : state)));
                  setStory(i);
                }}
              >
                Pista {pin}
              </button>
            ))}
          </div>
        </div>
        <div className="circuit-log" role="status">
          <span>
            {closed
              ? "¡Me gradúo!"
              : on.filter(Boolean).length + " / 3 conexiones"}
          </span>
          <strong>{demo.moments[story][0]}</strong>
          <p>{demo.moments[story][1]}</p>
          {closed && <Jump to="rsvp-codigo">Confirmar conexión →</Jump>}
        </div>
      </article>
      <div
        className="circuit-event"
        id="datos-codigo"
        tabIndex={-1}
        role="region"
        aria-label="Datos del evento"
      >
        <header>
          <h3>En persona</h3>
          <WeddingDate demo={demo} />
          <Countdown demo={demo} />
        </header>
        <Venue demo={demo} />
        <Agenda demo={demo} />
      </div>
      <DemoGallery demo={demo} />
      <div className="circuit-out">
        <DemoConfirmation demo={demo} />
      </div>
    </div>
  );
}
