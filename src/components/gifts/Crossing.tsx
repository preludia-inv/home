import { useId, useState } from "react";
import "./crossing.css";

const logbook = [
  {
    port: "El muelle",
    mark: "00",
    heading: "Dejé una luz encendida",
    line: "¿Te acuerdas de las noches en el balcón? Desde que te fuiste, enciendo la lámpara a las ocho. Es mi manera de sentarme un rato contigo.",
    action: "Encender el faro",
  },
  {
    port: "El canal",
    mark: "07",
    heading: "Nuestra primera señal",
    line: "Una noche muy lejos de aquí inventamos un idioma. Un destello quería decir «ya llegué», y dos, «duerme bien».",
    action: "Cruzar el canal",
  },
  {
    port: "La boya",
    mark: "18",
    heading: "Tu voz, en medio del mar",
    line: "Cada viernes, mientras hago café, vuelvo a poner ese audio en el que intentas enseñarme a silbar. Sigo siendo un desastre.",
    action: "Navegar hasta la costa",
  },
  {
    port: "Tu orilla",
    mark: "26",
    heading: "Nos queda una señal",
    line: "Tres destellos significaban algo que nunca me atreví a decir. Mándalos desde tu orilla y mira cómo te respondo.",
    action: "Enviar un destello",
  },
];
const positions = [
  [134, 455],
  [271, 481],
  [420, 462],
  [565, 419],
];

