import { useState } from "react";
import { asset } from "../config";
import { Calendar, Countdown, DateText, Jump, Place } from "./demo-parts";
import type { DemoProps } from "./demo-parts";
import { DemoConfirmation } from "./DemoGuestDetails";
import { DemoGallery } from "./DemoGallery";
import {
  demoLogistics,
  formatDemoTime,
  googleDemoCalendar,
} from "../lib/demo-logistics";
import "./orbit-invitation.css";

const starChart = ["67 149", "180 68", "282 179"];
const moments = [
  {
    star: "Vega",
    title: "Antes de que lleguen",
    image: "orbita-story-1.webp",
    alt: "Valentina antes de la fiesta, rodeada de luces violetas",
    text: "Antes de que se llene el salón, quiero levantar la vista un segundo. De chiquita buscaba la primera estrella desde la ventana con mi mamá. Hoy la busco para acordarme de todo lo que me trajo hasta aquí.",
  },
  {
    star: "Sirio",
    title: "El vals de los dos",
    image: "orbita-story-2.webp",
    alt: "Valentina en su vestido lavanda bajo las luces de la celebración",
    text: "Mi papá y yo ensayamos en la sala, corriendo la mesa para no tumbarnos nada. Todavía me río cuando recuerdo el primer giro. Si esa noche nos ven mirando al piso, es porque aún estamos contando los pasos.",
  },
  {
    star: "Altair",
    title: "Cuando la pista sea nuestra",
    image: "orbita-detail.webp",
    alt: "Mesa lavanda con luces y decoración inspirada en el cielo nocturno",
    text: "Mis amigas ya tienen la primera canción y se niegan a decírmela. Después del vals de mi papá vienen los abrazos, las fotos movidas y la música que nos sabemos de memoria.",
  },
] as const;

