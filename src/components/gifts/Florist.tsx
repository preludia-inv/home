import { useId, useRef, useState } from "react";
import "./florist.css";

const memories = [
  {
    name: "Dalia",
    title: "Por los comienzos",
    memory:
      "El primer día en una ciudad desconocida, cuando todavía comía de pie entre cajas, apareciste en la puerta con un mantel de cuadros.",
    ink: "#b9332b",
    outer: "#ec5537",
    inner: "#ff8650",
    center: "#98251b",
    x: 247,
    y: 206,
    petals: 17,
  },
  {
    name: "Margarita",
    title: "Por el silencio",
    memory:
      "Nunca te pregunté cuánto tiempo te quedaste a mi lado en la sala de espera. Solo sé que cuando abrí los ojos, ahí estabas.",
    ink: "#79532e",
    outer: "#fff8db",
    inner: "#fffde6",
    center: "#e99e1d",
    x: 438,
    y: 124,
    petals: 14,
  },
  {
    name: "Amapola",
    title: "Por las carcajadas",
    memory:
      "Todavía me río cuando pienso en las dos, empapadas y elegantísimas, corriendo detrás de un bus que ni siquiera era el nuestro.",
    ink: "#812f56",
    outer: "#c74265",
    inner: "#fb7485",
    center: "#541334",
    x: 536,
    y: 269,
    petals: 6,
  },
  {
    name: "Caléndula",
    title: "Por creer en mí",
    memory:
      "Cuando te conté que iba a abrir el taller, ya tenías guardado un marco para mi primer dibujo. Por fin tengo algo para ponerle.",
    ink: "#9d5415",
    outer: "#e58c17",
    inner: "#ffbb32",
    center: "#783926",
    x: 359,
    y: 278,
    petals: 19,
  },
];

const ribbons = [
  {
    name: "Granate",
    ink: "#92253b",
    shadow: "#5c1428",
    light: "#df5c52",
    note: [
      "Todavía pongo tu mantel de cuadros",
      "cuando quiero sentirme en casa.",
    ],
  },
  {
    name: "Azul",
    ink: "#204887",
    shadow: "#15235b",
    light: "#7095b2",
    note: [
      "Si vuelve a llover, que nos encuentre",
      "corriendo y riéndonos juntas.",
    ],
  },
  {
    name: "Oliva",
    ink: "#55683c",
    shadow: "#30492b",
    light: "#9aa06c",
    note: [
      "Gracias por cuidar esta amistad",
      "incluso los días en que no florezco.",
    ],
  },
];

function Blossom({ index }: { index: number }) {
  const m = memories[index];
  return (
    <>
      {Array.from({ length: m.petals }, (_, i) => (
        <g
          key={i}
          transform={`rotate(${((i * 360) / m.petals).toFixed(1)}) scale(${1 - (i % 3) * 0.04})`}
        >
          {index === 2 ? (
            <path
              d="M0 8C-32 4 -86 -92 -36 -95Q-26 -108 -3 -98Q9 -105 22 -89Q44 -96 49 -69Q52 -20 0 8Z"
              fill={i % 2 ? m.inner : m.outer}
            />
          ) : (
            <path
              d="M0 8Q-35 -68 -4 -98C20 -108 21 -55 0 8Z"
              fill={i % 2 ? m.inner : m.outer}
            />
          )}
          <path
            d="M0 0Q-8 -23 0 -80"
            fill="none"
            stroke={m.ink}
            strokeWidth="1.9"
            opacity=".29"
          />
          <path d="M-10 -69L-3 -43L-8 -36Z" fill={m.ink} opacity=".18" />
        </g>
      ))}
      {index % 3 === 0 &&
        Array.from({ length: m.petals }, (_, i) => (
          <g
            key={i}
            transform={`rotate(${((i * 360) / m.petals + 8).toFixed(1)})`}
          >
            <path
              d="M0 10Q-26 -29 -5 -67Q17 -67 0 10"
              fill={i % 2 ? m.outer : m.inner}
              stroke={m.ink}
              strokeWidth=".8"
            />
            <path d="M-6 -27L-4 -44L-2 -21Z" fill={m.ink} opacity=".6" />
          </g>
        ))}
      <circle r={index === 2 ? 29 : 22} fill={m.center} />
      {Array.from({ length: 18 }, (_, i) => (
        <g key={i} transform={`rotate(${20 * i})`}>
          <path d="M0 -16V-35" stroke={m.center} strokeWidth="2" />
          <circle
            cy={-29 - 4 * (i % 2)}
            r="3.5"
            fill={i % 2 ? m.ink : m.center}
          />
          <circle
            cy={-19 + (i % 3) * 5}
            r="2.4"
            fill={index === 1 ? "#663c29" : "#ffcc60"}
          />
        </g>
      ))}
    </>
  );
}

