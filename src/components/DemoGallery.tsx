import { useRef, useState } from "react";
import { asset } from "../config";
import type { Demo } from "../demos";
import { albums, StoryAlbum } from "./StoryAlbum";

type Frame = { key: string; label: string; note: string };

const stories: Readonly<Record<string, Frame[]>> = {
  plano: [
    { key: "-story-1", label: "El taller", note: "Elisa revisa su maqueta" },
    {
      key: "-story-2",
      label: "Mi equipo",
      note: "Elisa y sus padres en el campus",
    },
  ],
  birrete: [
    {
      key: "-story-1",
      label: "La bata blanca",
      note: "Tomás con su estetoscopio frente a una ventana",
    },
    {
      key: "-story-2",
      label: "Las que me esperaban",
      note: "Tomás y su familia en el teatro",
    },
  ],
  reloj: [
    {
      key: "-story-1",
      label: "Nuestro paseo",
      note: "Rosa y Hernán de la mano entre los arcos",
    },
    {
      key: "-story-2",
      label: "Lo que sembramos",
      note: "La pareja con sus hijos en el jardín",
    },
  ],
  brindis: [
    {
      key: "-story-1",
      label: "Otro baile",
      note: "Irene y Félix bailan frente a las luces de Medellín",
    },
    {
      key: "-story-2",
      label: "Por los amigos",
      note: "Un brindis en la terraza con sus amigos",
    },
  ],
  mantel: [
    {
      key: "-story-1",
      label: "Postre para dos",
      note: "Dos amigas comparten un trozo de torta",
    },
    {
      key: "-story-2",
      label: "El concierto",
      note: "Amigos con una guitarra en el parque",
    },
  ],
  tablero: [
    {
      key: "-story-1",
      label: "El movimiento",
      note: "Dos amigos mueven las fichas",
    },
    {
      key: "-story-2",
      label: "La revancha",
      note: "Los jugadores celebran la partida",
    },
  ],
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

// The contact print is part of each story. Only the full-photo viewer is shared.
const editions: Record<string, [string, string]> = {
  plano: ["Archivo de obra", "Las manos detrás del plano"],
  birrete: ["Promoción 2027", "Una guardia en familia"],
  reloj: ["Bodas de oro", "El tiempo que compartimos"],
  brindis: ["Terraza · 10 años", "Instantáneas de la noche"],
  mantel: ["Sobremesa", "Un domingo de los nuestros"],
  tablero: ["Partidas memorables", "La mesa del club"],
  jardin: ["Herbario", "Lo que floreció"],
  cine: ["Rollo 01", "Fuera de cámara"],
  marea: ["Cartagena", "Postales de la orilla"],
  correo: ["Anexos", "Detrás de la carta"],
  cordillera: ["Cámara de viaje", "Cuatro paradas"],
  vinilo: ["Lado B", "Fotos de la sesión"],
  archivo: ["Sociedad", "La noticia en imágenes"],
  atelier: ["A la luz de las velas", "Un brindis más"],
  origami: ["Papel de arroz", "Recuerdos desplegables"],
  vitral: ["Luz y color", "Cuatro reflejos"],
  orbita: ["Observatorio", "Mi cielo en ocho fotos"],
  arcade: ["Galería desbloqueada", "Mis partidas"],
  runway: ["Tras bambalinas", "El ensayo general"],
  mariposa: ["Diario de Emilia", "Entre pétalos"],
  mixtape: ["Mi casete", "Las fotos de mi cinta"],
  manga: ["Extra", "Detrás de la viñeta"],
  aurora: ["Exposición nocturna", "El color del recuerdo"],
  cereza: ["Fotomatón", "Sonríe a la cuenta de tres"],
  selva: ["Cuaderno de campo", "Bajo las hojas"],
  glaseado: ["Recetario", "Fotos de mi cocina"],
};

export function DemoGallery({ demo }: { demo: Demo }) {
  const [photo, setPhoto] = useState(0);
  const [openFolds, setOpenFolds] = useState(false);
  const [sideB, setSideB] = useState(false);
  const [developed, setDeveloped] = useState(false);
  const start = useRef<{ x: number; y: number } | null>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const extra = albums[demo.id];
  const [label, title] = extra ?? editions[demo.id];
  const frames: Frame[] = [
    {
      key: "",
      label: demo.names,
      note:
        demo.type === "Bodas" || demo.type === "Aniversarios"
          ? "Retrato de la pareja"
          : demo.type !== "15 años"
            ? "Retrato de " + demo.names
            : demo.id === "orbita"
              ? "Valentina con su familia"
              : "Retrato de la quinceañera",
    },
    {
      key: "-detail",
      label: "El ambiente de la celebración",
      note: "Dirección visual de esta invitación",
    },
    ...(extra
      ? [2, 3].map((n) => ({
          key: "-story-" + (n - 1),
          label: extra[n],
          note: extra[n] + " · " + demo.names,
        }))
      : stories[demo.id]),
  ];
  const current = frames[photo];
  const source = (index: number) =>
    asset(`images/portraits/${demo.id}${frames[index].key}.webp`);
  function advance(direction: number) {
    setPhoto((i) => (i + direction + frames.length) % frames.length);
  }
  const print = (index: number, caption = false) => (
    <button
      type="button"
      key={index}
      className="album-print"
      aria-label={`Ampliar foto · ${frames[index].label}`}
      onClick={() => {
        setPhoto(index);
        viewer.current?.showModal();
      }}
    >
      <img
        src={source(index)}
        alt={frames[index].note}
        loading="lazy"
        decoding="async"
      />
      {caption && <span>{frames[index].label}</span>}
    </button>
  );
  const heading = (
    <header className="print-heading">
      <small>
        {label}
        {demo.id === "mixtape" && (sideB ? " · Cara B" : " · Cara A")}
      </small>
      <h3>{title}</h3>
    </header>
  );
  // Preserve each composition at phone width without masking the photographic edges.
  function composition() {
    if (extra)
      return <StoryAlbum id={demo.id} print={print} heading={heading} />;
    switch (demo.id) {
      case "plano":
        return (
          <div className="draft-album">
            <div>
              {heading}
              {print(1)}
            </div>
            {print(2, true)}
            {print(3, true)}
            {print(0)}
          </div>
        );
      case "birrete":
        return (
          <>
            <div className="degree-album">
              {print(0)}
              {heading}
              {print(3)}
            </div>
            <div className="degree-pair">
              {print(1, true)}
              {print(2, true)}
            </div>
          </>
        );
      case "reloj":
        return (
          <div className="oval-album">
            {print(2)}
            <div>
              {print(1)}
              {heading}
              {print(0)}
            </div>
            {print(3)}
          </div>
        );
      case "brindis":
        return (
          <>
            <div className="skyline-prints">
              {print(3)}
              {print(2)}
              {heading}
            </div>
            <div className="skyline-pair">
              {print(0)}
              {print(1)}
            </div>
          </>
        );
      case "mantel":
        return (
          <div className="picnic-prints">
            {heading}
            {print(3, true)}
            {print(0)}
            {print(1)}
            {print(2, true)}
          </div>
        );
      case "tablero":
        return (
          <div className="score-prints">
            {print(1)}
            {heading}
            {print(3, true)}
            <div>
              {print(2)}
              {print(0)}
            </div>
          </div>
        );
      case "jardin":
        return (
          <div className="botanical-index">
            {heading}
            <figure>
              {print(photo)}
              <figcaption aria-live="polite">{current.label}</figcaption>
            </figure>
            <div>
              {frames.map((frame, i) => (
                <button
                  key={frame.key}
                  type="button"
                  aria-pressed={i === photo}
                  onClick={() => setPhoto(i)}
                >
                  <span aria-hidden="true">0{i + 1} · </span>
                  {["Retrato", "Ambiente"][i] ?? frame.label}
                </button>
              ))}
            </div>
          </div>
        );
      case "cine":
        return (
          <>
            {heading}
            <div className="film-negatives">
              {[2, 0, 3, 1].map((i) => print(i))}
            </div>
          </>
        );
      case "marea":
        return (
          <div className="holiday-pair">
            {print(2, true)}
            {heading}
            {print(3, true)}
          </div>
        );
      case "correo":
        return (
          <>
            {heading}
            <div className="postal-prints">
              {print(3)}
              {print(0)}
              {print(2)}
            </div>
          </>
        );
      case "cordillera":
        return (
          <div className="hiking-log">
            {heading}
            {[1, 2, 0, 3].map((i) => print(i, true))}
          </div>
        );
      case "vinilo":
        return (
          <div className="sleeve-art">
            {print(2)}
            <div>
              {heading}
              {print(1)}
            </div>
            {print(3)}
          </div>
        );
      case "archivo":
        return (
          <>
            {heading}
            <div className="press-photos">
              {print(0, true)}
              {print(2, true)}
              {print(3, true)}
            </div>
          </>
        );
      case "atelier":
        return (
          <div className="tableside-prints">
            {print(1)}
            {heading}
            <div>
              {print(2)}
              {print(3)}
            </div>
          </div>
        );
      case "origami":
        return (
          <>
            {heading}
            <div className="folding-prints" data-unfolded={openFolds}>
              <div className="print-inside" inert={!openFolds}>
                {print(0)}
                {print(1)}
              </div>
              <div className="print-wing">{print(2)}</div>
              <div className="print-wing">{print(3)}</div>
            </div>
            <button
              className="fold-photos"
              type="button"
              aria-expanded={openFolds}
              onClick={() => setOpenFolds(!openFolds)}
            >
              {openFolds ? "Volver a plegar" : "Desplegar las fotos interiores"}
            </button>
          </>
        );
      case "vitral":
        return (
          <div className="window-prints">
            <div>
              {print(1)}
              {print(2)}
            </div>
            {heading}
            <div>
              {print(3)}
              {print(0)}
            </div>
          </div>
        );
      case "orbita":
        return (
          <>
            {heading}
            <div className="sky-atlas">
              {[2, 4, 0, 5, 7, 3, 1, 6].map((i) => print(i))}
            </div>
          </>
        );
      case "arcade":
        return (
          <div className="scoreboard-prints">
            {heading}
            <div>{[0, 2, 3].map((i) => print(i, true))}</div>
          </div>
        );
      case "runway":
        return (
          <div className="contact-proof">
            {heading}
            {print(3)}
            <div>
              {print(2)}
              {print(1)}
            </div>
          </div>
        );
      case "mariposa":
        return (
          <div className="specimen-prints">
            {print(2)}
            {heading}
            {print(3)}
          </div>
        );
      case "mixtape":
        return (
          <div className="cassette-case">
            {heading}
            <div className="cassette-prints" data-side={sideB ? "B" : "A"}>
              <div className="cassette-face" inert={sideB}>
                {print(2)}
                {print(0)}
              </div>
              <div className="cassette-face" inert={!sideB}>
                {print(1)}
                {print(3)}
              </div>
              <button type="button" onClick={() => setSideB(!sideB)}>
                <span aria-hidden="true">{sideB ? "B" : "A"}</span>
                Ver cara {sideB ? "A" : "B"}
              </button>
            </div>
          </div>
        );
      case "manga":
        return (
          <div className="comic-prints">
            {print(2, true)}
            {print(1)}
            {heading}
            {print(3, true)}
          </div>
        );
      case "aurora":
        return (
          <div className="exposure-prints">
            {heading}
            <div>
              {print(3)}
              {print(0)}
              {print(2)}
            </div>
          </div>
        );
      case "cereza":
        return (
          <div className="booth-prints">
            <div>
              {heading}
              <button
                className="develop-film"
                type="button"
                onClick={() => setDeveloped(!developed)}
              >
                {developed ? "Otra toma" : "Revelar la tira"}
              </button>
            </div>
            <div className="booth-output">
              <div className="photo-strip" key={Number(developed)}>
                {(developed ? [3, 1, 2] : [2, 0, 3]).map((i) => print(i))}
              </div>
            </div>
          </div>
        );
      case "selva":
        return (
          <div className="forest-prints">
            {print(2, true)}
            {heading}
            {print(1)}
            {print(3, true)}
          </div>
        );
      case "glaseado":
        return (
          <>
            {heading}
            <div className="recipe-prints">
              {[1, 2, 0, 3].map((i) => print(i, true))}
            </div>
          </>
        );
    }
  }
  return (
    <section
      className="demo-album"
      id={`album-${demo.id}`}
      aria-label="Álbum de la invitación"
      tabIndex={-1}
    >
      {composition()}
      <dialog
        className="photo-viewer"
        ref={viewer}
        aria-label={title}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") advance(-1);
          if (event.key === "ArrowRight") advance(1);
        }}
        onCancel={(event) => event.stopPropagation()}
        onTouchStart={(event) => {
          const touch = event.touches[0];
          start.current =
            event.touches.length === 1
              ? { x: touch.clientX, y: touch.clientY }
              : null;
        }}
        onTouchEnd={(event) => {
          if (!start.current) return;
          const touch = event.changedTouches[0];
          const dx = touch.clientX - start.current.x;
          if (
            Math.abs(dx) > 50 &&
            Math.abs(dx) > Math.abs(touch.clientY - start.current.y)
          )
            advance(dx < 0 ? 1 : -1);
          start.current = null;
        }}
      >
        <button
          type="button"
          onClick={() => viewer.current?.close()}
          aria-label="Cerrar foto"
        >
          Cerrar ×
        </button>
        <figure>
          <img
            key={photo}
            src={source(photo)}
            alt={current.note}
            decoding="async"
            loading="lazy"
          />
          <figcaption aria-live="polite">{current.label}</figcaption>
        </figure>
        <div>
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
      </dialog>
    </section>
  );
}
