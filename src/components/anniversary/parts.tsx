import { asset } from "../../config";
import { demoLogistics } from "../../lib/demo-logistics";
import { Calendar, DateText, type DemoProps } from "../demo-parts";
import { Directions, Time } from "../wedding-parts";
import "./parts.css";

export { DemoGallery } from "../DemoGallery";
export { DemoConfirmation } from "../DemoGuestDetails";
export { Countdown, Jump, type DemoProps } from "../demo-parts";
export { WeddingDate } from "../wedding-parts";

export function Print({
  demo,
  alt,
  shot = "",
}: DemoProps & {
  alt: string;
  shot?: "" | "-story-1" | "-story-2" | "-detail";
}) {
  return (
    <img
      className="anni-print"
      src={asset(`images/portraits/${demo.id}${shot}.webp`)}
      width="600"
      height="600"
      alt={alt}
      loading={shot ? "lazy" : "eager"}
      decoding="async"
    />
  );
}

export function Venue({ demo }: DemoProps) {
  const {
    sites: [site],
    access,
  } = demoLogistics(demo);
  return (
    <div className="anni-venue">
      <h3>{site.name}</h3>
      <DateText demo={demo} />
      <p>
        {site.area}
        {site.area.endsWith(demo.city) ? "" : " · " + demo.city}
      </p>
      <p>{access}</p>
      <Directions demo={demo} site={site} />
      <Calendar demo={demo} label="Guardar la fecha" />
    </div>
  );
}

export function Program({ demo }: DemoProps) {
  return (
    <ol className="anni-program" aria-label="Programa">
      {demoLogistics(demo).agenda.map(({ date, label }) => (
        <li key={label}>
          <Time date={date} />
          <span>{label}</span>
        </li>
      ))}
    </ol>
  );
}

export function Gifts({ demo }: DemoProps) {
  return <p className="anni-gift">{demoLogistics(demo).gifts}</p>;
}
