import { useState } from "react";
import { asset } from "../config";
import type { Demo } from "../demos";

type Frame = { key: string; label: string; note: string };

const stories: Readonly<Record<string, Frame[]>> = {
  jardin: [
    {
      key: "-story-1",
      label: "Un paseo entre hojas",
      note: "Lucía y Martín pasean juntos por el invernadero",
    },
    {
      key: "-story-2",
      label: "La sobremesa",
      note: "La pareja celebra entre flores y luz de velas",
    },
  ],
  cine: [
    {
      key: "-story-1",
      label: "Antes de que empiece la función",
      note: "Los novios se toman de la mano en la sala de cine",
    },
    {
      key: "-story-2",
      label: "Una escena bajo la lluvia",
      note: "La pareja se ríe a la entrada del cine en blanco y negro",
    },
  ],
  orbita: [
    {
      key: "-story-1",
      label: "La primera estrella",
      note: "Valentina se asoma a un telescopio al anochecer",
    },
    {
      key: "-story-2",
      label: "Un baile bajo las estrellas",
      note: "Valentina baila con su vestido lavanda bajo el cielo del planetario",
    },
    {
      key: "-story-3",
      label: "La estrella de papel",
      note: "Valentina sostiene una estrella de papel junto a una lámpara",
    },
    {
      key: "-story-4",
      label: "Una nota para guardar",
      note: "Valentina guarda mensajes junto a una hilera de estrellas de papel",
    },
    {
      key: "-story-5",
      label: "Mirar hacia arriba",
      note: "Valentina mira las luces violetas del planetario",
    },
    {
      key: "-story-6",
      label: "Después de la fiesta",
      note: "Valentina mira las fotos impresas junto a la ventana",
    },
  ],
  arcade: [
    {
      key: "-story-1",
      label: "La primera partida",
      note: "Isabela sonríe con los mandos de una máquina arcade",
    },
    {
      key: "-story-2",
      label: "La pista se ilumina",
      note: "Isabela mira las luces violetas y verdes de su fiesta",
    },
  ],
};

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
    ...(stories[demo.id] ?? []),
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
        {frames.map((frame, index) => (
          <button
            key={frame.key}
            type="button"
            aria-pressed={photo === index}
            onClick={() => setPhoto(index)}
          >
            {index === 0 ? (
              "Retrato"
            ) : index === 1 ? (
              "Ambiente"
            ) : (
              <>
                <span aria-hidden="true">{index - 1}</span>
                <span className="album-sr">{frame.label}</span>
              </>
            )}
          </button>
        ))}
      </div>
    </section>
  );
}
