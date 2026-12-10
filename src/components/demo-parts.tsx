import { useState, useSyncExternalStore } from "react";
import type { ComponentProps, ReactNode } from "react";
import { demoMapUrl } from "../demos";
import type { Demo } from "../demos";
import { DemoArt } from "./DemoArt";
import { DemoFeature } from "./DemoFeature";

export type DemoProps = { demo: Demo };
const dateFormat = new Intl.DateTimeFormat("es-CO", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "America/Bogota",
});

export function DateText({ demo }: DemoProps) {
  return (
    <time dateTime={demo.date}>{dateFormat.format(new Date(demo.date))}</time>
  );
}

function subscribeToClock(update: () => void) {
  const timer = window.setInterval(update, 1000);
  return () => window.clearInterval(timer);
}

const getClockSeconds = () => Math.floor(Date.now() / 1000);
const getServerClock = () => null;

export function Countdown({ demo }: DemoProps) {
  const now = useSyncExternalStore(
    subscribeToClock,
    getClockSeconds,
    getServerClock,
  );
  if (now === null) return null;
  const seconds = Math.max(0, Math.floor(Date.parse(demo.date) / 1000) - now);
  if (!seconds) return <small>La fecha de esta demo ya pasó.</small>;
  return (
    <div className="route-clock" role="group" aria-label="Cuenta regresiva">
      {[
        [Math.floor(seconds / 86400), "días"],
        [Math.floor(seconds / 3600) % 24, "horas"],
        [Math.floor(seconds / 60) % 60, "min"],
        [seconds % 60, "seg"],
      ].map(([value, label]) => (
        <span key={label}>
          <b>{String(value).padStart(2, "0")}</b> {label}
        </span>
      ))}
    </div>
  );
}

export function Place({
  demo,
  label = "Ver ubicación de ejemplo",
}: DemoProps & { label?: string }) {
  return (
    <div className="route-place">
      <b>{demo.venue}</b>
      <span>{demo.city}, Colombia</span>
      <a href={demoMapUrl(demo)} target="_blank" rel="noopener noreferrer">
        {label} ↗
      </a>
    </div>
  );
}

export function Calendar({
  demo,
  label = "Guardar fecha de ejemplo",
}: DemoProps & { label?: string }) {
  function download() {
    const time = (millis: number) =>
      new Date(millis).toISOString().replace(/[-:]|\.\d{3}/g, "");
    const safe = (value: string) =>
      value
        .replaceAll("\\", "\\\\")
        .replace(/\r?\n/g, "\\n")
        .replace(/[,;]/g, (char) => "\\" + char);
    const start = Date.parse(demo.date);
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Preludia//Demos//ES",
      "BEGIN:VEVENT",
      `UID:${demo.id}-demo@preludia`,
      `DTSTAMP:${time(Date.now())}`,
      `DTSTART:${time(start)}`,
      `DTEND:${time(start + 7200000)}`,
      `SUMMARY:${safe(`Demo ficticia de Preludia: ${demo.title}`)}`,
      `LOCATION:${safe(demo.venue)}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ];
    const url = URL.createObjectURL(
      new Blob([lines.join("\r\n"), "\r\n"], {
        type: "text/calendar;charset=utf-8",
      }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = `preludia-demo-${demo.id}.ics`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <button type="button" onClick={download}>
      {label}
    </button>
  );
}

export function Agenda({
  demo,
  variant = "ordered",
}: DemoProps & { variant?: "ordered" | "cards" | "expandable" }) {
  return (
    <div className={`route-agenda agenda-${variant}`}>
      <h3>Itinerario</h3>
      {variant === "expandable" ? (
        demo.schedule.map((item, index) => (
          <details key={item}>
            <summary>{item}</summary>
            <p>{demo.moments[index][1]}</p>
          </details>
        ))
      ) : (
        <ol>
          {demo.schedule.map((item, index) => (
            <li key={item}>
              <b aria-hidden="true">{String(index + 1).padStart(2, "0")}</b>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

export function Attire({ demo }: DemoProps) {
  return (
    <div className="route-attire">
      <h3>Vestuario</h3>
      <p>{demo.dress}</p>
    </div>
  );
}

export function Reply({
  title,
  yes = "Sí, allí estaré",
  no = "No podré asistir",
}: {
  title: string;
  yes?: string;
  no?: string;
}) {
  const [response, setResponse] = useState<boolean | null>(null);
  return (
    <div className="route-reply" role="group" aria-label={title}>
      <h3>{title}</h3>
      <div className="route-options">
        <button
          type="button"
          aria-pressed={response === true}
          onClick={() => setResponse(true)}
        >
          {yes}
        </button>
        <button
          type="button"
          aria-pressed={response === false}
          onClick={() => setResponse(false)}
        >
          {no}
        </button>
      </div>
      <small>Respuesta de prueba. Se queda en esta pantalla.</small>
      <p role="status">
        {response === true
          ? "Ejemplo de respuesta: asistiré."
          : response === false
            ? "Ejemplo de respuesta: no asistiré."
            : ""}
      </p>
    </div>
  );
}

export function Artwork({ demo }: DemoProps) {
  return (
    <div className="route-art">
      <DemoArt demo={demo} eager />
    </div>
  );
}

export function Feature(props: ComponentProps<typeof DemoFeature>) {
  return (
    <div className="experience-feature route-feature">
      <DemoFeature {...props} />
    </div>
  );
}

export function Jump({ to, children }: { to: string; children: ReactNode }) {
  return (
    <a
      href={`#${to}`}
      onClick={(event) => {
        event.preventDefault();
        const target = event.currentTarget
          .closest(".experience")
          ?.querySelector<HTMLElement>(`[id="${to}"]`);
        target?.focus({ preventScroll: true });
        target?.scrollIntoView({ block: "start" });
      }}
    >
      {children}
    </a>
  );
}

export function Ticket({
  demo,
  children,
}: DemoProps & { children?: ReactNode }) {
  return (
    <div className="route-ticket">
      <DateText demo={demo} />
      <Place demo={demo} />
      {children}
    </div>
  );
}
