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
import "./tango.css";

export function Tango({ demo }: DemoProps) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [title, line] = demo.moments[step];
  return (
    <article className="anni tango">
      <header>
        <span className="anni-note">Medellín · Treinta años de casados</span>
        <h2>{demo.title}</h2>
        <p>{demo.names}</p>
        <WeddingDate demo={demo} />
        <nav aria-label="Cartelera">
          <Jump to="tango-pista">La pista</Jump>
          <Jump to="datos-tango">Horarios</Jump>
          <Jump to="rsvp-tango">Reservar</Jump>
        </nav>
      </header>
      <section
        className="tango-scene"
        id="tango-pista"
        tabIndex={-1}
        aria-label="El escenario"
      >
        <div>
          <div className="tango-proscenium" data-open={open}>
            <Print
              demo={demo}
              alt="Celia y Ramiro bailando tango bajo las luces del salón"
            />
            <div aria-hidden="true">
              C <span>&</span> R
            </div>
          </div>
          <button
            className="tango-drape"
            type="button"
            onClick={() => setOpen(!open)}
          >
            {open ? "Cerrar el telón" : demo.action}
          </button>
        </div>
        <div className="tango-dance">
          <p>{demo.invitation}</p>
          <div className="tango-steps" data-step={step} aria-hidden="true">
            {["l", "r", "l", "r"].map((foot, i) => (
              <svg key={i} className={foot} viewBox="0 0 30 64">
                <path
                  fill="currentColor"
                  d="M10 63Q3 57 6 45L4 38Q-2 21 3 7Q6-2 16 2T26 22L22 44Q27 62 10 63M5 43h18v4H5z"
                  fillRule="evenodd"
                />
              </svg>
            ))}
          </div>
          <div role="status">
            <h3>{title}</h3>
            <p key={title}>{line}</p>
          </div>
          <button
            className="tango-turn"
            type="button"
            onClick={() => setStep((step + 1) % 3)}
          >
            {step === 2 ? "Repetir la tanda" : "Siguiente paso"}{" "}
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
      <section
        className="tango-program"
        id="datos-tango"
        tabIndex={-1}
        aria-label="Datos del evento"
      >
        <div>
          <span className="anni-note">Programa de mano</span>
          <Program demo={demo} />
          <p>{demo.dress}</p>
        </div>
        <Venue demo={demo} />
        <aside>
          <Print demo={demo} shot="-detail" alt="El bandoneón" />
          <Gifts demo={demo} />
        </aside>
      </section>
      <div className="tango-end">
        <aside>
          <span className="anni-note">Primera tanda en</span>
          <Countdown demo={demo} />
          <p>Guárdanos un baile.</p>
          <Jump to="album-tango">Ver las fotos ↓</Jump>
        </aside>
        <DemoConfirmation demo={demo} />
      </div>
      <DemoGallery demo={demo} />
    </article>
  );
}
