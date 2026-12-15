import { useState, useId } from "react";
import { Heart, Eyes, Twinkles } from "./LittleThings";
import "./moons.css";

const months = [
  [
    "Un paraguas muy chico",
    "Ese día me prestaste medio paraguas. Caminé con el hombro empapado y una sonrisa que me duró hasta el jueves.",
  ],
  [
    "El peor chef del mundo",
    "La sopa quedó salada, pedimos papas y dibujaste un corazón con salsa. Me enamoré un poquito más.",
  ],
  [
    "Cinco minutos más",
    "Te quedaste dormido en mi hombro. Dejé pasar mi parada. Y la siguiente. Y la otra también.",
  ],
  [
    "La llave chiquita",
    "Hiciste espacio para mi cepillo en tu vaso. Quién iba a pensar que así de bonito se sentiría llegar a casa.",
  ],
  [
    "Nuestra primera pelea",
    "Me pediste perdón con un dibujo de dos conejos abrazados. Desde entonces van conmigo en la billetera.",
  ],
  [
    "Seis meses de nosotros",
    "Hoy me tocó dibujarnos a mí. ¿Me regalas un ratito debajo de esta luna? Tengo algo para ti, conejito.",
  ],
];

export function Moonlit({
  month = 6,
  open = true,
}: {
  month?: number;
  open?: boolean;
}) {
  const id = useId();
  return (
    <svg className="keepsake-art" viewBox="0 0 800 600" aria-hidden="true">
      <defs>
        <radialGradient id={id}>
          <stop stopColor="#ca97e9" />
          <stop offset="1" stopColor="#251947" />
        </radialGradient>
        <pattern
          id={id + "-stars"}
          width="112"
          height="92"
          patternUnits="userSpaceOnUse"
        >
          <circle r="2" cx="12" cy="15" fill="#fffea8" />
          <circle cx="58" cy="47" r="1.5" fill="#fff" />
        </pattern>
        <clipPath id={id + "-moon"}>
          <circle cx="400" cy="267" r="187" />
        </clipPath>
      </defs>
      <rect width="800" height="600" fill="#251947" />
      <ellipse cx="400" cy="282" rx="390" ry="284" fill={"url(#" + id + ")"} />
      <rect width="800" height="600" fill={"url(#" + id + "-stars)"} />
      <Twinkles />
      <g className="lunar-moon" clipPath={"url(#" + id + "-moon)"}>
        <circle cx="400" cy="267" r="187" fill="#fff3b6" />
        {[
          [287, 213, 40],
          [270, 282, 16],
          [331, 145, 21],
          [498, 223, 70],
          [541, 288, 18],
          [433, 112, 16],
        ].map(([x, y, r]) => (
          <circle key={x} cx={x} cy={y} r={r} fill="#ffe5a1" />
        ))}
        <circle
          className="lunar-shadow"
          cx="400"
          cy="267"
          r="192"
          fill="#433165"
          style={{ transform: "translateX(" + -63 * month + "px)" }}
        />
      </g>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={"translate(0 " + i * 39 + ")"}>
          <path
            d="M0 382q70-67 138 2q74-50 137 13q104-49 230-1q63-84 141-31q47-70 154-22V600H0"
            fill={["#9270bd", "#66418c", "#41285f"][i]}
          />
        </g>
      ))}
      {[-1, 1].map((side) => (
        <g key={side} transform={"translate(400 402) scale(" + side + " 1)"}>
          <g
            className="lunar-bunny"
            style={{
              transform: "translateX(" + (open ? 73 : 190 - month * 16) + "px)",
            }}
          >
            <g
              transform="rotate(7)"
              fill={side === 1 ? "#ffe1c2" : "#fffbef"}
              stroke="#b77b73"
              strokeWidth="3"
            >
              <ellipse rx="62" ry="80" cy="35" />
              <circle cx="59" cy="64" r="24" />
              <ellipse cy="92" rx="34" ry="21" />
              {[-1, 1].map((i) => (
                <g
                  key={i}
                  transform={
                    "translate(" + i * 32 + " -111) rotate(" + i * 13 + ")"
                  }
                >
                  <ellipse rx="23" ry="72" />
                  <ellipse rx="12" ry="51" fill="#f5ada5" stroke="none" />
                </g>
              ))}
              <ellipse cy="-45" rx="76" ry="65" />
              <path
                fill={side === 1 ? "#d25858" : "#8d65bf"}
                d="M-55-4Q0 16 55-4L56 20Q28 35-55 20Z"
              />
              <ellipse cx="-39" cy="52" rx="23" ry="28" />
            </g>
            <g transform="translate(-4 -36) scale(1.2)">
              <Eyes smile={open} />
            </g>
          </g>
        </g>
      ))}
      <path
        d="M0 544Q80 480 170 526Q250 488 326 528Q411 484 498 524Q587 481 665 519Q736 498 800 526V600H0"
        fill="#251947"
      />
      {Array.from({ length: month }, (_, i) => (
        <g
          key={i}
          transform={
            "translate(" +
            (245 + 60 * i) +
            " " +
            (i % 2 ? 554 : 540) +
            ") scale(.46)"
          }
        >
          <g className="gift-pop">
            <Heart color="#ffd0b0" />
          </g>
        </g>
      ))}
      {open && (
        <g transform="translate(400 224) scale(1.95)">
          <g className="gift-heart">
            <Heart color="#e56775" />
          </g>
        </g>
      )}
    </svg>
  );
}
export function Moons() {
  const [month, set] = useState(1),
    [open, reveal] = useState(false);
  const [title, text] = months[month - 1];
  function choose(i: number) {
    set(i);
    reveal(false);
  }
  return (
    <section className="keepsake lunar">
      <small>De Lua para Rafa · Medio año de besos</small>
      <h1>
        Seis lunas <em>contigo</em>
      </h1>
      <div className="lunar-telescope">
        <Moonlit month={month} open={open} />
        <div className="lunar-letter">
          <label>
            Mes {month} de 6
            <input
              type="range"
              min="1"
              max="6"
              value={month}
              aria-label="Mes de nuestra historia"
              onChange={(e) => choose(+e.target.value)}
            />
          </label>
          <div aria-live="polite" aria-atomic="true">
            <article key={month + Number(open)}>
              <h2>{open ? "Una cita en la azotea" : title}</h2>
              <p>
                {open
                  ? "Sube a las ocho en pijama. Tengo una manta, dos tazas de avena y la película que siempre dejamos a medias. Feliz mes, mi amor. Te elijo en todas mis lunas."
                  : text}
              </p>
            </article>
          </div>
          <button
            type="button"
            onClick={() =>
              open ? choose(1) : month === 6 ? reveal(true) : choose(month + 1)
            }
          >
            {open
              ? "Volver al primer mes"
              : month === 6
                ? "Juntar a los conejitos ♡"
                : "Siguiente luna →"}
          </button>
        </div>
      </div>
    </section>
  );
}