function Bow({ index }: { index: number }) {
  const r = ribbons[index];
  return (
    <g transform="translate(391 416)" className="florist-bow">
      <path
        fill={r.ink}
        d="M-1 0Q-60 22 -96 76L-66 62L-71 97Q-29 65 -1 0M4 0Q39 59 112 93L102 64L136 62Q70 39 4 0"
      />
      <path
        fill={r.shadow}
        d="M-4 0Q-154 -93 -142 -24Q-146 32 -4 0M2 0Q50 -77 111 -47Q156 -11 2 0"
      />
      <path
        fill={r.ink}
        fillRule="evenodd"
        d="M-3 0Q-138 -132 -153 -39Q-167 52 -3 0M-16 -6Q-124 -83 -129 -32Q-138 -6 -16 -6M5 1Q131 -110 140 -41Q156 26 5 1M16 -7Q105 -69 118 -39Q126 -8 16 -7"
      />
      <path
        fill="none"
        stroke={r.light}
        strokeWidth="3"
        strokeLinecap="round"
        d="M-12 -3Q-115 23 -145 -24M14 -9Q100 -2 132 -34M13 6Q87 59 99 61M-14 12L-65 56"
      />
      <rect
        x="-19"
        y="-21"
        width="40"
        height="43"
        rx="13"
        transform="rotate(-14)"
        fill={r.ink}
      />
      <path
        d="M-11 -14Q4 -3 -5 16"
        stroke={r.light}
        strokeWidth="6"
        fill="none"
      />
    </g>
  );
}

