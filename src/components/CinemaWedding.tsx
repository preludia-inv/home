import { useEffect, useRef, useState } from "react";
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
import "./cinema-wedding.css";

const storyFrames = ["-story-1", "-story-2", "-detail"] as const;
const sceneDescriptions = [
  "Ana y Julián de la mano entre las butacas de cine",
  "Ana y Julián se ríen a la entrada del cine bajo la lluvia",
  "Las butacas rojas de la sala donde se proyectará su historia",
] as const;
const sceneLength = 5400;

export function Cinema({ demo }: DemoProps) {
  const [chapter, setChapter] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [run, setRun] = useState(0);
  const remaining = useRef(sceneLength);
  function cue(index: number, autoplay = false) {
    setPlaying(autoplay);
    setChapter(index);
    setRun((value) => value + 1);
  }
  const { agenda, sites, access, gifts, travel } = demoLogistics(demo);
  useEffect(() => {
    remaining.current = sceneLength;
  }, [chapter, run]);

  useEffect(() => {
    if (!playing) return;
    const start = performance.now();
    const timer = window.setTimeout(() => {
      if (chapter === storyFrames.length - 1) {
        remaining.current = 0;
        setPlaying(false);
      } else setChapter(chapter + 1);
    }, remaining.current);
    return () => {
      window.clearTimeout(timer);
      remaining.current = Math.max(
        0,
        remaining.current - (performance.now() - start),
      );
    };
  }, [chapter, playing, run]);

  return (
    <div className="cine-premiere wed">
      <header className="cine-poster">
        <div className="cine-billing">
          <span>{demo.names} presentan</span>
          <h2>{demo.title}</h2>
          <WeddingDate demo={demo} />
        </div>
        <div className="cine-theatre">
          <WeddingPortrait demo={demo} eager />
          <i aria-hidden="true" />
          <i aria-hidden="true" />
        </div>
      </header>
      <nav className="cine-reel" aria-label="Cartelera">
        {["Tráiler", "Estreno", "Entrada"].map((label, index) => (
          <button
            key={label}
            type="button"
            onClick={(event) => {
              if (!index) cue(0, true);
              focusInvitationSection(
                event.currentTarget,
                ["cine-trailer", "datos-cine", "cine-box-office"][index],
              );
            }}
          >
            <span aria-hidden="true">{["▶", "✦", "▰"][index]}</span> {label}
          </button>
        ))}
      </nav>
      <section id="cine-trailer" tabIndex={-1} className="cine-montage">
        <div className="cine-projector" data-playing={playing}>
          <div className="cine-gate">
            <div
              className="cine-film"
              style={{
                transform: `translateY(-${(chapter * 100) / storyFrames.length}%)`,
              }}
            >
              {storyFrames.map((frame, index) => (
                <div key={frame} aria-hidden={index !== chapter}>
                  <WeddingPortrait
                    demo={demo}
                    suffix={frame}
                    alt={sceneDescriptions[index]}
                  />
                </div>
              ))}
            </div>
            <i
              className="cine-shutter"
              key={run + "-" + chapter}
              aria-hidden="true"
            />
          </div>
          <div className="cine-meter" aria-hidden="true">
            <span>ACTO 0{chapter + 1}</span>
            <span key={run + "-" + chapter} />
            <span>35 MM</span>
          </div>
        </div>
        <div>
          <p className="cine-invitation">{demo.invitation}</p>
          <div aria-live="polite" className="cine-scene" key={chapter}>
            <h3>{demo.moments[chapter][0]}</h3>
            <p>{demo.moments[chapter][1]}</p>
          </div>
          <div
            className="cine-controls"
            role="group"
            aria-label="Reproductor del tráiler"
          >
            <button
              type="button"
              onClick={() => {
                if (!playing && remaining.current === 0) cue(0, true);
                else setPlaying(!playing);
              }}
            >
              {playing ? "Ⅱ Pausar" : "▶ Ver tráiler"}
            </button>
            {demo.moments.map(([label], index) => (
              <button
                key={label}
                aria-label={label}
                type="button"
                aria-pressed={chapter === index}
                onClick={() => cue(index)}
              >
                0{index + 1}
              </button>
            ))}
          </div>
        </div>
      </section>
      <section
        className="cine-listings"
        id="datos-cine"
        aria-label="Datos del evento"
        tabIndex={-1}
      >
        <div className="cine-ticket-title">
          <h3>Itinerario</h3>
          <WeddingDate demo={demo} />
          <Calendar demo={demo} />
        </div>
        <div className="cine-tickets">
          {sites.map((site) => (
            <article key={site.name}>
              <div className="cine-ticket-stub">
                <span>{site.title}</span>
                <Time date={site.arrival} />
              </div>
              <h4>{site.name}</h4>
              <p>
                {site.area} · {demo.city}
              </p>
              <Directions demo={demo} site={site} />
              <ol>
                {agenda
                  .filter((slot) => slot.site.name === site.name)
                  .map(({ date, label }) => (
                    <li key={label}>
                      <Time date={date} /> {label}
                    </li>
                  ))}
              </ol>
            </article>
          ))}
        </div>
        <div className="cine-notes">
          <p>
            {access} {travel}
          </p>
          <p>
            <b>Vestuario del estreno</b> · {demo.dress} {gifts}
          </p>
        </div>
        <button
          type="button"
          className="cine-to-ticket"
          onClick={(event) =>
            focusInvitationSection(event.currentTarget, "cine-box-office")
          }
        >
          Pasar a la taquilla →
        </button>
      </section>
      <DemoGallery demo={demo} />
      <section className="cine-counter" id="cine-box-office" tabIndex={-1}>
        <div>
          <p>Taquilla de la función</p>
          <h3>En primera fila.</h3>
          <button
            type="button"
            onClick={(event) =>
              focusInvitationSection(event.currentTarget, "rsvp-cine")
            }
          >
            Reservar mi entrada
          </button>
          <Countdown demo={demo} />
        </div>
        <DemoConfirmation demo={demo} />
      </section>
    </div>
  );
}
