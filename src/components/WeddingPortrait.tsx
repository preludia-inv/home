import { asset } from "../config";
import type { Demo } from "../demos";

export function WeddingPortrait({
  demo,
  className = "",
  eager = false,
  detail = false,
  suffix = "",
}: {
  demo: Demo;
  className?: string;
  eager?: boolean;
  detail?: boolean;
  suffix?: string;
}) {
  return (
    <figure className={`wedding-portrait ${className}`}>
      <img
        src={asset(
          `images/portraits/${demo.id}${detail ? "-detail" : suffix}.webp`,
        )}
        alt={detail ? "" : `Retrato ficticio de ${demo.names}`}
        width={768}
        height={960}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </figure>
  );
}
