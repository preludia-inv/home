import { asset } from "../config";
import type { Demo } from "../demos";

export function DemoArt({
  demo,
  eager = false,
}: {
  demo: Demo;
  eager?: boolean;
}) {
  const wedding = demo.type === "Bodas";
  return (
    <div
      className={`demo-art art-${demo.id} ${wedding ? "art-wide" : "art-square"}`}
      aria-hidden="true"
    >
      <img
        src={asset(`images/portraits/${demo.id}-thumb.webp`)}
        width="480"
        height={wedding ? 320 : 480}
        srcSet={`${asset(`images/portraits/${demo.id}-thumb.webp`)} 480w, ${asset(`images/portraits/${demo.id}.webp`)} ${wedding ? 1536 : demo.type === "15 años" ? 1254 : 620}w`}
        sizes="(max-width: 600px) 80vw, (max-width: 1000px) 43vw, 340px"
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
          {wedding
            ? "Nos casamos"
            : demo.type === "15 años"
              ? "Mis quince años"
              : demo.type}
        </small>
        <strong>{demo.names}</strong>
        <span>{demo.title}</span>
      </div>
    </div>
  );
}