export function Orbit({ demo }: DemoProps) {
  const [selected, setSelected] = useState(0);
  const [found, setFound] = useState([0]);
  const [wish, setWish] = useState(false);
  const { sites, access, agenda, gifts } = demoLogistics(demo);
  function selectStar(index: number) {
    setSelected(index);
    setFound((discovered) =>
      discovered.includes(index) ? discovered : [...discovered, index],
    );
  }
  const moment = moments[selected];
  const atLastStar = selected === moments.length - 1;

  return (
    <div className={`orbit-invitation xv-route orbit-chapter-${selected}`}>
      <header className="orbit-opening">
        <div className="orbit-stardust" aria-hidden="true">
          {Array.from({ length: 17 }, (_, i) => (
            <i
              key={i}
              style={{
                left: `${(33 * i) % 95}%`,
                top: `${(i * 71) % 93}%`,
                animationDelay: `${i * -0.25}s`,
              }}
            />
          ))}
        </div>
        <figure className="orbit-opening-portrait">
          <img
            src={asset("images/portraits/orbita.webp")}
            alt="Valentina, de vestido lila, con su familia bajo un cielo de planetas"
            width="1254"
            height="1254"
            fetchPriority="high"
            decoding="async"
          />
          <span className="orbit-opening-ring" aria-hidden="true" />
        </figure>
        <div className="orbit-opening-copy">
          <p className="orbit-caption">
            <span aria-hidden="true">✦</span> Mis quince años
          </p>
          <h2>{demo.title}</h2>
          <DateText demo={demo} />
          <nav aria-label="Recorrer la invitación de Valentina">
            <Jump to="carta-astral">
              Explorar la constelación <span aria-hidden="true">✦</span>
            </Jump>
            <Jump to="orbit-fecha">Ver fecha y lugar</Jump>
          </nav>
        </div>
      </header>

      <section
        className="orbit-letter"
        id="carta-astral"
        aria-labelledby="orbit-letter-title"
        tabIndex={-1}
      >
        <div aria-hidden="true" className="orbit-letter-mark">
          ✴
        </div>
        <h3 id="orbit-letter-title">Siempre miré hacia arriba.</h3>
        <p>
          En casa apagábamos las luces del balcón para ver mejor el cielo.
          Quería que mis quince se parecieran un poquito a esas noches, con
          tiempo para mirar y todas las personas que quiero cerca.
        </p>
        <p>
          Te guardé un lugar.
          <br />
          <i>Valentina</i>
        </p>
      </section>

      <section
        className="orbit-constellation"
        aria-labelledby="orbit-sky-title"
      >
        <div className="orbit-chart">
          <div className="orbit-chart-title">
            <h3 id="orbit-sky-title">El cielo de esa noche</h3>
            <p>Elige una estrella para leer mi historia.</p>
            <output>
              {found.length === 3
                ? "Constelación completa"
                : `${found.length} de 3 estrellas`}
            </output>
          </div>
          <div
            className="orbit-chart-map"
            role="group"
            aria-label="Estrellas del relato"
          >
            <svg
              viewBox="0 0 360 270"
              aria-hidden="true"
              focusable="false"
              preserveAspectRatio="none"
            >
              <path d={`M${starChart.join(" ")}Z`} />
              {found.slice(1).map((star, index) => (
                <path
                  key={star}
                  className="orbit-path"
                  pathLength={1}
                  d={`M${starChart[found[index]]} ${starChart[star]}`}
                />
              ))}
              {found.length === starChart.length && (
                <path
                  className="orbit-path orbit-close"
                  pathLength={1}
                  d={`M${starChart[found[found.length - 1]]} ${starChart[found[0]]}`}
                />
              )}
              <ellipse
                cx="180"
                cy="132"
                rx="137"
                ry="96"
                transform="rotate(-16 180 132)"
              />
              <circle cx="41" cy="72" r="2" />
              <circle cx="123" cy="193" r="1.7" />
              <circle cx="218" cy="160" r="2" />
              <circle cx="308" cy="75" r="2" />
              <circle cx="256" cy="222" r="1.5" />
              <circle cx="310" cy="224" r="1.2" />
            </svg>
            {moments.map(({ star }, index) => (
              <button
                key={star}
                data-found={found.includes(index)}
                type="button"
                aria-pressed={selected === index}
                aria-controls="orbit-moment"
                onClick={() => selectStar(index)}
                className={`orbit-star orbit-star-${index}`}
              >
                <span aria-hidden="true">✦</span>
                {star}
              </button>
            ))}
          </div>
        </div>

        <article
          className="orbit-telescope"
          id="orbit-moment"
          aria-labelledby="orbit-moment-title"
        >
          <figure className="orbit-story-portrait" key={moment.image}>
            <img
              src={asset(`images/portraits/${moment.image}`)}
              alt={moment.alt}
              width="882"
              height={atLastStar ? 438 : 885}
              loading="lazy"
              decoding="async"
            />
          </figure>
          <div className="orbit-story-copy">
            <div aria-live="polite" aria-atomic="true">
              <p className="orbit-caption">Coordenadas de {moment.star}</p>
              <h4 id="orbit-moment-title">{moment.title}</h4>
              <p>{moment.text}</p>
            </div>
            <div className="orbit-story-actions">
              <button
                className="orbit-next"
                type="button"
                onClick={() => selectStar((selected + 1) % moments.length)}
              >
                {atLastStar ? "Volver a Vega" : "Siguiente estrella"}{" "}
                <span aria-hidden="true">→</span>
              </button>
              {atLastStar && (
                <Jump to="orbit-fecha">
                  Ver los detalles de la fiesta{" "}
                  <span aria-hidden="true">↓</span>
                </Jump>
              )}
            </div>
          </div>
        </article>
      </section>

      <DemoGallery demo={demo} />
      <section
        className="orbit-reception"
        id="orbit-fecha"
        aria-labelledby="orbit-date-title"
        tabIndex={-1}
      >
        <div className="orbit-reception-date">
          <p className="orbit-caption">
            <span aria-hidden="true">✦</span> La noche de mis quince
          </p>
          <h3 id="orbit-date-title">Fecha y lugar</h3>
          <DateText demo={demo} />
          <Place demo={demo} />
          <p>
            {sites[0].area} · {access}
          </p>
          <a
            href={googleDemoCalendar(demo, sites[0])}
            target="_blank"
            rel="noreferrer"
          >
            Google Calendar ↗
          </a>
          <Calendar demo={demo} />
          <Countdown demo={demo} />
        </div>
        <div className="orbit-reception-agenda">
          <h3>Itinerario</h3>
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
          <p>
            <strong>Vestuario.</strong> {demo.dress}
          </p>
          {gifts && (
            <p>
              <strong>Regalos.</strong> {gifts}
            </p>
          )}
          <div className="orbit-confirm">
            <Jump to="rsvp-orbita">
              Confirmar asistencia <span aria-hidden="true">↘</span>
            </Jump>
          </div>
        </div>
      </section>
      <section
        className="orbit-goodnight"
        aria-labelledby="orbit-goodnight-title"
      >
        <div className="orbit-wish-sky" aria-hidden="true" data-lit={wish}>
          <span>✦</span>
          {wish &&
            Array.from({ length: 12 }, (_, index) => (
              <i
                key={index}
                style={{ transform: `rotate(${index * 30}deg)` }}
              />
            ))}
        </div>
        <button
          type="button"
          className="orbit-wish"
          aria-pressed={wish}
          onClick={() => setWish((previous) => !previous)}
        >
          <span aria-hidden="true">✦</span>
          {wish ? "Tu estrella está encendida" : "Encender mi estrella"}
        </button>
        <h3 id="orbit-goodnight-title">La última estrella es tuya.</h3>
        <p>
          Cuando se apaguen las luces, mira hacia arriba una vez más conmigo.
          Voy a querer acordarme de quién estaba a mi lado.
        </p>
        <p>
          <i>Valentina</i>
        </p>
        <DemoConfirmation demo={demo} />
      </section>
    </div>
  );
}
