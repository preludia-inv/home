import { asset } from "../config";
import type { Demo } from "../demos";

export function DemoArt({
  demo,
  eager = false,
}: {
  demo: Demo;
  eager?: boolean;
}) {
  return (
    <div className={`demo-art art-${demo.id}`} aria-hidden="true">
      <img
        src={asset(`images/portraits/${demo.id}-thumb.webp`)}
        width="480"
        height="320"
        alt=""
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
      />
      <div className="art-shape">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="art-lettering">
        <small>
          {demo.type === "Bodas" ? "Nos casamos" : "Mis quince años"}
        </small>
        <strong>{demo.names}</strong>
        <span>{demo.title}</span>
      </div>
    </div>
  );
}
