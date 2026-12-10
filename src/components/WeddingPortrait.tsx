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
  return (
    <figure className={`wedding-portrait ${className}`}>
      <img
        src={asset(
          `images/portraits/${demo.id}${detail ? "-detail" : suffix}.webp`,
        )}
        alt={alt ?? (detail ? "" : `Retrato ficticio de ${demo.names}`)}
        width={1200}
        height={800}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
      />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
