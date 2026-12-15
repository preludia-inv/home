import { useState } from "react";
import { useChimes } from "./useChimes";
import { Heart, Eyes, Twinkles } from "./LittleThings";
import "./windows.css";

const family = [
  [
    "Teo",
    "Aún guardo la monedita que escondiste en mi lonchera para el primer día de colegio. Me daba valor saber que tú también ibas conmigo.",
    "#583124",
    "#d69257",
    "#fbd89a",
  ],
  [
    "Isa",
    "Aprendí a coser viendo cómo remendabas las rodillas de mis pantalones. Anoche terminé mi primera falda. Le hice bolsillos enormes, como los tuyos.",
    "#39252c",
    "#ac623e",
    "#dd7864",
  ],
  [
    "Max",
    "Siempre pensé que cambiabas las reglas del dominó para dejarme ganar. Ahora juego con mis hijos y me descubro haciendo lo mismo.",
    "#763e2e",
    "#efa673",
    "#86beaa",
  ],
  [
    "Lola",
    "¿Sabes por qué canto tan fuerte cuando barro? Porque cierro los ojos y estoy otra vez en tu patio, bailando descalza contigo.",
    "#39272b",
    "#c67f51",
    "#a697e0",
  ],
];
export function House({
  seen = [0, 1, 2, 3],
  lit = true,
}: {
  seen?: number[];
  lit?: boolean;
}) {
  return (
    <svg viewBox="0 0 800 600" className="keepsake-art" aria-hidden="true">
      <rect width="800" height="600" fill="#173b4c" />
      <Twinkles />
      <path d="M100 59Q42 115 131 144A59 59 0 1 1 100 59" fill="#ffea9a" />
      <path
        d="M0 469Q112 365 221 382L657 445Q701 355 800 356V600H0"
        fill="#0e2b36"
      />
      <rect x="149" y="127" width="503" height="421" fill="#ed9e63" />
      <path
        d="M112 139L170 46H629L691 139Z"
        fill="#bf5448"
        stroke="#612e35"
        strokeWidth="8"
      />
      {Array.from({ length: 15 }, (_, i) => (
        <path
          key={i}
          d={"M" + (188 + 30 * i) + " 48L" + (138 + 37 * i) + " 131"}
          stroke="#fa8060"
          strokeWidth="10"
        />
      ))}
      <path
        d="M143 145H660M139 352H663M139 545H664"
        stroke="#742d38"
        strokeWidth="20"
      />
      <path
        d="M142 158H658M141 335H660M137 527H665"
        stroke="#ffce74"
        strokeWidth="9"
      />
      {family.map(([, , hair, skin, shirt], i) => {
        const open = seen.includes(i);
        return (
          <g
            key={i}
            transform={
              "translate(" +
              (i % 2 ? 525 : 275) +
              " " +
              (i < 2 ? 250 : 443) +
              ")"
            }
          >
            <rect
              x="-72"
              y="-76"
              width="144"
              height="148"
              fill="#5a3230"
              rx="11"
            />
            <rect
              x="-62"
              y="-67"
              width="124"
              height="133"
              fill={lit ? "#ffeda3" : "#ffcc73"}
            />
            <path d="M-52 65Q-46 11 0 16Q43 15 50 65" fill={shirt} />
            <circle cy="-9" r="45" fill={hair} />
            <ellipse cy="-3" rx="39" ry="37" fill={skin} />
            <path
              d={
                i % 2
                  ? "M-46 13Q-68-70 8-54Q52-45 45 0Q14-6 0-33Q-11-15-46-6V49L-53 37Z"
                  : "M-37-17Q-34-55-2-48Q44-44 41-14Q22-19 14-26Q-7-13-37-17"
              }
              fill={hair}
            />
            <g transform="scale(.82)">
              <Eyes smile={lit} />
            </g>
            {i === 2 && (
              <path
                d="M-32-7H-5V9H-32ZM-5-3H5M5-7H32V9H5Z"
                stroke="#2b2223"
                strokeWidth="3"
                fill="none"
              />
            )}
            {[-1, 1].map((s) => (
              <g key={s} transform={"scale(" + s + " 1)"}>
                <g
                  className="windows-shutter"
                  style={{ transform: open ? "scaleX(-.72)" : "scaleX(1)" }}
                >
                  <rect
                    y="-67"
                    width="62"
                    height="134"
                    fill="#236b67"
                    stroke="#224244"
                    strokeWidth="4"
                  />
                  {Array.from({ length: 7 }, (_, j) => (
                    <path
                      key={j}
                      d={"M8 " + (j * 16 - 49) + "H54"}
                      stroke="#438c77"
                      strokeWidth="7"
                    />
                  ))}
                  <circle cx="10" r="6" fill="#f4bb62" />
                </g>
              </g>
            ))}
          </g>
        );
      })}
      {lit && (
        <g>
          {Array.from({ length: 17 }, (_, i) => (
            <circle
              key={i}
              className="gift-glow"
              cx={145 + i * 32}
              cy="141"
              r="8"
              fill="#fff6b8"
              style={{ animationDelay: -i * 0.44 + "s" }}
            />
          ))}
          <g transform="translate(400 83)">
            <g className="gift-heart">
              <Heart color="#fff2a8" />
            </g>
          </g>
        </g>
      )}
      {[98, 699].map((x) => (
        <g key={x} transform={"translate(" + x + " 489)"}>
          <path
            d="M0 0Q-133-111 0-15Q-52-169 10-17Q82-111 31-5Q-4-3-7 22"
            fill="#82b76f"
          />
          <path d="M-46-4H46L27 61H-26Z" fill="#c85c42" />
          <path d="M-48 4H47" stroke="#ffb34c" strokeWidth="10" />
        </g>
      ))}
    </svg>
  );
}
export function Windows() {
  const song = useChimes();
  const [seen, visit] = useState<number[]>([]),
    [active, show] = useState(-1);
  const done = active === 4;
  function open(i: number) {
    song.stop();
    show(i);
    if (!seen.includes(i)) visit([...seen, i]);
  }
  return (
    <section className="keepsake windows">
      <header>
        <small>Una serenata de cuatro voces para Nona</small>
        <h1>La casa de la abuela</h1>
      </header>
      <div className="windows-street">
        <div className="windows-house">
          <House seen={seen} lit={done} />
          {family.map(([name], i) => (
            <button
              type="button"
              aria-label={"Ventana de " + name}
              aria-pressed={seen.includes(i)}
              className="windows-peek"
              key={name}
              onClick={() => open(i)}
              style={{
                left: i % 2 ? "57%" : "26%",
                top: i < 2 ? "29%" : "61%",
              }}
            >
              {!seen.includes(i) && name}
            </button>
          ))}
        </div>
        <div className="windows-voice">
          <small>{seen.length} de 4 ventanas</small>
          <div aria-live="polite">
            <article key={active}>
              <h2>
                {done
                  ? "Hoy te cantamos nosotros"
                  : active < 0
                    ? "Abre las ventanas, Nona"
                    : family[active][0] + " para ti"}
              </h2>
              <p>
                {done
                  ? "Con palmas y un poquito fuera de tono, como te gusta. El domingo te recogemos para bailar en el patio que nos vio crecer. Te queremos, abuelita."
                  : (family[active]?.[1] ??
                    "Hay cuatro nietos asomados y cada uno te quiere decir algo al oído. Toca sus ventanas para escucharlos con el corazón.")}
              </p>
            </article>
          </div>
          {done && (
            <button
              className="windows-lights"
              type="button"
              onClick={() =>
                song.playing
                  ? song.stop()
                  : song.play([2, 1, 0, 2, 3, 2, 1, 3, 4, 3, 2, 1, 0, 1, 2, 0])
              }
            >
              {song.playing ? "Detener serenata" : "Escuchar serenata ♫"}
            </button>
          )}
          {song.failed && (
            <p role="status">
              No se pudo iniciar el sonido. Puedes volver a intentarlo.
            </p>
          )}
          {seen.length === 4 && (
            <button
              type="button"
              className={done ? "rewind" : "windows-lights"}
              onClick={() => {
                if (done) {
                  song.stop();
                  visit([]);
                  show(-1);
                } else show(4);
              }}
            >
              {done ? "Cerrar las ventanas" : "Encender las luces ✦"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
