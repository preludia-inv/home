import { useState, type CSSProperties } from "react";
import { asset } from "../config";
import { demoLogistics } from "../lib/demo-logistics";
import { Calendar, Countdown, Jump, type DemoProps } from "./demo-parts";
import { Directions, Time, WeddingDate } from "./wedding-parts";
import { DemoGallery } from "./DemoGallery";
import { DemoConfirmation } from "./DemoGuestDetails";
import "./gatherings.css";

function kit({ demo: d }: DemoProps) {
  const {
    agenda,
    access,
    sites: [site],
  } = demoLogistics(d);
  const photo = (suffix = "" as "" | "-story-1" | "-story-2" | "-detail") => (
    <img
      className="gathering-photo"
      loading={suffix ? "lazy" : "eager"}
      alt={suffix ? "Recuerdo de " + d.names : d.names}
      src={asset("images/portraits/" + d.id + suffix + ".webp")}
      width={620}
      height={620}
    />
  );
  const clock = <Countdown demo={d} />;
  const date = (
    <div className="meeting-day">
      <WeddingDate demo={d} /> · <Time date={site.arrival} />
    </div>
  );
  const where = (
    <div className="meeting-map">
      <h3>{d.venue}</h3>
      <p>
        {site.area} · {d.city}
      </p>
      <p>{access}</p>
      <Directions demo={d} site={site} />
    </div>
  );
  const plan = (
    <ol className="meeting-plan">
      {agenda.map(({ date, label }) => (
        <li key={label}>
          <Time date={date} />
          <span>{label}</span>
        </li>
      ))}
    </ol>
  );
  const dress = <p className="meeting-pack">{d.dress}</p>;
  const save = (
    <div className="meeting-save">
      <Calendar demo={d} label="Guardar la fecha" />
    </div>
  );
  const album = <DemoGallery demo={d} />;
  const data = {
    id: "datos-" + d.id,
    tabIndex: -1,
    "aria-label": "Datos del evento",
  };
  const jump = (label: string) => <Jump to={data.id}>{label}</Jump>;
  const go = (label: string) => <Jump to={"rsvp-" + d.id}>{label}</Jump>;
  const form = (detail?: string) => (
    <DemoConfirmation demo={d} detail={detail} />
  );
  return {
    d,
    photo,
    clock,
    date,
    where,
    plan,
    dress,
    save,
    album,
    data,
    jump,
    go,
    form,
  };
}

function Camp(props: DemoProps) {
  const {
    d,
    photo,
    clock,
    date,
    where,
    plan,
    dress,
    save,
    album,
    data,
    jump,
    go,
    form,
  } = kit(props);
  const [fire, light] = useState(0);
  return (
    <div className="meet-gather ember">
      <header>
        <div>
          <small>{d.names} · Salento</small>
          <h2>{d.title}</h2>
          {date}
          <p>{d.invitation}</p>
          <Jump to="brasas">Nos vemos junto al fuego ↓</Jump>
        </div>
        {photo()}
      </header>
      <section className="embers" id="brasas" tabIndex={-1} data-light={fire}>
        <div className="ember-night" aria-hidden="true">
          {Array.from({ length: 22 }, (_, i) => (
            <i
              key={i}
              style={{
                left: ((i * 29 + 7) % 99) + "%",
                top: ((i * 7 + 2) % 45) + "%",
                animationDelay: i * 0.13 + "s",
              }}
            />
          ))}
          <svg viewBox="0 0 500 300">
            <path
              fill="#153732"
              d="M0 153 95 55 213 160 323 120 430 42 500 147V300H0Z"
            />
            <path
              fill="#081c1e"
              d="M0 175 129 127 261 192 382 104 500 178V300H0Z"
            />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <path
                key={i}
                fill="#061416"
                transform={
                  "translate(" +
                  [5, 64, 105, 349, 404, 447][i] +
                  " " +
                  [120, 152, 170, 177, 145, 95][i] +
                  ")"
                }
                d="M25 0 0 66H12L-9 102H21V134H28V102H58L38 66H49Z"
              />
            ))}
            <ellipse fill="#060f10" cx="250" cy="263" rx="174" ry="22" />
            <g className="ember-flame">
              {[0, 1, 2].map((i) => (
                <path
                  key={i}
                  fill={["#e14319", "#f99526", "#ffe69b"][i]}
                  d={
                    [
                      "M250 256Q161 246 218 155L226 188Q264 147 240 96Q284 121 279 180L294 157Q340 240 250 256",
                      "M251 254Q195 247 229 197Q237 219 262 155Q320 250 251 254",
                      "M252 253Q223 245 255 205Q288 253 252 253",
                    ][i]
                  }
                />
              ))}
            </g>
            <path
              d="M187 241 303 270M312 241 194 270"
              stroke="#a66440"
              strokeWidth="14"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <aside>
          <h3>
            {
              [
                "Que no se apague",
                "Ya prendió la leña",
                "Arrímate un poco",
                "Ahora sí, pide un deseo",
              ][fire]
            }
          </h3>
          <p aria-live="polite">
            {
              [
                "Tres soplos para encender la noche.",
                "Ya huele a cedro. Pasa la manta.",
                "Se oye la guitarra del otro lado.",
                "Que nuestra próxima aventura también empiece con un «¿y si vamos?»",
              ][fire]
            }
          </p>
          <button className="meet-btn" onClick={() => light((fire + 1) % 4)}>
            {fire === 3
              ? "Volver a encender"
              : "Avivar el fuego · " + (fire + 1) + "/3"}
          </button>
          {jump("Cómo llegar al campamento ↘")}
        </aside>
      </section>
      <article {...data}>
        {where}
        <div>
          {date}
          {plan}
          {save}
        </div>
        <aside>
          {photo("-detail")}
          {dress}
        </aside>
      </article>
      {album}
      <footer>
        <div>
          <h3>Hasta que salgan las estrellas</h3>
          {clock}
          {go("Guardar mi lugar")}
        </div>
        {form()}
      </footer>
    </div>
  );
}

