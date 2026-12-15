import { asset } from "../../config";
import { demoLogistics } from "../../lib/demo-logistics";
import { Calendar, type DemoProps } from "../demo-parts";
import { Directions, Time } from "../wedding-parts";

export function Portrait({
  demo,
  frame = "",
  alt,
}: DemoProps & {
  frame?: "" | "-story-1" | "-story-2" | "-detail";
  alt?: string;
}) {
  return (
    <img
      className="degree-print"
      width={600}
      height={600}
      loading={frame ? "lazy" : "eager"}
      decoding="async"
      src={asset("images/portraits/" + demo.id + frame + ".webp")}
      alt={alt ?? "Retrato de grado de " + demo.names}
    />
  );
}

export function Agenda({ demo }: DemoProps) {
  return (
    <ol className="degree-setlist">
      {demoLogistics(demo).agenda.map(({ label, date }) => (
        <li key={label}>
          <Time date={date} />
          <span>{label}</span>
        </li>
      ))}
    </ol>
  );
}

export function Venue({ demo }: DemoProps) {
  const {
    sites: [site],
    access,
    gifts,
  } = demoLogistics(demo);
  return (
    <div className="degree-venue">
      <strong>{site.name}</strong>
      <p>
        {site.area} · {demo.city}
      </p>
      <Directions demo={demo} site={site} />
      <p>{access}</p>
      <p>{demo.dress}</p>
      {gifts && <p>{gifts}</p>}
      <Calendar demo={demo} label="Añadir al calendario" />
    </div>
  );
}
