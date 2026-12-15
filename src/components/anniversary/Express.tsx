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
import "./express.css";

function Line({ station }: { station: number }) {
  return (
    <svg className="express-line" viewBox="0 0 700 218" aria-hidden="true">
      <rect width="700" height="218" fill="#cde6ed" />
      <circle cx="532" cy="55" r="37" fill="#fff1b9" />
      <g
        className="express-hills"
        style={{ transform: `translateX(${-station * 90}px)` }}
      >
        <path
          d="M0 149L0 130 132 42 265 139 509 53 698 123 804 28 900 109V200H0Z"
          fill="#87aba9"
        />
        <path
          d="M0 106L60 128 186 75 306 133 457 80 644 136 752 80 900 139V210H0Z"
          fill="#567877"
        />
        <g fill="#f9f9eb">
          {[50, 214, 390, 680].map((x, i) => (
            <path
              key={x}
              d={`M${x} ${i % 2 ? 25 : 49}q11-19 28-13q16-24 42 1q27-2 32 12Z`}
            />
          ))}
        </g>
      </g>
      <path
        fill="#133d47"
        d="M0 155Q80 130 199 160T440 164Q610 128 700 138V218H0"
      />
      {[38, 294, 550].map((x, i) => (
        <g key={x} transform={`translate(${x + 6} 111)`}>
          <rect
            x="0"
            width="87"
            height="62"
            fill={station === i ? "#fde6aa" : "#ebe5ce"}
          />
          <path d="M-9 0l22-15h61l23 15z" fill="#b94528" />
          <path
            d="M10 9h17v21H10zM59 9h17v21H59zM35 22q8-15 17 0v35H35z"
            fill="#143349"
          />
          <path d="M8 20h21m29 0h20" stroke="#efe2be" strokeWidth="3" />
        </g>
      ))}
      <path
        d="M0 195H700"
        stroke="#d4b983"
        strokeWidth="8"
        strokeDasharray="9 8"
      />
      <path d="M0 189H700M0 200H700" stroke="#f1e1c4" strokeWidth="2" />
      <g
        className="express-ride"
        style={{ transform: `translateX(${15 + station * 256}px)` }}
      >
        <g key={station} className="express-coach">
          <path
            d="M8 144H64V175H8ZM70 128H99V149H144V178H70Z"
            fill="#ce4c26"
            stroke="#13314a"
            strokeWidth="3"
          />
          <path
            fill="#15364b"
            d="M3 141h63v7H3zM67 122h37v7H67zM123 150v-24h-5v-7h21v7h-4v24zM139 160l17 20h-17z"
          />
          <path
            fill="#f6e1a9"
            d="M14 151h10v11H14zM29 151h10v11H29zM44 151h10v11H44zM77 134h14v15H77z"
          />
          {[18, 53, 84, 112, 137].map((x) => (
            <g key={x} transform={`translate(${x} 179)`}>
              <circle r="10" fill="#142639" stroke="#faf5e0" strokeWidth="2" />
              <path
                className="express-wheel"
                d="M0-7V7M-7 0H7"
                stroke="#fbdba5"
                strokeWidth="3"
              />
            </g>
          ))}
          {[0, 1, 2].map((n) => (
            <circle
              key={n}
              className="express-puff"
              style={{ animationDelay: -0.65 * n + "s" }}
              cx="128"
              cy="110"
              r="8"
              fill="#f6f3e9"
            />
          ))}
        </g>
      </g>
    </svg>
  );
}
export function Express({ demo }: DemoProps) {
  const [station, setStation] = useState(0);
  const [checked, setChecked] = useState(false);
  const [stop, line] = demo.moments[station];
  return (
    <div className="anni express">
      <header>
        <h2>{demo.title}</h2>
        <div>
          Servicio especial · 15 años <span>BOG</span>
        </div>
      </header>
      <section className="express-pass" data-checked={checked}>
        <Print demo={demo} alt="Isabel y Julián en la estación" />
        <div>
          <span className="anni-note">Pasajeros</span>
          <h3>{demo.names}</h3>
          <WeddingDate demo={demo} />
          <p>{demo.invitation}</p>
          <button
            type="button"
            className="express-punch"
            onClick={() => setChecked(!checked)}
          >
            {checked ? "Reponer boleto" : "Perforar boleto"}
          </button>
        </div>
        <aside>
          <span className="anni-note">Vagón</span>
          <b>15</b>
          <div className="express-holes" aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
          <Jump to="express-trip">Subir al tren →</Jump>
        </aside>
      </section>
      <section
        id="express-trip"
        aria-label="Viaje de aniversario"
        tabIndex={-1}
      >
        <Line station={station} />
        <nav aria-label="Estaciones">
          {demo.moments.map(([label], i) => (
            <button
              key={label}
              type="button"
              aria-current={i === station ? "step" : undefined}
              onClick={() => setStation(i)}
            >
              {label}
            </button>
          ))}
        </nav>
        <div className="express-story">
          <div role="status">
            <span className="anni-note">
              Estación {station + 1} · {stop}
            </span>
            <p key={stop}>{line}</p>
          </div>
          <button type="button" onClick={() => setStation((station + 1) % 3)}>
            {[demo.action, "Llegar a Bogotá", "Regresar a Usaquén"][station]}
          </button>
        </div>
      </section>
      <div
        className="express-destination"
        id="datos-tren"
        tabIndex={-1}
        role="region"
        aria-label="Datos del evento"
      >
        <article>
          <h3>Llegadas</h3>
          <Program demo={demo} />
          <Countdown demo={demo} />
        </article>
        <Venue demo={demo} />
      </div>
      <div className="express-luggage">
        <p>{demo.dress}</p>
        <Gifts demo={demo} />
      </div>
      <DemoGallery demo={demo} />
      <footer>
        <Print
          demo={demo}
          shot="-detail"
          alt="Una maleta de viaje junto a un reloj"
        />
        <DemoConfirmation
          demo={demo}
          detail={checked ? "Ya perforé mi boleto del expreso." : undefined}
        />
      </footer>
    </div>
  );
}
