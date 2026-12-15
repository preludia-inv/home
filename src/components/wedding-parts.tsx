import {
  demoLogistics,
  formatDemoTime,
  googleDemoCalendar,
} from "../lib/demo-logistics";
import type { DemoSite } from "../lib/demo-logistics";
import type { DemoProps } from "./demo-parts";
const dateFormat = new Intl.DateTimeFormat("es-CO", {
  dateStyle: "long",
  timeZone: "America/Bogota",
});

export function WeddingDate({ demo }: DemoProps) {
  const arrival = demoLogistics(demo).sites[0].arrival;
  return (
    <time dateTime={arrival.toISOString()}>{dateFormat.format(arrival)}</time>
  );
}

export function Time({ date }: { date: Date }) {
  return <time dateTime={date.toISOString()}>{formatDemoTime(date)}</time>;
}

export function Directions({ demo, site }: DemoProps & { site: DemoSite }) {
  return (
    <div className="wed-directions">
      <a
        href={site.mapUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={"Abrir en Google Maps: " + site.title}
      >
        Cómo llegar <span aria-hidden="true">↗</span>
      </a>
      <a
        href={googleDemoCalendar(demo, site)}
        target="_blank"
        rel="noreferrer"
        aria-label={"Google Calendar: " + site.title}
      >
        Google Calendar <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}

export function focusInvitationSection(
  button: HTMLButtonElement,
  targetId: string,
) {
  const element = button
    .closest(".experience")
    ?.querySelector<HTMLElement>("#" + targetId);
  element?.focus({ preventScroll: true });
  element?.scrollIntoView({ block: "start" });
}
