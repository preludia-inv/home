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
import "./stitch.css";

const threads = ["#bd5c15", "#427463", "#a42053"];
function Hoop({ color, done }: { color: string; done: boolean }) {
  return (
    <svg viewBox="0 0 320 342" aria-hidden="true" className="hoop">
      <rect x="137" y="3" width="46" height="23" rx="4" fill="#87532b" />
      <path d="M125 10h70m-35-10v22" stroke="#c68d4d" strokeWidth="6" />
      <circle
        cx="160"
        cy="182"
        r="150"
        fill="none"
        stroke="#98602e"
        strokeWidth="16"
      />
      <circle
        cx="160"
        cy="182"
        r="150"
        fill="none"
        stroke="#d89a58"
        strokeWidth="9"
      />
      <circle
        cx="160"
        cy="182"
        r="132"
        fill="none"
        stroke="#a65c42"
        strokeDasharray="4 5"
      />
      <path
        d="M158 284Q183 233 160 140M166 253Q115 204 91 218Q118 260 166 253M168 235Q224 234 231 187Q184 197 168 235"
        fill="none"
        stroke="#426348"
        strokeWidth="4"
        strokeDasharray="6 2"
      />
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 45} 160 142)`}>
          <path
            d="M160 140Q124 78 160 69Q196 78 160 140"
            fill="none"
            stroke="#cea788"
            strokeDasharray="3 3"
            strokeWidth="2"
          />
          {done && (
            <g
              key={color}
              stroke={color}
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
            >
              {[-8, 0, 8].map((x, j) => (
                <path
                  key={x}
                  className="hoop-thread"
                  style={{ animationDelay: i * 0.145 + j * 0.045 + "s" }}
                  pathLength="1"
                  d={`M160 127Q${139 + x} 74 ${160 + x} 79 Q${182 + x} 89 160 127`}
                />
              ))}
            </g>
          )}
        </g>
      ))}
      <circle
        cx="160"
        cy="142"
        r="17"
        fill="#eabb52"
        stroke="#86421a"
        strokeWidth="3"
        strokeDasharray="3 5"
      />
      <text x="160" y="304" textAnchor="middle" fill="#72452b" fontSize="17">
        A · T
      </text>
    </svg>
  );
}

export function Stitch({ demo }: DemoProps) {
  const [thread, setThread] = useState(0);
  const [done, setDone] = useState(false);
  const [name, story] = demo.moments[thread];
  return (
    <div className="anni stitch">
      <section className="stitch-cloth">
        <div className="stitch-intro">
          <span className="anni-note">Nuestro quinto aniversario</span>
          <h2>{demo.title}</h2>
          <figure>
            <Print demo={demo} alt="Alba y Tomás en el jardín" />
            <figcaption>{demo.names}</figcaption>
          </figure>
          <WeddingDate demo={demo} /> · {demo.city}
          <p>{demo.invitation}</p>
        </div>
        <article>
          <Hoop done={done} color={threads[thread]} />
          <h3>Elige el hilo</h3>
          <div className="spools">
            {demo.moments.map(([label], i) => (
              <button
                key={label}
                type="button"
                aria-pressed={thread === i}
                onClick={() => {
                  setThread(i);
                  setDone(false);
                }}
              >
                <i style={{ backgroundColor: threads[i] }} aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
          <button
            className="stitch-needle"
            type="button"
            onClick={() => setDone(!done)}
          >
            {done ? "Deshacer las puntadas" : demo.action}
          </button>
          <div role="status">
            <p>
              {done ? `Flor de color ${name.toLowerCase()} bordada. ` : ""}
              {story}
            </p>
          </div>
        </article>
      </section>
      <nav aria-label="El pañuelo">
        <Jump to="datos-hilo">El jardín ↓</Jump>
        <Jump to="rsvp-hilo">Tu respuesta ↓</Jump>
        <Jump to="album-hilo">Retazos ↓</Jump>
      </nav>
      <section id="datos-hilo" tabIndex={-1} aria-label="Datos del evento">
        <Venue demo={demo} />
        <Print demo={demo} shot="-detail" alt="El bastidor del pañuelo" />
        <aside>
          <h3>Una tarde para bordar</h3>
          <Program demo={demo} />
          <p>{demo.dress}</p>
        </aside>
      </section>
      <div className="stitch-count">
        <Countdown demo={demo} />
      </div>
      <section className="stitch-note">
        <DemoConfirmation
          demo={demo}
          detail={
            done ? `Bordé una flor en tono ${name.toLowerCase()}.` : undefined
          }
        />
        <blockquote>
          <Gifts demo={demo} /> <span>{demo.names}</span>
        </blockquote>
      </section>
      <DemoGallery demo={demo} />
    </div>
  );
}
