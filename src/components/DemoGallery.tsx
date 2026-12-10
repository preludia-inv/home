import { useState } from "react";
import { asset } from "../config";
import type { Demo } from "../demos";

export function DemoGallery({ demo }: { demo: Demo }) {
  const [photo, setPhoto] = useState(0);
  const frames = [
    {
      key: "",
      label: demo.names,
      note:
        demo.type === "Bodas"
          ? "Retrato de la pareja"
          : "Retrato de la quinceañera",
    },
    {
      key: "-detail",
      label: "El ambiente de la celebración",
      note: "Dirección visual de esta invitación",
    },
  ];
  return (
    <section
      className="demo-album"
      id={`album-${demo.id}`}
      aria-label="Álbum de la invitación"
      tabIndex={-1}
    >
      <div className="album-heading">
        <h3>Álbum</h3>
        <p>Fotografías conceptuales de una celebración ficticia.</p>
      </div>
      <figure className={`album-photo album-photo-${photo}`}>
        <img
          key={frames[photo].key}
          src={asset(`images/portraits/${demo.id}${frames[photo].key}.webp`)}
          width="1280"
          height="850"
          alt={frames[photo].note}
          loading="lazy"
          decoding="async"
        />
        <figcaption aria-live="polite">{frames[photo].label}</figcaption>
      </figure>
      <div
        className="album-choices"
        role="group"
        aria-label="Elegir foto del álbum"
      >
        <button
          type="button"
          aria-pressed={photo === 0}
          onClick={() => setPhoto(0)}
        >
          Retrato
        </button>
        <button
          type="button"
          aria-pressed={photo === 1}
          onClick={() => setPhoto(1)}
        >
          Ambiente
        </button>
      </div>
    </section>
  );
}
