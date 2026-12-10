import { useState } from "react";
import type { DemoProps } from "./demo-parts";
import "./premium-demo.css";

const passes = [
  { name: "Familia Ríos", seats: 4, table: "Mesa 6" },
  { name: "Familia Beltrán", seats: 2, table: "Mesa 3" },
  { name: "Familia Mora", seats: 3, table: "Mesa 5" },
] as const;

type Response = { count: number; checkedIn: boolean };

export function PremiumDemo({ demo }: DemoProps) {
  const [family, setFamily] = useState(0);
  const [count, setCount] = useState(passes[0].seats as number);
  const [responses, setResponses] = useState<Record<number, Response>>({});
  const [view, setView] = useState<"pase" | "panel">("pase");
  const [announcement, setAnnouncement] = useState("");
  const activePass = passes[family];
  const answered = Object.values(responses);
  const confirmed = answered.reduce((total, reply) => total + reply.count, 0);
  const pending = passes.length - answered.length;
  const declines = answered.filter((reply) => reply.count === 0).length;
  const entered = answered.reduce(
    (total, reply) => total + (reply.checkedIn ? reply.count : 0),
    0,
  );

  function recordResponse() {
    setResponses((previous) => ({
      ...previous,
      [family]: {
        count,
        checkedIn:
          previous[family]?.count === count && previous[family].checkedIn,
      },
    }));
    setAnnouncement(
      `Actualizaste la respuesta de ${activePass.name} en el ejemplo.`,
    );
  }

  function checkIn(index: number) {
    setResponses((previous) => ({
      ...previous,
      [index]: { ...previous[index], checkedIn: true },
    }));
    setAnnouncement(
      `Marcaste la entrada de ${passes[index].name} en el ejemplo.`,
    );
  }

  return (
    <section
      className="premium-demo"
      id={`premium-${demo.id}`}
      tabIndex={-1}
      aria-labelledby={`premium-title-${demo.id}`}
    >
      <div className="premium-demo-inner">
        <header className="premium-demo-heading">
          <h3 id={`premium-title-${demo.id}`}>
            Pase familiar y panel de anfitriones
          </h3>
          <p>
            Funciones previstas para Premium. Ensaya con familias ficticias. Las
            respuestas solo existen mientras tienes abierta esta demo.
          </p>
        </header>
        <div
          role="group"
          aria-label="Perspectiva del ejemplo"
          className="premium-demo-tabs"
        >
          <button
            type="button"
            onClick={() => setView("pase")}
            aria-pressed={view === "pase"}
          >
            Pase de invitado
          </button>
          <button
            type="button"
            onClick={() => setView("panel")}
            aria-pressed={view === "panel"}
          >
            Panel de anfitriones
          </button>
        </div>
        {view === "pase" ? (
          <div className="premium-demo-pass">
            <div className="premium-pass-identity">
              <p>Pase de muestra</p>
              <h4>{activePass.name}</h4>
              <div>
                <b>{activePass.seats} cupos</b>
                <span>{activePass.table}</span>
              </div>
            </div>
            <div className="premium-pass-options">
              <label>
                Familia de ejemplo
                <select
                  value={family}
                  onChange={(event) => {
                    const next = Number(event.target.value);
                    setFamily(next);
                    setCount(responses[next]?.count ?? passes[next].seats);
                  }}
                >
                  {passes.map(({ name }, index) => (
                    <option key={name} value={index}>
                      {name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Cuántas personas asistirán
                <select
                  value={count}
                  onChange={(event) => setCount(Number(event.target.value))}
                >
                  <option value={0}>No asistiremos</option>
                  {Array.from({ length: activePass.seats }, (_, index) => (
                    <option key={index + 1} value={index + 1}>
                      {index + 1} {index === 0 ? "persona" : "personas"}
                    </option>
                  ))}
                </select>
              </label>
              <button type="button" onClick={recordResponse}>
                Aplicar respuesta de prueba
              </button>
            </div>
          </div>
        ) : (
          <div className="premium-demo-panel">
            <dl className="premium-demo-stats">
              {[
                ["Personas confirmadas", confirmed],
                ["Familias pendientes", pending],
                ["Familias que no asisten", declines],
                ["Personas que ingresaron", entered],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <ul
              className="premium-demo-roster"
              aria-label="Familias de ejemplo"
            >
              {passes.map(({ name, table, seats }, index) => {
                const reply = responses[index];
                return (
                  <li key={name}>
                    <div>
                      <b>{name}</b>
                      <span>
                        {table} · {seats} cupos
                      </span>
                    </div>
                    <span>
                      {!reply
                        ? "Pendiente"
                        : reply.count > 0
                          ? `${reply.count} ${reply.count === 1 ? "persona" : "personas"}`
                          : "No asiste"}
                    </span>
                    {reply && reply.count > 0 && (
                      <button
                        type="button"
                        disabled={reply.checkedIn}
                        onClick={() => checkIn(index)}
                        aria-label={
                          reply.checkedIn
                            ? `Entrada de ${name} registrada en la demo`
                            : `Simular ingreso de ${name}`
                        }
                      >
                        {reply.checkedIn
                          ? "Ingreso simulado"
                          : "Simular ingreso"}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
        <p
          className="premium-demo-announcement"
          role="status"
          aria-live="polite"
        >
          {announcement}
        </p>
      </div>
    </section>
  );
}
