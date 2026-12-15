import { useRef, useState } from "react";
import { Heart, Twinkles } from "./LittleThings";
import "./hotline.css";

const calls = [
  [
    "Necesito un abrazo",
    "Hola, Chispa. Puse a calentar tu lado del sofá. Puedes llorar, contarme todo o quedarte callada. Yo te presto el hombro.",
  ],
  [
    "Me quiero reír",
    "¿Te acuerdas de cuando saludé toda emocionada a mi reflejo en la peluquería? Bueno, me volvió a pasar. Esta vez en el ascensor.",
  ],
  [
    "Tengo una buena noticia",
    "¡Lo sabía! Aparté el mantel bonito y guardé dos gaseosas para brindar. Qué suerte verte cumplir las cosas que me contabas bajito.",
  ],
];
export function Dial({ active = 1 }: { active?: number }) {
  return (
    <svg viewBox="0 0 800 600" className="keepsake-art" aria-hidden="true">
      <rect width="800" height="600" fill="#91d5c4" />
      <circle cx="412" cy="300" r="265" fill="#c5edcc" />
      <Twinkles />
      <ellipse cx="400" cy="512" rx="297" ry="48" fill="#4b9d88" />
      <path
        d="M219 169C47 194 31 575 203 514L115 390Q56 264 198 240"
        stroke="#3d3035"
        strokeWidth="15"
        strokeDasharray="5 3"
        fill="none"
      />
      <path
        d="M148 443Q140 511 212 522H611Q692 518 665 439L576 238H232Z"
        fill="#9d2146"
        stroke="#542333"
        strokeWidth="8"
      />
      <path
        d="M152 415L231 220Q231 179 251 179H551Q573 179 573 220L663 415Q677 475 617 480H192Q129 472 152 415Z"
        fill="#f16888"
        stroke="#692a46"
        strokeWidth="8"
      />
      <path
        d="M176 416L245 242M637 432H559M192 457H286"
        stroke="#ffbbad"
        strokeWidth="12"
        fill="none"
        strokeLinecap="round"
      />
      <g transform="translate(402 343)">
        <circle r="127" fill="#b52d56" />
        <g key={active} className={active < 0 ? "" : "hotline-dial"}>
          <circle r="114" fill="#fff2d2" stroke="#682541" strokeWidth="7" />
          {Array.from({ length: 10 }, (_, i) => (
            <g key={i} transform={"rotate(" + i * 36 + ")"}>
              <circle cy="-84" r="19" fill="#682541" />
              <circle
                cy="-81"
                r="16"
                fill={i === active ? "#ffcd65" : "#e54d69"}
              />
            </g>
          ))}
        </g>
        <circle r="51" fill="#742544" />
        <g transform="scale(1.22)">
          <Heart color="#ffecba" />
        </g>
      </g>
      <g className={active < 0 ? "hotline-ring" : "hotline-lift"}>
        <path
          d="M135 153C167 23 634 23 670 153L683 209Q686 225 678 232L546 253Q531 244 526 180Q403 139 280 180Q280 238 264 253L132 231Q112 228 135 153"
          fill="#da355c"
          stroke="#622641"
          strokeWidth="9"
        />
        <path
          d="M156 144Q204 75 410 80Q561 81 626 128"
          stroke="#ff978b"
          strokeWidth="14"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M123 199L271 226M535 226L680 201"
          stroke="#712640"
          strokeWidth="12"
        />
      </g>
      {active < 0 ? (
        [-1, 1].map((s) => (
          <g key={s} transform={"translate(400 175) scale(" + s + " 1)"}>
            <path
              className="gift-glow"
              d="M258-110L274-149M281-80L329-121M300-47L343-62"
              stroke="#753049"
              strokeLinecap="round"
              strokeWidth="14"
            />
          </g>
        ))
      ) : (
        <g transform="translate(398 174) scale(.82)">
          <g className="gift-heart">
            <Heart color="#a3234c" />
          </g>
        </g>
      )}
    </svg>
  );
}
export function Hotline() {
  const note = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState<number[]>([]);
  const [active, setActive] = useState(-1);
  function mark(i: number) {
    setActive(i);
    if (i < 3 && !seen.includes(i)) setSeen([...seen, i]);
    requestAnimationFrame(() =>
      note.current?.scrollIntoView({ block: "nearest" }),
    );
  }
  const done = active === 3;
  return (
    <section className="keepsake hotline">
      <header>
        <small>Agencia de apapachos • Vera y Chispa</small>
        <h1>Línea de abrazos</h1>
      </header>
      <div className="hotline-console">
        <div className="hotline-machine">
          <Dial active={active} />
          <div
            className="hotline-lights"
            aria-label={seen.length + " de 3 mensajes"}
          >
            {calls.map(([t], i) => (
              <span key={t} data-lit={seen.includes(i)}>
                {seen.includes(i) ? "✓" : "○"}
              </span>
            ))}
          </div>
        </div>
        <div className="hotline-menu">
          <h2>¿Qué necesitas hoy?</h2>
          {calls.map(([label], i) => (
            <button
              type="button"
              key={label}
              aria-pressed={active === i}
              onClick={() => mark(i)}
            >
              <b>{i + 1}</b>
              {label}
            </button>
          ))}
          {seen.length === 3 && (
            <button
              className="hotline-star"
              type="button"
              onClick={() => mark(3)}
            >
              <b>✱</b>Mensaje secreto
            </button>
          )}
        </div>
        <div
          className="hotline-output"
          aria-live="polite"
          aria-atomic="true"
          ref={note}
        >
          <article key={active}>
            <strong>
              {done
                ? "Vera • Este sábado"
                : active < 0
                  ? "Buzón de Vera"
                  : "Vera • Línea 0" + (active + 1)}
            </strong>
            <p>
              {done
                ? "¡Voy a verte, Chispa! Llego a las diez con la cobija de las pijamadas y las fotos de la peluquería. Se acabaron los abrazos por teléfono. Te adoro."
                : (calls[active]?.[1] ??
                  "Amiga, te escribí tres mensajes para distintos días. Marca una opción para leerlos. Hay un cuarto escondido.")}
            </p>
            {done && (
              <button
                className="rewind"
                type="button"
                onClick={() => {
                  setSeen([]);
                  setActive(-1);
                }}
              >
                Colgar y volver a marcar
              </button>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}
