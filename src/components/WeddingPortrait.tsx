import { asset } from "../config";
import type { Demo } from "../demos";

export function WeddingPortrait({
  demo,
  className = "",
  eager = false,
  detail = false,
  suffix = "",
  alt,
  caption,
}: {
  demo: Demo;
  className?: string;
  eager?: boolean;
  detail?: boolean;
  suffix?: string;
  alt?: string;
  caption?: string;
}) {
  const scene = detail || suffix === "-detail";
  const story = suffix.startsWith("-story");
  const [width, height] = scene
    ? [552, 308]
    : story
      ? demo.id === "cine"
        ? [882, 885]
        : [440, 440]
      : [1536, 1024];
  return (
    <figure
      className={`wedding-portrait ${className}`}
      data-frame={scene ? "detail" : story ? "story" : "hero"}
    >
      <img
        src={asset(
          `images/portraits/${demo.id}${detail ? "-detail" : suffix}.webp`,
        )}
        alt={
          alt ??
          (scene
            ? `Ambiente de la boda de ${demo.names}`
            : `Retrato ficticio de ${demo.names}`)
        }
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
      />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
