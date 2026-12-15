import { useState } from "react";
import { Heart, Eyes, Twinkles } from "./LittleThings";
import "./kisses.css";

const stamps = [
  [
    "Frente",
    "Un besito en la frente",
    "Para las noches de entrega cuando te quedas corrigiendo hasta tarde. Duérmete, mi vida. Hoy yo saco a Nube.",
    "#b83344",
  ],
  [
    "Nariz",
    "Uno en la punta de la nariz",
    "Porque cuando estás por estornudar haces la misma carita que nuestra gata. Y porque me encanta cómo te ríes después.",
    "#447b78",
  ],
  [
    "Mejilla",
    "Dos en cada cachete",
    "Por todas las mañanas en que sales a trabajar y vuelves corriendo, solo para darme uno más.",
    "#88447b",
  ],
];
export function Postcat({
  stamped = [0, 1, 2],
  open = true,
}: {
  stamped?: number[];
  open?: boolean;
}) {
  return (
    <svg viewBox="0 0 800 600" aria-hidden="true" className="keepsake-art">
      <rect width="800" height="600" fill="#ffd9cd" />
      <circle cx="400" cy="304" r="266" fill="#ffede3" />
      <Twinkles color="#cd5566" />
      <ellipse cx="407" cy="537" rx="259" ry="32" fill="#e8a388" />
      <path
        className="postcat-tail"
        d="M532 465C726 457 634 343 687 251"
        stroke="#c96744"
        strokeWidth="58"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M254 479Q237 252 401 236Q564 241 550 476Z" fill="#cd6843" />
      <g className={open ? "gift-heart" : ""}>
        <path
          d="M242 176Q212 118 240 64L331 108Q406 82 471 108L554 56Q581 134 555 176C653 384 169 401 242 176"
          fill="#ec935e"
          stroke="#8f4337"
          strokeWidth="7"
          strokeLinejoin="round"
        />
        <path
          d="M258 148L250 96L302 123M494 123L547 91L536 151"
          fill="#ffcab1"
        />
        <path
          d="M357 117L372 162L385 111M392 106L413 164L425 103M432 106L446 138L457 113"
          fill="#b0583f"
        />
        <path
          d="M397 219C359 219 347 242 349 262C364 308 442 300 453 258Q451 217 397 219"
          fill="#fff2de"
        />
        <g transform="translate(400 216) scale(2.24)">
          <Eyes smile={open} />
        </g>
        <path d="M385 222Q399 236 414 222Z" fill="#b0483b" />
        {[-1, 1].map((i) => (
          <g key={i} transform={"translate(400 225) scale(" + i + " 1)"}>
            <path
              d="M118 14L195 2M116 30L181 45"
              fill="none"
              stroke="#713729"
              strokeLinecap="round"
              strokeWidth="5"
            />
          </g>
        ))}
        <g transform="translate(316 112) rotate(-14)">
          <path d="M-88 2Q-79-112 54-55L86-11L52 13" fill="#17565e" />
          <path d="M-86 5Q-16-25 91-6Q43 40-86 5" fill="#303b54" />
          <g transform="translate(-12 -31) scale(.6)">
            <Heart color="#ffdab0" />
          </g>
        </g>
      </g>
      <g className={open ? "postcat-arrived" : ""}>
        <rect
          x="216"
          y="314"
          width="372"
          height="212"
          rx="14"
          fill="#fff5dc"
          stroke="#754942"
          strokeWidth="6"
        />
        <path
          d="M227 324L401 449L576 324M366 427L228 517M433 425L576 517"
          stroke="#df9879"
          strokeWidth="6"
          fill="none"
        />
        {stamped.map((v, i) => (
          <g
            key={v}
            transform={
              "translate(" +
              (290 + 107 * i) +
              " 367) rotate(" +
              (i * 5 - 7) +
              ")"
            }
          >
            <g className="gift-pop">
              <rect
                x="-40"
                y="-35"
                width="80"
                height="70"
                fill={stamps[v][3]}
                strokeWidth="6"
                strokeDasharray="4 4"
                stroke="#fff8dc"
              />
              <Heart color="#ffebce" />
            </g>
          </g>
        ))}
        <g transform="translate(399 451)">
          <circle r="34" fill="#b63343" />
          <Heart color="#ffcea0" />
        </g>
        {[-1, 1].map((i) => (
          <g key={i} transform={"translate(400 387) scale(" + i + " 1)"}>
            <ellipse
              cx="175"
              rx="37"
              ry="45"
              fill="#ffe7ca"
              stroke="#ab593d"
              strokeWidth="5"
            />
            <path
              d="M168-24L161-5M186-25L182-7"
              stroke="#d27d53"
              strokeLinecap="round"
              strokeWidth="5"
            />
          </g>
        ))}
      </g>
      {open &&
        [
          [-105, 74],
          [220, 129],
          [-223, 247],
        ].map(([x, y]) => (
          <g key={x} transform={"translate(" + (x + 400) + " " + y + ")"}>
            <g className="gift-heart">
              <Heart />
            </g>
          </g>
        ))}
    </svg>
  );
}
export function Kisses() {
  const [stamped, stamp] = useState<number[]>([]);
  const [active, show] = useState(-1);
  const open = active === 3;
  function mark(i: number) {
    show(i);
    if (!stamped.includes(i)) stamp([...stamped, i]);
  }
  return (
    <section className="keepsake postcat">
      <div className="postcat-sheet">
        <header>
          <h1>
            Correo de <em>besos</em>
          </h1>
          <small>De Leo a Mila · Entregado por Nube</small>
        </header>
        <div className="postcat-portrait">
          <Postcat stamped={stamped} open={open} />
        </div>
        <div className="postcat-address">
          <div className="postcat-stamps">
            {stamps.map(([name, , , color], i) => (
              <button
                key={name}
                type="button"
                disabled={open}
                onClick={() => mark(i)}
                style={{ background: color }}
                aria-pressed={stamped.includes(i)}
              >
                {stamped.includes(i) ? "✓" : "♡"}
                <span>{name}</span>
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <article key={active}>
              <h2>
                {open
                  ? "¡Entrega a domicilio!"
                  : (stamps[active]?.[1] ?? "Mila, llegó tu correo")}
              </h2>
              <p>
                {open
                  ? "El último te lo doy yo. Hoy te recojo al salir. Llevo fresas, el mantel de cuadritos y un millón de besos que no cabían en el sobre. Te amo, chiquita."
                  : (stamps[active]?.[2] ??
                    "Nube aceptó trabajar a cambio de dos galletas. Pega las tres estampillas al sobre para que te entregue mi sorpresa.")}
              </p>
            </article>
          </div>
          {stamped.length === 3 && (
            <button
              type="button"
              className="postcat-collect"
              onClick={() => {
                if (open) {
                  stamp([]);
                  show(-1);
                } else show(3);
              }}
            >
              {open ? "Volver a sellar el sobre" : "Recibir mi sorpresa ♡"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
