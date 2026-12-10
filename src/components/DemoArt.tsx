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
      {demo.id === "jardin" && (
        <img
          src={asset("images/wedding.webp")}
          width="640"
          height="800"
          alt=""
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
        />
      )}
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
