import { useState } from "react";
import { demoLogistics } from "../lib/demo-logistics";
import {
  Directions,
  Time,
  WeddingDate,
  focusInvitationSection,
} from "./wedding-parts";
import { Calendar, Countdown } from "./demo-parts";
import type { DemoProps } from "./demo-parts";
import { DemoConfirmation } from "./DemoGuestDetails";
import { DemoGallery } from "./DemoGallery";
import { WeddingPortrait } from "./WeddingPortrait";
import "./paper-wedding.css";

export function Fold({ demo }: DemoProps) {
  const [fold, setFold] = useState(0);
  function revealPage(edge: Element, pageIndex: number) {
    const page = edge
      .closest(".crane-folds")
      ?.querySelectorAll(".crane-front, .crane-joint")[pageIndex];
    page?.scrollIntoView({ block: "start" });
  }

  function turn(button: HTMLButtonElement, next: number) {
    const edge = button
      .closest(".crane-folds")
      ?.querySelectorAll(".crane-joint")[Math.max(fold, next) - 1];
    if (!edge) return;
    // Hand off keyboard focus before the active button becomes disabled.
    if (next === 0 || next === 2) {
      const controls = button.closest("nav")?.querySelectorAll("button");
      controls?.[next === 0 ? 1 : 0].focus({ preventScroll: true });
    }
    if (
      next < fold &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      revealPage(edge, next);
    } else {
      edge.scrollIntoView({ block: "start" });
    }
    setFold(next);
  }
  const {
    agenda,
    sites: [site],
    access,
    gifts,
  } = demoLogistics(demo);
  return (
    <div className={"crane wed sheet-" + fold}>
      <header className="crane-cover">
        <div className="crane-bird" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <span>{demo.names}</span>
        <h2>{demo.title}</h2>
        <WeddingDate demo={demo} />
        <p>{demo.invitation}</p>
      </header>
      <section className="crane-folds" aria-label="Pliegues">
        <div className="crane-front">
          <WeddingPortrait demo={demo} eager />
          <article>
            <h3>{demo.moments[0][0]}</h3>
            <p>{demo.moments[0][1]}</p>
          </article>
        </div>
        <nav className="crane-bookmark" aria-label="Pliegues de la carta">
          <button
            type="button"
            disabled={!fold}
            onClick={(event) => turn(event.currentTarget, fold - 1)}
          >
            Plegar
          </button>
          <span aria-live="polite">{fold + 1} / 3</span>
          <button
            type="button"
            disabled={fold === 2}
            onClick={(event) => turn(event.currentTarget, fold + 1)}
          >
            Desdoblar
          </button>
        </nav>
        {demo.moments.slice(1).map(([title, story], index) => (
          <div
            key={title}
            className="crane-joint"
            inert={fold <= index}
            onTransitionEnd={(event) => {
              if (
                event.target !== event.currentTarget ||
                event.propertyName !== "grid-template-rows" ||
                fold !== index
              )
                return;
              // Keep the reverse fold visible until the paper has closed. Don't
              // drag a guest back if they have already scrolled to another section.
              const { top } = event.currentTarget.getBoundingClientRect();
              if (top >= 0 && top <= window.innerHeight)
                revealPage(event.currentTarget, fold);
            }}
          >
            <div className="crane-space">
              <article className="crane-pleat">
                <div className="crane-upper">
                  <WeddingPortrait
                    demo={demo}
                    suffix={"-story-" + (index + 1)}
                  />
                  <h3>{title}</h3>
                </div>
                <div className="crane-lower">
                  <p>{story}</p>
                  {index === 0 ? (
                    <Countdown demo={demo} />
                  ) : (
                    <button
                      type="button"
                      onClick={(event) =>
                        focusInvitationSection(
                          event.currentTarget,
                          "rsvp-origami",
                        )
                      }
                    >
                      Dejo mi grulla
                    </button>
                  )}
                </div>
              </article>
            </div>
          </div>
        ))}
      </section>
      <div
        id="datos-origami"
        className="crane-cards"
        role="region"
        tabIndex={-1}
        aria-label="Datos del evento"
      >
        <section>
          <WeddingDate demo={demo} />
          <h3>{site.name}</h3>
          <p>
            {site.area} · {demo.city}
          </p>
          <Directions demo={demo} site={site} />
          <p>{access}</p>
        </section>
        <section>
          <h3>El día</h3>
          {agenda.map(({ date, label }) => (
            <p key={label}>
              <Time date={date} /> · {label}
            </p>
          ))}
          <Calendar demo={demo} label="Guardar el día" />
        </section>
        <section>
          <WeddingPortrait demo={demo} detail />
          <p>
            {demo.dress} {gifts}
          </p>
        </section>
      </div>
      <DemoGallery demo={demo} />
      <div className="crane-keepsake">
        <DemoConfirmation demo={demo} />
        <p>
          Al llegar encontrarás una grulla de papel. Llévala contigo para
          recordar este día.
        </p>
      </div>
    </div>
  );
}