function Sailboat() {
  return (
    <g className="beacon-boat">
      <path d="M-40 -1H47L29 16H-26Z" fill="#f2ae61" />
      <path d="M-39 3H42L27 16H-26Z" fill="#893f41" />
      <path d="M-27 14H33L25 20H-19Z" fill="#06192b" />
      <path
        d="M0 -98V2M-3 -82L-41 -1M3 -61L34 -1"
        stroke="#10243e"
        strokeWidth="2"
        fill="none"
      />
      <path d="M3 -91Q38 -57 34 -10Q14 -14 3 -8Z" fill="#f9e8c0" />
      <path d="M9 -80Q23 -49 18 -17L29 -15Q30 -54 9 -80Z" fill="#ffe1ab" />
      <path d="M-5 -72Q-23 -35 -33 -10L-4 -7Z" fill="#ffa266" />
      <path d="M2 -100Q14 -106 24 -97L24 -89Q12 -96 2 -90Z" fill="#ed6651" />
      <path d="M-22 -10H8L14 0H-26Z" fill="#283f56" />
      <path d="M-18 -5H-5" stroke="#ffda89" strokeWidth="5" />
      <path
        d="M-56 17Q-26 23 21 19M-74 22Q-40 29 12 25M31 19L64 16"
        stroke="#b1ffee"
        strokeWidth="1.7"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

export function Seascape({
  stop,
  flashes = 0,
}: {
  stop: number;
  flashes?: number;
}) {
  const id = useId();
  const [x, y] = positions[stop];
  const warm = flashes === 3;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="beacon-map"
      aria-hidden="true"
      viewBox="0 0 800 600"
    >
      <defs>
        <linearGradient id={id + "-sky"} x2="0" y2="1">
          <stop stopColor="#071729" />
          <stop offset=".66" stopColor="#134963" />
          <stop offset=".9" stopColor="#498290" />
          <stop offset="1" stopColor="#e49473" />
        </linearGradient>
        <linearGradient id={id + "-sea"} x2="0" y2="1">
          <stop stopColor="#217083" />
          <stop offset=".54" stopColor="#0e4157" />
          <stop offset="1" stopColor="#071729" />
        </linearGradient>
        <linearGradient id={id + "-ray"} x1="1" x2="0">
          <stop stopColor="#fff3b6" stopOpacity=".97" />
          <stop offset=".33" stopColor="#ffe399" stopOpacity=".3" />
          <stop offset="1" stopColor="#ffe399" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id + "-tower"}>
          <stop stopColor="#ffe4b6" />
          <stop offset=".53" stopColor="#ffdcac" />
          <stop offset=".54" stopColor="#b18f77" />
          <stop offset="1" stopColor="#5f5361" />
        </linearGradient>
        <radialGradient id={id + "-glow"}>
          <stop stopColor="#fff4ad" />
          <stop offset=".24" stopColor="#ffd375" stopOpacity=".52" />
          <stop offset="1" stopColor="#ffe199" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id + "-moon"}>
          <stop stopColor="#fff3d2" />
          <stop offset="1" stopColor="#fff3d2" stopOpacity="0" />
        </radialGradient>
        <g id={id + "-gull"}>
          <path
            d="M-18 -4Q-9 -9 0 3Q10 -9 18 -5Q5 -5 0 8Q-7 -5 -18 -4"
            fill="#b2d5cf"
          />
        </g>
        <g id={id + "-tree"}>
          <path
            d="M0 0L-14 45L-9 43L-16 63L-7 61L-21 87H21L7 61L16 63L9 43L14 45Z"
            fill="#091d2d"
          />
        </g>
      </defs>
      <path fill={`url(#${id}-sky)`} d="M0 0H800V380H0Z" />
      <g opacity={warm ? 0.76 : 0.16} className="beacon-dawn" fill="#fa7765">
        <path d="M0 311Q307 320 472 338L70 340Z" />
        <path d="M151 307Q402 307 731 332L406 320Z" />
      </g>
      {Array.from({ length: 135 }, (_, i) => (
        <circle
          key={i}
          fill="#f7e9c0"
          cx={20 + ((i * 139) % 750)}
          cy={8 + ((i * 101) % 291)}
          r={i % 9 === 0 ? 1.7 : 0.8}
          className={i % 8 ? "" : "beacon-star"}
          opacity={i % 3 === 0 ? 0.45 : 0.87}
        />
      ))}
      <circle
        cx="222"
        cy="135"
        r="123"
        fill={`url(#${id}-moon)`}
        opacity=".33"
      />
      <circle
        cx="222"
        cy="135"
        r="61"
        fill="none"
        stroke="#fff5d6"
        strokeWidth=".8"
        opacity=".5"
      />
      <circle cx="222" cy="135" r="44" fill="#fff5ce" />
      <path d="M198 112Q176 142 211 165Q180 146 198 112" fill="#ffdeb0" />
      {[
        [-11, 39],
        [72, 12],
        [15, -13],
        [146, 35],
      ].map(([dx, dy]) => (
        <use key={dx} href={"#" + id + "-gull"} x={344 + dx} y={226 + dy} />
      ))}
      <path
        d="M0 376V235L54 237L81 211L109 255L139 247L196 289L246 303L273 324L327 306L374 336L458 292L501 299L547 281L634 299L697 254L800 233V376Z"
        fill="#204658"
      />
      <path
        d="M0 376V259L45 255L109 284L125 308L188 306L255 342L277 338L292 351L388 341L418 345L449 330L472 331L528 310L600 329L800 303V376Z"
        fill="#123749"
      />
      <path d="M0 354H800V600H0Z" fill={`url(#${id}-sea)`} />
      <path
        d="M0 356H800"
        fill="none"
        stroke="#ffc27f"
        strokeWidth="1.5"
        opacity=".45"
      />
      <g fill="none" strokeLinecap="round">
        {Array.from({ length: 99 }, (_, i) => (
          <path
            key={i}
            d={`M${((i * 101) % 795) - 57} ${361 + ((i * 113) % 203)} q ${13 + (i % 24)} -4 ${48 + (i % 125)} 2`}
            stroke={i % 3 ? "#79d4da" : "#a4fce8"}
            opacity={i % 4 === 0 ? 0.34 : 0.15}
            strokeWidth={i % 6 ? 1 : 2.5}
            className={i % 6 ? "" : "beacon-swell"}
          />
        ))}
        {Array.from({ length: 24 }, (_, i) => (
          <path
            key={i}
            d={`M${154 + ((i * 13) % 73)} ${360 + i * 7} h${(116 - i * 5 + 9 * Math.cos(i)).toFixed(2)}`}
            stroke="#f7e8b4"
            opacity={0.71 - i * 0.025}
            strokeWidth={(i % 3) + 1}
          />
        ))}
      </g>
      <path
        d="M0 301L65 330L82 359L140 375L116 385L0 407ZM800 186L754 241L706 267L639 275L580 294L548 328L507 336L490 368L613 375L723 423L800 411Z"
        fill="#0d283d"
      />
      <path
        d="M800 298L748 276L649 275L566 312L527 353L591 341L631 354L681 372L747 364L800 400Z"
        fill="#183b51"
      />
      <path
        d="M593 288L604 254L617 254L617 240L662 240L716 269L736 308L623 302L605 314L535 332Z"
        fill="#866153"
      />
      <path
        d="M566 314L652 273L725 280L798 354L711 325L619 336Z"
        fill="#102942"
      />
      <g>
        <path d="M633 150H666L680 279H618Z" fill={`url(#${id}-tower)`} />
        <path
          d="M631 173H668L671 201H628ZM625 227H674L677 250H622Z"
          fill="#ba4b3e"
        />
        <path
          d="M650 174H667L671 201H650ZM650 227H674L677 250H650Z"
          fill="#803641"
        />
        <path d="M626 153H672L666 162H632Z" fill="#1e2232" />
        <path
          d="M627 153V141H672V153M619 154H681"
          stroke="#0c2032"
          fill="none"
          strokeWidth="2"
        />
        <path d="M634 119H665V149H634Z" fill="#2a414e" />
        <path d="M637 122H662V147H637Z" fill={stop ? "#fff8b4" : "#607380"} />
        <path d="M625 119Q648 82 674 119Z" fill="#d6533e" />
        <path
          d="M649 101V86M627 119H672M650 120V148"
          stroke="#092437"
          strokeWidth="2.7"
        />
        <path
          d="M639 175V161M638 219V207M646 277V261"
          stroke="#173148"
          strokeWidth="7"
        />
        <path d="M690 271V241L721 218L750 243V279Z" fill="#e4a875" />
        <path
          d="M681 246L721 210L760 246L750 245L718 226L690 245Z"
          fill="#6c2e32"
        />
        <path d="M703 250H714V260H703ZM726 248H737V260H726Z" fill="#fff59c" />
        <use href={"#" + id + "-tree"} x="773" y="212" />
        <use href={"#" + id + "-tree"} x="758" y="236" />
      </g>
      <g className="beacon-on" opacity={stop ? 1 : 0}>
        <g className="beacon-sweep">
          <path d="M650 134L11 372L28 115Z" fill={`url(#${id}-ray)`} />
        </g>
        <circle cx="650" cy="134" r="75" fill={`url(#${id}-glow)`} />
        <circle cx="650" cy="134" r="7" fill="#fffde0" />
        {Array.from({ length: 10 }, (_, i) => (
          <path
            key={i}
            d={`M${615 + ((i * 23) % 40)} ${382 + i * 8}h${44 - i * 4}`}
            stroke="#ffdc90"
            opacity={0.72 - i * 0.05}
            strokeWidth="2"
          />
        ))}
      </g>
      <g className="beacon-float">
        <path d="M330 441L337 424H349L354 441L350 448H336Z" fill="#db5a45" />
        <path d="M343 398V428" stroke="#0f273d" strokeWidth="5" />
        <circle
          cx="343"
          cy="396"
          r="5"
          fill={stop >= 2 ? "#fff8ba" : "#87394b"}
        />
        {stop >= 2 && (
          <circle cx="343" cy="396" r="32" fill={`url(#${id}-glow)`} />
        )}
      </g>
      <g
        style={{ transform: `translate(${x}px,${y}px)` }}
        className="beacon-journey"
      >
        <Sailboat />
        {flashes > 0 && (
          <circle
            key={flashes}
            cx="1"
            cy="-97"
            r="64"
            fill={`url(#${id}-glow)`}
            className="beacon-signal"
          />
        )}
      </g>
      <path
        d="M0 520L65 491L99 497L106 518L153 535L221 555L234 600H0ZM800 468L747 487L738 515L601 562L558 600H800Z"
        fill="#08192b"
      />
      <g fill="#162e44">
        <path d="M0 521L55 499L72 502L28 534ZM132 536L146 544L173 548L185 566Z" />
        <path d="M800 493L741 510L757 525L780 513L800 514Z" />
      </g>
      {warm && (
        <g>
          <g transform="translate(424 108)">
            <path
              className="beacon-stars"
              d="M0 62L-67 5L-54-31L-20-36L0-16L20-36L54-31L67 5Z"
              fill="none"
              stroke="#ffe5aa"
              strokeWidth="2"
              pathLength="1"
            />
            {[
              [0, 62],
              [-67, 5],
              [-54, -31],
              [-20, -36],
              [0, -16],
              [20, -36],
              [54, -31],
              [67, 5],
            ].map(([x, y], i) => (
              <g key={i} transform={"translate(" + x + " " + y + ")"}>
                <g
                  className="beacon-wish"
                  style={{ animationDelay: i * 0.18 + "s" }}
                >
                  <circle r="20" fill={"url(#" + id + "-glow)"} />
                  <path
                    d="M0-11L3-2L8 0L3 2L0 11L-3 2L-8 0L-3-2Z"
                    fill="#fff9d8"
                  />
                </g>
              </g>
            ))}
          </g>
          {[0, 1, 2].map((i) => (
            <circle
              key={i}
              className="beacon-reply"
              cx="650"
              cy="135"
              fill="none"
              r={45 + i * 23}
              stroke="#fff2a1"
              strokeWidth="1.8"
              style={{ animationDelay: i * 0.5 + "s" }}
            />
          ))}
        </g>
      )}
    </svg>
  );
}

