import { useState } from "react";
import { asset } from "../config";
import type { Demo } from "../demos";

type Frame = { key: string; label: string; note: string };

const stories: Readonly<Record<string, Frame[]>> = {
  marea: [
    {
      key: "-story-1",
      label: "Cuando baja la marea",
      note: "La pareja camina junto al mar a primera hora",
    },
    {
      key: "-story-2",
      label: "Brindis sobre la muralla",
      note: "La pareja brinda junto a la piedra de Cartagena",
    },
  ],
  correo: [
    {
      key: "-story-1",
      label: "Lo que aún guardamos",
      note: "La pareja escribe una carta a mano",
    },
    {
      key: "-story-2",
      label: "Flores en el patio",
      note: "La pareja se ríe en un patio con rosas",
    },
  ],
  cordillera: [
    {
      key: "-story-1",
      label: "La primera parada",
      note: "La pareja contempla un valle cubierto de niebla",
    },
    {
      key: "-story-2",
      label: "Llegamos a la cima",
      note: "La pareja celebra entre flores de montaña",
    },
  ],
  vinilo: [
    {
      key: "-story-1",
      label: "Entre los discos",
      note: "La pareja elige un vinilo en una disquería",
    },
    {
      key: "-story-2",
      label: "La última pista",
      note: "La pareja baila bajo una luz ámbar",
    },
  ],
  archivo: [
    {
      key: "-story-1",
      label: "Café de domingo",
      note: "La pareja comparte un café en la ciudad",
    },
    {
      key: "-story-2",
      label: "La edición que guardamos",
      note: "La pareja posa con la edición del día",
    },
  ],
  atelier: [
    {
      key: "-story-1",
      label: "Antes de servir",
      note: "La pareja prepara una mesa iluminada por velas",
    },
    {
      key: "-story-2",
      label: "El brindis",
      note: "La pareja ríe y levanta las copas en la cena",
    },
  ],
  origami: [
    {
      key: "-story-1",
      label: "El primer doblez",
      note: "La pareja dobla papel rojo sobre una mesa",
    },
    {
      key: "-story-2",
      label: "El último pliegue",
      note: "La pareja camina de la mano por un espacio luminoso",
    },
  ],
  vitral: [
    {
      key: "-story-1",
      label: "Al otro lado del vidrio",
      note: "Sara y Mateo miran el vitral",
    },
    {
      key: "-story-2",
      label: "La luz que queda",
      note: "Sara y Mateo se abrazan entre reflejos de colores",
    },
  ],
  runway: [
    {
      key: "-story-1",
      label: "La prueba",
      note: "Renata se prepara con su vestido rojo",
    },
    {
      key: "-story-2",
      label: "La entrada",
      note: "Renata entra a la pasarela",
    },
  ],
  mariposa: [
    {
      key: "-story-1",
      label: "Una mariposa de papel",
      note: "Emilia sostiene una mariposa hecha a mano",
    },
    {
      key: "-story-2",
      label: "La fiesta entre pétalos",
      note: "Emilia sonríe en el jardín",
    },
  ],
  mixtape: [
    {
      key: "-story-1",
      label: "Una cinta para guardar",
      note: "Majo prepara un casete",
    },
    {
      key: "-story-2",
      label: "Cuando empieza el baile",
      note: "Majo sonríe bajo las luces de la pista",
    },
  ],
  manga: [
    {
      key: "-story-1",
      label: "El primer boceto",
      note: "Hana dibuja en un cuaderno",
    },
    {
      key: "-story-2",
      label: "Mi propia viñeta",
      note: "Hana se ríe entre paneles de historieta",
    },
  ],
  aurora: [
    {
      key: "-story-1",
      label: "Antes del primer destello",
      note: "Luna ensaya bajo luz verdosa",
    },
    {
      key: "-story-2",
      label: "Cuando se enciende el salón",
      note: "Luna celebra rodeada de luces violetas",
    },
  ],
  cereza: [
    {
      key: "-story-1",
      label: "Una soda de cereza",
      note: "Antonia prueba un batido en el diner",
    },
    {
      key: "-story-2",
      label: "La última canción",
      note: "Antonia sonríe junto a la rocola",
    },
  ],
  selva: [
    {
      key: "-story-1",
      label: "La primera luz del sendero",
      note: "Jade sostiene un farol entre plantas",
    },
    {
      key: "-story-2",
      label: "Donde termina el camino",
      note: "Jade sonríe con luz dorada entre las hojas",
    },
  ],
  glaseado: [
    {
      key: "-story-1",
      label: "El toque de vainilla",
      note: "Lola decora una torta junto a fresas",
    },
    {
      key: "-story-2",
      label: "La primera porción",
      note: "Lola sonríe ante la mesa y las velas",
    },
  ],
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
  function advance(direction: number) {
    setPhoto(
      (current) => (current + direction + frames.length) % frames.length,
    );
  }
  return (
    <section
      className="demo-album"
      id={`album-${demo.id}`}
      aria-label="Álbum de la invitación"
      tabIndex={-1}
    >
      <div className="album-heading">
        <h3>Álbum de la celebración</h3>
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
      <div className="album-navigation">
        <button
          type="button"
          onClick={() => advance(-1)}
          aria-label="Foto anterior"
        >
          ←
        </button>
        <span>
          {photo + 1} / {frames.length}
        </span>
        <button
          type="button"
          onClick={() => advance(1)}
          aria-label="Foto siguiente"
        >
          →
        </button>
      </div>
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