function Pasta(props: DemoProps) {
  const {
    d,
    photo,
    clock,
    date,
    where,
    plan,
    dress,
    save,
    album,
    data,
    jump,
    go,
    form,
  } = kit(props);
  const [sauce, set] = useState(0);
  return (
    <div className="meet-gather trattoria">
      <nav>
        <span>{d.names}</span>
        {jump("Reservas y horario")}
        {go("Me apunto")}
      </nav>
      <header>
        {photo()}
        <div>
          <small>La cocina abre el domingo</small>
          <h2>{d.title}</h2>
          <p>{d.invitation}</p>
          {date}
        </div>
      </header>
      <article
        className="sauce"
        style={
          {
            "--sauce": ["#638532", "#cc4425", "#edb93b"][sauce],
          } as CSSProperties
        }
      >
        <div>
          <h3>¿Qué salsa te preparo?</h3>
          <p>Escoge el toque final para tus tallarines.</p>
          <ul>
            {d.moments.map(([s], i) => (
              <li key={s}>
                <button aria-pressed={i === sauce} onClick={() => set(i)}>
                  {s}
                  <b>{sauce === i ? "✓" : "+"}</b>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <figure>
          <svg viewBox="0 0 310 310" aria-hidden="true">
            <circle cx="155" cy="155" r="151" fill="#fffbec" />
            <circle
              cx="155"
              cy="155"
              r="132"
              stroke="#40624c"
              strokeDasharray="2 7"
              strokeWidth="9"
              fill="none"
            />
            <circle cx="155" cy="155" r="108" fill="#e8dfc8" />
            {Array.from({ length: 24 }, (_, i) => (
              <ellipse
                key={i}
                cx={151 + (i % 4) * 4}
                cy="155"
                rx={52 + i * 1.7}
                ry={85 - i}
                fill="none"
                transform={"rotate(" + i * 28 + " 155 155)"}
                stroke={i % 2 ? "#d2923c" : "#ffc967"}
                strokeWidth="7"
              />
            ))}
            <g key={sauce} className="sauce-show">
              <path
                fill="var(--sauce)"
                d="M91 107Q128 96 151 80Q191 66 203 117T225 183Q164 256 135 219Q111 204 86 179T91 107"
              />
              {Array.from({ length: 16 }, (_, i) => (
                <ellipse
                  key={i}
                  cx={130 + (i % 3) * 16}
                  cy={105 + (i % 4) * 10}
                  rx="3"
                  ry="9"
                  fill={i % 3 ? "#fff0c3" : "#324835"}
                  transform={"rotate(" + i * 47 + " 155 155)"}
                />
              ))}
            </g>
          </svg>
          <figcaption>
            Plato {sauce + 1} · {d.moments[sauce][0]}
          </figcaption>
        </figure>
      </article>
      <section {...data}>
        <div>
          {clock}
          {plan}
          {dress}
        </div>
        <div>
          {where}
          {save}
        </div>
      </section>
      <div className="table-seat">
        {photo("-story-1")}
        {form("Para mí, " + d.moments[sauce][0].toLowerCase() + ".")}
      </div>
      {album}
    </div>
  );
}

function Rink(props: DemoProps) {
  const {
    d,
    photo,
    clock,
    date,
    where,
    plan,
    dress,
    save,
    album,
    data,
    jump,
    go,
    form,
  } = kit(props);
  const [laps, skate] = useState(0);
  return (
    <div className="meet-gather roller">
      <header>
        <aside>
          {date}
          <p>{d.invitation}</p>
          {jump("Horario de pista")}
        </aside>
        <h2>{d.title}</h2>
        {photo()}
        <b>{d.names} ✷</b>
      </header>
      <section className="skate">
        <div className="roller-track">
          <div className="roller-sign">
            <strong>{laps.toString().padStart(2, "0")}</strong> vueltas
          </div>
          <span
            className="lap-skate"
            aria-hidden="true"
            style={{ offsetDistance: laps * 100 + "%" }}
          >
            <svg viewBox="0 0 100 95">
              <path
                fill="#ffdd33"
                stroke="#170d57"
                strokeWidth="5"
                d="M10 7H52L57 39 88 49Q98 60 90 69H12Z"
              />
              <path
                stroke="#170d57"
                strokeWidth="4"
                d="M38 19H56M38 29H58M39 39H62M6 65H92"
              />
              <circle
                fill="#ee388b"
                stroke="#170d57"
                strokeWidth="4"
                cx="25"
                cy="80"
                r="10"
              />
              <circle
                fill="#ee388b"
                stroke="#170d57"
                strokeWidth="4"
                cx="72"
                cy="80"
                r="10"
              />
            </svg>
          </span>
        </div>
        <div>
          <small>Calentamiento</small>
          <h3>Sigue el patín</h3>
          <button
            className="meet-btn"
            onClick={(event) => {
              const section = event.currentTarget.closest(".skate");
              const track = section
                ?.querySelector(".roller-track")
                ?.getBoundingClientRect();
              if (
                track &&
                (track.top < 95 || track.bottom > window.innerHeight - 35)
              ) {
                section?.scrollIntoView({
                  block: "center",
                  behavior: "instant",
                });
              }
              skate(laps + 1);
            }}
          >
            {laps ? "Otra vuelta" : "Dar una vuelta"} ↻
          </button>
          <p aria-live="polite">
            {
              [
                "Te espero en la línea de salida.",
                "¡Sin tocar la baranda!",
                "Casi volamos.",
                "El pastel ya está listo.",
              ][Math.min(3, laps)]
            }
          </p>
        </div>
      </section>
      <div {...data}>
        {where}
        <div>
          {date}
          {plan}
          {save}
        </div>
        <aside>
          {dress}
          {clock}
          {go("Dejar mis datos")}
        </aside>
      </div>
      {album}
      <section>
        <div>
          {photo("-detail")}
          <h3>Rodemos juntos</h3>
        </div>
        {form(
          laps
            ? "En el ensayo di " +
                laps +
                (laps === 1 ? " vuelta." : " vueltas.")
            : "",
        )}
      </section>
    </div>
  );
}

function Books(props: DemoProps) {
  const {
    d,
    photo,
    clock,
    date,
    where,
    plan,
    dress,
    save,
    album,
    data,
    jump,
    go,
    form,
  } = kit(props);
  const [index, choose] = useState(-1);
  return (
    <div className="meet-gather reading">
      <header>
        <span>{d.names}</span>
        {date}
        {jump("Índice de la tarde")}
      </header>
      <article>
        <aside>
          <small>Edición de mayo · Bogotá</small>
          <h2>{d.title}</h2>
          <p>{d.invitation}</p>
          <Jump to="paginas">Abrir mi ejemplar →</Jump>
        </aside>
        {photo()}
      </article>
      <section id="paginas" tabIndex={-1} className="bookshelf">
        <div>
          <h3>Una pregunta en tu página</h3>
          <p>Abre un libro para elegir el tema de nuestra tertulia.</p>
          <div role="group" aria-label="Estante">
            {["Poesía", "Novela", "Cartas"].map((genre, i) => (
              <button
                key={genre}
                data-picked={i === index}
                aria-pressed={i === index}
                onClick={() => choose(i)}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>
        <blockquote key={index}>
          {index < 0
            ? "«Aquí se puede doblar la esquina de la página.»"
            : d.moments[index][0]}
          <cite>
            {index < 0
              ? "Las reglas de la casa"
              : "Nota al margen · " + (index + 1)}
          </cite>
        </blockquote>
      </section>
      <section {...data}>
        <header>
          <small>Capítulo 03</small>
          <h3>La mesa del fondo</h3>
          {clock}
        </header>
        {plan}
        <aside>
          {where}
          {dress}
          {save}
          {go("Anotar mi nombre")}
        </aside>
      </section>
      <footer>
        {form(
          index < 0
            ? undefined
            : "Propongo hablar sobre esto. " + d.moments[index][0],
        )}
        <figure>
          {photo("-detail")}
          <figcaption>Lecturas del sábado</figcaption>
        </figure>
      </footer>
      {album}
    </div>
  );
}
function Patio(props: DemoProps) {
  const {
    d,
    photo,
    clock,
    date,
    where,
    plan,
    dress,
    save,
    album,
    data,
    jump,
    go,
    form,
  } = kit(props);
  const [dish, setDish] = useState<number[]>([]);
  return (
    <div className="meet-gather coals">
      <header>
        <h2>{d.title}</h2>
        <p>{d.invitation}</p>
      </header>
      <div className="porch">
        {photo()}
        <aside>
          <small>{d.names} · Salento</small>
          {date}
          {clock}
          {jump("Cómo llegar a la finca")}
        </aside>
        {photo("-story-2")}
      </div>
      <section>
        <div className="grill">
          <div aria-hidden="true" className="smoke">
            <i />
            <i />
            <i />
          </div>
          <div className="grate">
            {d.moments.map(([item], n) => (
              <button
                key={item}
                aria-pressed={dish.includes(n)}
                aria-label={item}
                onClick={() =>
                  setDish(
                    dish.includes(n)
                      ? dish.filter((i) => i !== n)
                      : [...dish, n],
                  )
                }
              >
                <i />
                {dish.includes(n) ? "✓" : n + 1}
              </button>
            ))}
          </div>
        </div>
        <aside>
          <h3>Del asador a tu plato</h3>
          <p>Toca lo que se te antoje en la parrilla. Puedes pedir de todo.</p>
          <ol>
            {d.moments.map(([dishName], n) => (
              <li key={dishName}>
                {dishName} {dish.includes(n) ? "✓" : ""}
              </li>
            ))}
          </ol>
          {go("Confirmar mi puesto")}
        </aside>
      </section>
      <footer {...data}>
        {where}
        <div>
          {dress}
          {plan}
          {save}
        </div>
        {form(
          dish.length
            ? "Me anoto a " +
                new Intl.ListFormat("es").format(
                  dish.map((n) => d.moments[n][0].toLowerCase()),
                ) +
                "."
            : "",
        )}
      </footer>
      {album}
    </div>
  );
}

function Mic(props: DemoProps) {
  const {
    d,
    photo,
    clock,
    date,
    where,
    plan,
    dress,
    save,
    album,
    data,
    jump,
    go,
    form,
  } = kit(props);
  const [song, setSong] = useState(0);
  const [play, start] = useState(false);
  const lines = [
    "Si te quedas a cantar, me olvido de llorar",
    "Que suene el barrio entero, hoy bailo contigo",
    "Bajamos los vidrios, nos sigue la ciudad",
  ];
  return (
    <div className="meet-gather sing">
      <nav>
        <b>{d.names}</b>
        {jump("Ver cartel")}
        {go("Subir al escenario")}
      </nav>
      <div className="soundwall">
        <header>
          <small>Karaoke · Medellín</small>
          <h2>{d.title}</h2>
          {date}
          <p>{d.invitation}</p>
        </header>
        {photo()}
        <section className="sing-panel" data-play={play}>
          <div className="wave" aria-hidden="true">
            {Array.from({ length: 32 }, (_, i) => (
              <i
                key={i}
                style={{
                  animationDelay: -0.13 * i + "s",
                  height: 19 + ((i * 31) % 79) + "%",
                }}
              />
            ))}
          </div>
          <h3>Tu primera línea</h3>
          <p>Elige un estilo y ensaya una frase a capela.</p>
          <div className="sing-choice">
            {d.moments.map(([label], i) => (
              <button
                key={label}
                aria-pressed={song === i}
                onClick={() => {
                  setSong(i);
                  start(false);
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <p key={song + "-" + play} className="sing-lyrics">
            {lines[song].split(" ").map((word, index) => (
              <span key={index} style={{ animationDelay: index * 0.45 + "s" }}>
                {word}{" "}
              </span>
            ))}
          </p>
          <button className="meet-btn" onClick={() => start(!play)}>
            {play ? "Reiniciar letra" : "Ensayar a capela"}
          </button>
        </section>
      </div>
      {album}
      <article {...data}>
        <div>
          <small>En vivo</small>
          {clock}
        </div>
        {plan}
        {where}
        <aside>
          {dress}
          {save}
        </aside>
      </article>
      <div className="sing-entry">
        {form("Abro con " + d.moments[song][0].toLowerCase() + ".")}
        {photo("-story-1")}
      </div>
    </div>
  );
}

function Plants(props: DemoProps) {
  const {
    d,
    photo,
    clock,
    date,
    where,
    plan,
    dress,
    save,
    album,
    data,
    jump,
    go,
    form,
  } = kit(props);
  const [plant, choose] = useState(0);
  const [planted, pot] = useState(false);
  const tips = [
    "Le gusta la luz de tu ventana. Dale tiempo entre riegos.",
    "Busca un rincón luminoso donde le quepan las hojas.",
    "Para el balcón más soleado del edificio.",
  ];
  return (
    <div className="meet-gather cuttings">
      <aside className="green-name">
        <span>{d.names}</span>
        <h2>{d.title}</h2>
        <p>{d.invitation}</p>
        {photo()}
        {date}
        {jump("Dónde será el trueque")}
      </aside>
      <div className="green-stall">
        <section>
          <small>Mesa de trueque · 01</small>
          <h3>Un nuevo vecino</h3>
          <p>Elige la planta que te gustaría adoptar.</p>
          <div className="green-choices">
            {d.moments.map(([name], n) => (
              <button
                key={name}
                aria-pressed={n === plant}
                onClick={() => {
                  choose(n);
                  pot(false);
                }}
              >
                {name}
              </button>
            ))}
          </div>
          <svg
            className="green-cut"
            viewBox="0 0 320 300"
            aria-hidden="true"
            data-pot={planted}
          >
            <ellipse
              cx="160"
              cy="272"
              fill="#987144"
              opacity=".19"
              rx="97"
              ry="12"
            />
            <g key={plant}>
              {plant === 0 ? (
                Array.from({ length: 9 }, (_, i) => (
                  <ellipse
                    key={i}
                    rx="17"
                    ry="50"
                    cx="160"
                    cy="102"
                    transform={"rotate(" + (i * 21 - 84) + " 160 147)"}
                    fill={i % 2 ? "#30765b" : "#73a87a"}
                    stroke="#254c36"
                  />
                ))
              ) : plant === 1 ? (
                <>
                  <path
                    d="M160 145Q109 26 54 110M160 145Q156 19 241 66M160 145V38"
                    stroke="#426846"
                    strokeWidth="7"
                    fill="none"
                  />
                  {[0, 1, 2].map((i) => (
                    <path
                      key={i}
                      transform={
                        "translate(" +
                        [80, 164, 231][i] +
                        " " +
                        [73, 22, 60][i] +
                        ") rotate(" +
                        [-27, 12, 40][i] +
                        ")"
                      }
                      fill={i % 2 ? "#46975e" : "#23533b"}
                      d="M0 77Q-76 35-30 10L-12 21-20 4Q0 -5 20 4L9 26 31 11Q50 33 24 50L10 44 17 56Z"
                    />
                  ))}
                </>
              ) : (
                <>
                  <path
                    d="M160 146V53M160 108Q101 124 102 76M160 84Q211 95 213 52"
                    stroke="#3d7850"
                    strokeWidth="32"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <circle cx="160" cy="33" r="14" fill="#ff8c77" />
                </>
              )}
              <path
                d="M146 139L135 171 152 156 160 180 168 152 182 168 170 137"
                stroke="#8a6237"
                strokeWidth="3"
                fill="none"
              />
            </g>
            <path d="M102 181H218L201 268H119Z" fill="#c5643a" />
            <rect
              x="88"
              y="173"
              width="144"
              height="29"
              rx="7"
              fill="#eb8254"
            />
            <path
              d="M124 221Q160 259 197 221"
              fill="none"
              stroke="#fff5ce"
              strokeDasharray="5 4"
              strokeWidth="6"
            />
          </svg>
          <p aria-live="polite">
            {planted ? tips[plant] : "Tu maceta está lista."}
          </p>
          <button className="meet-btn" onClick={() => pot(!planted)}>
            {planted ? "Devolver al vivero" : "Plantar en mi maceta"}
          </button>
        </section>
        <article {...data}>
          <small>Mesa de trueque · 02</small>
          {where}
          {plan}
          {dress}
          {save}
          {clock}
          {go("Apartar mi sitio")}
        </article>
        {form(
          planted
            ? "Me gustaría adoptar " + d.moments[plant][0].toLowerCase() + "."
            : "",
        )}
      </div>
      {album}
    </div>
  );
}

function Ride(props: DemoProps) {
  const {
    d,
    photo,
    clock,
    date,
    where,
    plan,
    dress,
    save,
    album,
    data,
    jump,
    go,
    form,
  } = kit(props);
  const [km, move] = useState(0);
  return (
    <div className="meet-gather ride">
      <header>
        <small>{d.names} / Bogotá</small>
        <h2>{d.title}</h2>
        <div>
          {date}
          {jump("Punto de partida →")}
        </div>
      </header>
      <div className="ride-intro">
        {photo()}
        <aside>
          <p>{d.invitation}</p>
          {clock}
          <Jump to="cuentakm">Probar el recorrido ↓</Jump>
        </aside>
      </div>
      <section className="kilometres" id="cuentakm" tabIndex={-1}>
        <div>
          <h3>12 km en compañía</h3>
          <p>Mueve el indicador para explorar las paradas.</p>
        </div>
        <figure>
          <svg aria-hidden="true" viewBox="0 0 550 235">
            <path fill="#b7c9ea" d="M0 188L177 13 243 70 314 17 460 183Z" />
            <path
              fill="#82a9c1"
              d="M116 196L338 72 402 96 435 42 550 178V230H0Z"
            />
            <path
              d="M35 181C185 179 178 68 289 91S358 218 515 160"
              fill="none"
              stroke="#263f63"
              strokeWidth="11"
            />
            <path
              d="M35 181C185 179 178 68 289 91S358 218 515 160"
              fill="none"
              stroke="#f2ff62"
              strokeWidth="7"
              pathLength="12"
              strokeDasharray={km + " 12"}
            />
            <g
              style={{ offsetDistance: (km / 12) * 100 + "%" }}
              className="cycle-dot"
            >
              <circle
                cx="0"
                cy="-10"
                r="20"
                fill="#f3ff41"
                stroke="#183154"
                strokeWidth="4"
              />
              <path
                d="M-10 -12H10M0 -18L9 -12 0 -6"
                fill="none"
                stroke="#183154"
                strokeWidth="3"
              />
            </g>
          </svg>
          <input
            type="range"
            aria-label="Kilómetro de la ruta"
            min={0}
            max={12}
            value={km}
            onChange={(e) => move(+e.target.value)}
          />
          <figcaption>
            <b>KM {km}</b> ·{" "}
            {km < 5
              ? "Rodamos en grupo"
              : km < 10
                ? "Pausa para fotos"
                : "Café y huevos con arepa"}
          </figcaption>
        </figure>
        <button
          className="meet-btn"
          onClick={() => move(km < 5 ? 5 : km < 12 ? 12 : 0)}
        >
          {km === 12 ? "Volver a la salida" : "Siguiente parada"}
        </button>
      </section>
      <aside {...data}>
        {plan}
        <div>
          {where}
          {dress}
          {save}
        </div>
      </aside>
      <article>
        <div>
          {photo("-story-1")}
          {go("Sumarme a la salida")}
        </div>
        {form()}
      </article>
      {album}
    </div>
  );
}
export const gatheringRoutes = {
  fogata: Camp,
  pasta: Pasta,
  pista: Rink,
  club: Books,
  terraza: Patio,
  karaoke: Mic,
  huerta: Plants,
  ruta: Ride,
};