export function Bouquet({
  picked,
  ribbon,
  onPick,
}: {
  picked: number[];
  ribbon: number | null;
  onPick?: (i: number) => void;
}) {
  const leaf = useId();
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="florist-art"
      viewBox="0 0 800 600"
      aria-hidden="true"
    >
      <defs>
        <g id={leaf}>
          <path d="M0 0Q-57 -34 0 -107Q41 -19 0 0" fill="#476a45" />
          <path d="M0 0Q-6 -39 0 -107Q41 -19 0 0" fill="#79924d" />
          <path
            d="M0 0Q4 -34 -2 -86M-1 -29L16 -57M0 -19L-16 -53M0 -52L8 -77"
            stroke="#cfd083"
            strokeWidth="1.7"
            fill="none"
          />
        </g>
      </defs>
      <rect width="800" height="600" fill="#edebcf" />
      <circle cx="382" cy="280" r="254" fill="#e0dfba" />
      <circle
        cx="382"
        cy="280"
        r="270"
        fill="none"
        stroke="#9ea373"
        strokeWidth="1.5"
        strokeDasharray="2 8"
      />
      <path
        fill="#808f4b"
        d="M376 522Q409 291 261 66Q418 270 385 522M358 526Q474 213 583 144Q475 223 366 526"
      />
      {[
        [320, 180, -25],
        [485, 246, 48],
        [351, 250, -10],
        [431, 355, 70],
        [358, 322, -82],
        [428, 346, 14],
        [326, 279, -46],
        [465, 264, 25],
        [244, 335, -70],
        [495, 367, 70],
        [284, 351, -28],
        [351, 403, -57],
        [420, 394, 48],
        [526, 375, 84],
        [548, 353, 57],
        [296, 384, -74],
        [625, 304, 31],
        [371, 223, 14],
      ].map(([x, y, angle], i) => (
        <g
          key={i}
          transform={`translate(${x} ${y}) rotate(${angle}) scale(${(0.63 + (i % 4) * 0.16).toFixed(2)})`}
        >
          <path
            d={`M0 0Q${(390 - x) / 1.6} ${(415 - y) * 0.4} ${390 - x} ${415 - y}`}
            fill="none"
            stroke="#4d713d"
            strokeWidth="4"
            transform={`scale(${(1 / (0.63 + (i % 4) * 0.16)).toFixed(4)}) rotate(${-angle})`}
          />
          <use href={"#" + leaf} />
        </g>
      ))}
      <g fill="#f1b86f">
        {[
          [265, 58],
          [283, 75],
          [271, 92],
          [607, 144],
          [585, 156],
          [635, 146],
          [628, 173],
          [587, 165],
        ].map(([x, y]) => (
          <g key={x}>
            <path
              d={`M${x} ${y}Q${x} 200 391 410`}
              fill="none"
              stroke="#779147"
              strokeWidth="2"
            />
            <circle cx={x} cy={y} r="9" fill="#dba348" />
          </g>
        ))}
      </g>
      {memories.map(({ x, y }, i) => (
        <path
          key={x}
          d={`M390 415 Q${344 + i * 26} 358 ${x} ${y}`}
          fill="none"
          stroke="#557641"
          strokeWidth="4"
        />
      ))}
      {memories.map(
        ({ x, y }, i) =>
          picked.includes(i) && (
            <path
              key={x}
              className="florist-stalk"
              d={`M${335 + (3 - i) * 28} 556 L390 415 Q${344 + i * 26} 358 ${x} ${y}`}
              fill="none"
              stroke={i % 2 ? "#608035" : "#386446"}
              strokeWidth="9"
              pathLength="1"
            />
          ),
      )}
      {memories.map(({ x, y }, i) => (
        <g
          key={i}
          className="florist-bud"
          onClick={onPick ? () => onPick(i) : undefined}
          transform={`translate(${x} ${y}) rotate(${i * 35 - 29}) scale(${i === 1 ? 0.96 : 1})`}
        >
          {picked.includes(i) ? (
            <g className="florist-bloom">
              <Blossom index={i} />
            </g>
          ) : (
            <g transform="scale(.52)">
              <path
                d="M0 27Q-68 -6 0 -84Q68 -6 0 27Z"
                fill={memories[i].inner}
              />
              <path
                d="M0 32Q-39 27 -45 -35L1 -3Q20 -14 42 -35Q31 25 0 32Z"
                fill="#417944"
              />
            </g>
          )}
          <circle r={picked.includes(i) ? 95 : 72} fill="transparent" />
        </g>
      ))}
      {ribbon !== null && <Bow key={ribbon} index={ribbon} />}
      <g stroke="#bf7845" strokeWidth="2.5" fill="none">
        {[
          [85, 101],
          [688, 360],
          [140, 431],
          [624, 64],
          [229, 524],
        ].map(([x, y]) => (
          <path
            key={x}
            transform={`translate(${x} ${y})`}
            d="M0 -18Q2 -2 12 0Q2 2 0 18Q-2 2 -12 0Q-2 -2 0 -18Z"
          />
        ))}
      </g>
    </svg>
  );
}

