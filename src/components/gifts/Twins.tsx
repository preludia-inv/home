import { useState } from "react";
import { Eyes, Heart, Twinkles } from "./LittleThings";
import "./twins.css";

const toys = [
  [
    "Oso",
    "El señor Canela",
    "Nunca te lo dije, pero cuando me fui a estudiar me llevé al señor Canela escondido en la maleta. Se dormía de tu lado.",
  ],
  [
    "Paleta",
    "Una para las dos",
    "Tú siempre escogías la de fresa, yo la de mango y a la mitad cambiábamos de palo. Me sigue sabiendo mejor la tuya.",
  ],
  [
    "Sol",
    "Un sol en la pared",
    "Con un crayón amarillo borraste la mancha que me daba miedo de noche. Nunca te conté cuántas veces me dormí mirando ese sol.",
  ],
  [
    "Cinta",
    "El lazo de los secretos",
    "Lo atábamos al armario cada vez que una necesitaba contarle algo a la otra. Hoy te lo dejo por aquí.",
  ],
];
const deck = [0, 3, 2, 1, 2, 0, 1, 3];
function Sticker({ index }: { index: number }) {
  return (
    <g>
      {index === 0 && (
        <g>
          <circle cx="-45" cy="-34" r="26" fill="#8f452c" />
          <circle cx="45" cy="-34" r="26" fill="#8f452c" />
          <ellipse rx="61" ry="54" fill="#d98950" />
          <ellipse cy="17" rx="25" ry="22" fill="#ffdc9e" />
          <Eyes />
        </g>
      )}
      {index === 1 && (
        <g transform="rotate(19)">
          <rect x="-9" y="17" width="18" height="55" rx="9" fill="#b86945" />
          <path d="M-41 31V-19A41 41 0 0 1 41-19V31Z" fill="#f78c46" />
          <path
            d="M-41 18V-19A41 41 0 0 1 41-19L41-6Q0 21-41 18"
            fill="#ed5776"
          />
          <g transform="translate(0 -11) scale(.72)">
            <Eyes smile />
          </g>
        </g>
      )}
      {index === 2 && (
        <g>
          {Array.from({ length: 10 }, (_, i) => (
            <path
              d="M-16-35L0-67L16-35"
              fill="#ee862c"
              transform={"rotate(" + i * 36 + ")"}
              key={i}
            />
          ))}
          <circle r="46" fill="#ffc634" />
          <Eyes />
        </g>
      )}
      {index === 3 && (
        <g transform="rotate(-14)">
          <path
            d="M-6 0L-47 62L-26 51L-12 68L2 9L22 65L31 49L50 54L3 0"
            fill="#982153"
          />
          <path
            d="M0-8Q-75-83-60 7Q-61 62 0 8Q78 72 64 6Q75-75 0-8"
            fill="#db4487"
          />
          <path d="M-17 0L-48-8L-49 13ZM17 0L48-8L49 13Z" fill="#9b2e58" />
          <rect x="-14" y="-19" width="28" height="39" rx="12" fill="#ff9ebf" />
        </g>
      )}
    </g>
  );
}
export function AlbumCover() {
  return (
    <svg className="keepsake-art" viewBox="0 0 800 600" aria-hidden="true">
      <rect width="800" height="600" fill="#c4b3ed" />
      <Twinkles />
      {toys.map(([name], i) => (
        <g
          key={name}
          transform={
            "translate(" +
            (i % 2 ? 529 : 274) +
            " " +
            (i < 2 ? 174 : 419) +
            ") rotate(" +
            (i % 2 === 0 ? -10 : 9) +
            ")"
          }
        >
          <rect x="-107" y="-98" width="218" height="223" fill="#826096" />
          <rect x="-104" y="-105" width="214" height="221" fill="#fff2ce" />
          <rect
            x="-88"
            y="-88"
            width="182"
            height="174"
            fill={["#f7aed1", "#f7ce6d", "#a5d7e1", "#e9bc86"][i]}
          />
          <g transform="scale(1.21)">
            <Sticker index={i} />
          </g>
          <rect
            x="-54"
            y="-118"
            width="117"
            height="27"
            fill="#fce495"
            opacity=".86"
          />
        </g>
      ))}
      <g transform="translate(400 294) rotate(9) scale(1.95)">
        <Heart />
      </g>
    </svg>
  );
}
export function Twins() {
  const [matched, pair] = useState<number[]>([]);
  const [open, flip] = useState<number[]>([]);
  const [letter, reveal] = useState(false);
  const done = matched.length === toys.length;
  const mismatch = open.length === 2;
  const latest = toys[matched[matched.length - 1]];
  function pick(i: number) {
    if (matched.includes(deck[i]) || (open.length === 1 && open.includes(i)))
      return;
    if (open.length !== 1) return flip([i]);
    if (deck[open[0]] === deck[i]) {
      pair([...matched, deck[i]]);
      flip([]);
    } else flip([...open, i]);
  }
  function reset() {
    pair([]);
    flip([]);
    reveal(false);
  }
  return (
    <section className="keepsake twins">
      <header>
        <small>Para mi hermana Pía ♡ De Lina</small>
        <h1>Nuestro desorden</h1>
        <p>
          Encuentra cuatro pares. ¿Te acuerdas de todo lo que guardábamos debajo
          de la cama?
        </p>
      </header>
      <div className="twins-table">
        {deck.map((toy, i) => {
          const locked = matched.includes(toy);
          const showing = locked || open.includes(i);
          return (
            <button
              type="button"
              key={i}
              aria-label={
                "Ficha " + (i + 1) + (showing ? ", " + toys[toy][0] : "")
              }
              aria-pressed={showing}
              aria-disabled={locked}
              data-owned={locked}
              onClick={() => pick(i)}
            >
              <span className="twins-face">
                {showing ? (
                  <svg viewBox="-77 -77 154 154" aria-hidden="true">
                    <Sticker index={toy} />
                  </svg>
                ) : (
                  <span>
                    ♡<b>{i + 1}</b>
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>
      <div aria-live="polite" aria-atomic="true" className="twins-scrap">
        <small>{matched.length} de 4 pares</small>
        <article key={matched.length + Number(letter)}>
          <h2>
            {letter
              ? "El pacto sigue en pie"
              : mismatch
                ? "Estos dos no van juntos"
                : (latest?.[1] ?? "Abre dos fichas")}
          </h2>
          <p>
            {letter
              ? "Si una tiene un día feo, la otra llega con dos paletas y escucha sin opinar. Aunque nos salgan canas. Te quiero, Pía. Voy para tu casa."
              : mismatch
                ? "Prueba con otra ficha. Te doy una pista, las dos de las esquinas de arriba son distintas."
                : (latest?.[2] ??
                  "Cuando encuentres los cuatro pares te cuento un secreto de hermanas.")}
          </p>
        </article>
        {done && (
          <button
            type="button"
            onClick={() => (letter ? reset() : reveal(true))}
          >
            {letter ? "Volver a jugar" : "Abrir el secreto de hermanas"}
          </button>
        )}
      </div>
    </section>
  );
}
