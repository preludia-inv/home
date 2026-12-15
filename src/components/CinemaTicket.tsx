import type { ReactNode } from "react";
import { demoLogistics } from "../lib/demo-logistics";
import type { DemoProps } from "./demo-parts";
import { Time, WeddingDate } from "./wedding-parts";

function Reel() {
  return (
    <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
      <circle
        cx="20"
        cy="20"
        r="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="20" cy="20" r="2" fill="currentColor" />
      {[0, 72, 144, 216, 288].map((angle) => (
        <circle
          key={angle}
          cx="20"
          cy="10"
          r="4.7"
          transform={`rotate(${angle} 20 20)`}
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

export function CinemaTicket({
  demo,
  name,
  total,
  children,
}: DemoProps & {
  name: string;
  total: number;
  children: ReactNode;
}) {
  const arrival = demoLogistics(demo).sites[0].arrival;
  const serial = demo.date.slice(2, 10).split("-").reverse().join("");
  return (
    <details className="cine-admission">
      <summary>
        <span className="cine-pass">
          <span className="cine-engraving">
            <span className="cine-marquee">★ Cine {demo.city} ★</span>
            <strong>{demo.names}</strong>
            <em>{demo.title}</em>
            <span className="cine-showtime">
              <WeddingDate demo={demo} /> <Time date={arrival} />
            </span>
            <span className="cine-patron" aria-live="polite">
              <b>{name.trim() || "Invitado de ejemplo"}</b>
              <span>
                {total === 0
                  ? "No asistiré"
                  : total === 1
                    ? "1 persona"
                    : total + " personas"}
              </span>
            </span>
            <span className="cine-number">Muestra · N.º {serial}</span>
          </span>
          <span className="cine-stub" aria-hidden="true">
            <Reel />
            <b>ENTRADA</b>
            <span>{serial}</span>
          </span>
          <span className="cine-mark" aria-hidden="true">
            ★ DEMO ★
          </span>
        </span>
        <span className="cine-tear">
          <span>Desprender el talón y responder</span>
          <span>Cerrar y volver a unir el talón</span>
        </span>
      </summary>
      <div className="cine-reservation">{children}</div>
    </details>
  );
}