export function Crossing() {
  const [stop, setStop] = useState(0);
  const [flashes, setFlashes] = useState(0);
  const page = logbook[stop];
  const done = flashes === 3;
  function sail() {
    if (stop < 3) setStop(stop + 1);
    else if (!done) setFlashes(flashes + 1);
    else {
      setStop(0);
      setFlashes(0);
    }
  }
  return (
    <section className="beacon" data-finished={done}>
      <header>
        <span>
          Simón <i aria-hidden="true" />
          Violeta
        </span>
        <h1>La luz que nos une</h1>
      </header>
      <div className="beacon-voyage">
        <div className="beacon-cove">
          <Seascape stop={stop} flashes={flashes} />
          <ol aria-label="Etapas del viaje">
            {logbook.map((entry, i) => (
              <li
                key={entry.port}
                aria-current={i === stop ? "step" : undefined}
                data-sailed={i <= stop}
              >
                <b aria-hidden="true" /> {entry.port}
              </li>
            ))}
          </ol>
        </div>
        <div className="beacon-log">
          <div aria-live="polite" aria-atomic="true">
            <article key={stop + Number(done)}>
              <small>
                {done ? "De regreso a ti" : "Bitácora · Milla " + page.mark}
              </small>
              <h2>{done ? "Te amo, Violeta" : page.heading}</h2>
              <p>
                {done
                  ? "Llego el viernes en el primer bus, mi vida. Deja mi silla junto a la tuya en el balcón. Llevo café para dos y una semana entera para aprender a silbar."
                  : page.line}
              </p>
            </article>
            {stop === 3 && (
              <div className="beacon-tally">
                {[0, 1, 2].map((i) => (
                  <i key={i} data-lit={i < flashes} aria-hidden="true">
                    ✷
                  </i>
                ))}
                {flashes} de 3 destellos
              </div>
            )}
          </div>
          <button type="button" onClick={sail} className="beacon-advance">
            <span key={stop + flashes} aria-hidden="true">
              {done ? "↺" : stop === 3 ? "✦" : "→"}
            </span>{" "}
            {done ? "Volver al muelle" : page.action}
          </button>
        </div>
      </div>
    </section>
  );
}