async function makeCard(svg: SVGSVGElement, ribbon: number) {
  const url = URL.createObjectURL(
    new Blob([new XMLSerializer().serializeToString(svg)], {
      type: "image/svg+xml;charset=utf-8",
    }),
  );
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 1480;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("No se pudo dibujar la tarjeta.");
    ctx.fillStyle = "#edebcf";
    ctx.fillRect(0, 0, 1200, 1480);
    ctx.drawImage(image, 0, 100, 1200, 900);
    ctx.strokeStyle = "#67743f";
    ctx.lineWidth = 2;
    ctx.strokeRect(40, 40, 1120, 1400);
    ctx.fillStyle = ribbons[ribbon].shadow;
    ctx.textAlign = "center";
    ctx.font = "italic 81px Georgia,serif";
    ctx.fillText("Para Alma", 600, 1097);
    ctx.font = "44px Georgia, serif";
    ribbons[ribbon].note.forEach((line, i) =>
      ctx.fillText(line, 600, 1210 + i * 60, 1040),
    );
    ctx.font = "bold 27px sans-serif";
    ctx.fillText("CON CARIÑO, CATA", 600, 1370);
    const link = document.createElement("a");
    link.download = "para-alma.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function Florist() {
  const [picked, setPicked] = useState<number[]>([]);
  const [ribbon, setRibbon] = useState<number | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const [error, setError] = useState(false);
  const bouquet = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLElement>(null);
  const restart = useRef<HTMLButtonElement>(null);
  const ready = picked.length === 4;
  const tied = ribbon !== null;
  const memory = active === null ? null : memories[active];
  function select(index: number) {
    setActive(index);
    if (!picked.includes(index)) setPicked([...picked, index]);
  }
  function tie(index: number) {
    setRibbon(index);
    bouquet.current?.scrollIntoView({ block: "nearest" });
  }
  function reset() {
    setPicked([]);
    setActive(null);
    setRibbon(null);
    setError(false);
    restart.current?.focus({ preventScroll: true });
    bouquet.current?.scrollIntoView({ block: "nearest" });
  }
  async function download() {
    const svg = bouquet.current?.querySelector("svg");
    if (!svg || ribbon === null) return;
    try {
      setError(false);
      await makeCard(svg, ribbon);
    } catch {
      setError(true);
    }
  }
  return (
    <section className="florist">
      <header>
        <small>Un detalle de Cata para Alma</small>
        <h1>
          Por cada vez <em>que estuviste</em>
        </h1>
      </header>
      <div className="florist-workshop">
        <div ref={bouquet} className="florist-bed">
          <Bouquet picked={picked} ribbon={ribbon} onPick={select} />
          <div className="florist-stamp" aria-live="polite">
            {tied ? "Para Alma" : picked.length + " de 4 flores"}
          </div>
        </div>
        <div className="florist-desk">
          <h2>
            {ready ? "Vuelve a leer tus flores" : "Elige una flor para abrirla"}
          </h2>
          <div
            role="group"
            aria-label="Flores del ramo"
            className="florist-seeds"
          >
            {memories.map((m, i) => (
              <button
                type="button"
                key={m.name}
                aria-pressed={active === i}
                ref={i === 0 ? restart : null}
                onClick={() => select(i)}
              >
                <svg viewBox="-120 -120 240 240" aria-hidden="true">
                  <Blossom index={i} />
                </svg>
                {m.name}
                <span aria-hidden="true">{picked.includes(i) ? "✓" : "+"}</span>
              </button>
            ))}
          </div>
          <div aria-live="polite" aria-atomic="true">
            {memory ? (
              <article key={active}>
                <h3 style={{ color: memory.ink }}>{memory.title}</h3>
                <p>{memory.memory}</p>
              </article>
            ) : (
              <p>
                Almita, dejé estas flores en tu ventana favorita. Elige cuál
                abrir primero. Cada una guarda un pedacito de nosotras.
              </p>
            )}
          </div>
          {ready && (
            <div className="florist-ribbons">
              <h3>
                {tied
                  ? "Cada cinta lleva una carta distinta"
                  : "Elige una cinta para descubrir tu carta"}
              </h3>
              <div role="group" aria-label="Cinta del ramo">
                {ribbons.map(({ name, ink }, i) => (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={ribbon === i}
                    onClick={() => tie(i)}
                  >
                    <i style={{ background: ink }} aria-hidden="true" />
                    {name}
                  </button>
                ))}
              </div>
              {tied && (
                <button
                  className="florist-open"
                  type="button"
                  onClick={() => {
                    card.current?.focus({ preventScroll: true });
                    card.current?.scrollIntoView({ block: "center" });
                  }}
                >
                  Leer la dedicatoria ↓
                </button>
              )}
            </div>
          )}
        </div>
      </div>
      {tied && (
        <footer tabIndex={-1} ref={card} className="florist-card">
          <h2>Para Alma</h2>
          <p aria-live="polite" style={{ color: ribbons[ribbon].shadow }}>
            {ribbons[ribbon].note.join(" ")}
          </p>
          <small>Con cariño, Cata</small>
          <div>
            <button type="button" onClick={() => void download()}>
              Guardar tarjeta en PNG ↓
            </button>
            <button type="button" onClick={reset}>
              Hacer otro ramo
            </button>
          </div>
          {error && (
            <p role="status">
              No pudimos generar la tarjeta. Puedes intentarlo de nuevo.
            </p>
          )}
        </footer>
      )}
    </section>
  );
}
