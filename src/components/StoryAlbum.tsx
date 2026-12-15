import type { ReactNode } from "react";
import "./story-album.css";
export const albums: Record<
  string,
  readonly [string, string, string, string, string]
> = {
  pentagrama: [
    "Programa de mano",
    "Después del bis",
    "El solo",
    "Los aplausos",
    "score",
  ],
  foco: [
    "Negativos",
    "La luz de ese día",
    "Otra mirada",
    "Mi gente",
    "negatives",
  ],
  sentencia: [
    "Actas",
    "La historia del fallo",
    "El argumento",
    "Mis testigos",
    "ledger",
  ],
  semilla: [
    "Herbario",
    "Raíces que me sostienen",
    "La investigación",
    "Entre helechos",
    "plant",
  ],
  receta: [
    "Menú de gala",
    "Recuerdos a fuego lento",
    "En la cocina",
    "Nuestra mesa",
    "bistro",
  ],
  codigo: [
    "Repositorio personal",
    "Versiones que guardo",
    "El proyecto",
    "Mi equipo",
    "console",
  ],
  tinta: [
    "Estudio",
    "Pruebas de color",
    "El mural",
    "Otros pinceles",
    "atelier",
  ],
  cosmos: [
    "Luz estelar",
    "Una noche en la cúpula",
    "Bajo las estrellas",
    "Mi universo",
    "night",
  ],
  faro: [
    "Plata y sal",
    "La luz del puerto",
    "La brisa",
    "Veinticinco años",
    "sail",
  ],
  hilo: ["En el taller", "Nuestro bordado", "Puntadas", "El jardín", "stitch"],
  cafe: [
    "La cosecha",
    "Cuarenta mañanas",
    "Café para dos",
    "La familia",
    "crop",
  ],
  tango: [
    "Intermedio",
    "Fotos entre tandas",
    "El abrazo",
    "Nuestra milonga",
    "salon",
  ],
  tren: [
    "Primera clase",
    "Recuerdos del andén",
    "La estación",
    "Los viajeros",
    "rail",
  ],
  cerezo: [
    "Flor de abril",
    "Un año juntos",
    "A la sombra",
    "Los nuestros",
    "blossom",
  ],
  vitrola: [
    "Salsa caleña",
    "Una tarde en el patio",
    "Un paso más",
    "Nuestra orquesta",
    "patio",
  ],
  cometa: [
    "En el aire",
    "Historias al viento",
    "A campo abierto",
    "La pandilla",
    "breeze",
  ],
  fogata: [
    "Diario de montaña",
    "Donde nos encontró la noche",
    "Junto al fuego",
    "Los de siempre",
    "camp",
  ],
  pasta: [
    "La cocina",
    "Cuatro manos y mucha harina",
    "La masa",
    "El banquete",
    "chef",
  ],
  pista: [
    "Vuelta de honor",
    "Una pista para todos",
    "A patinar",
    "La fiesta",
    "wheel",
  ],
  club: [
    "Anotaciones",
    "En los márgenes",
    "Un párrafo",
    "La tertulia",
    "paper",
  ],
  terraza: [
    "De domingo",
    "La mesa larga",
    "Los fogones",
    "La familia",
    "feast",
  ],
  karaoke: ["Bis", "Caras de escenario", "El dúo", "Todos al coro", "stage"],
  huerta: [
    "Invernadero",
    "Nuestras raíces",
    "El trasplante",
    "El grupo",
    "pot",
  ],
  ruta: ["Pelotón", "Kilómetros juntos", "En marcha", "La meta", "bike"],
};
type Print = (id: number, caption?: boolean) => ReactNode;
export function StoryAlbum({
  id,
  heading,
  print: p,
}: {
  id: string;
  heading: ReactNode;
  print: Print;
}) {
  const mode = albums[id][4];
  const pair = (a: number, b: number) => (
    <div className="duo-prints">
      {p(a)}
      {p(b)}
    </div>
  );
  const framed = (i: number) => <figure>{p(i, true)}</figure>;
  const strip = (...pics: number[]) => (
    <div className="mini-prints">{pics.map((i) => p(i))}</div>
  );
  function spread() {
    switch (mode) {
      case "score":
        return (
          <>
            {heading}
            <div className="movements">
              {[0, 2, 3, 1].map((n, i) => (
                <figure key={n}>
                  <span>0{i + 1} ♩</span>
                  {p(n)}
                </figure>
              ))}
            </div>
          </>
        );
      case "negatives":
        return (
          <>
            {p(2)}
            <div>
              {heading}
              {strip(3, 0, 1)}
            </div>
          </>
        );
      case "ledger":
        return (
          <>
            <div>
              {heading}
              {framed(0)}
            </div>
            {pair(2, 3)}
            {framed(1)}
          </>
        );
      case "plant":
        return (
          <>
            {framed(2)}
            <div>
              {p(1)}
              {heading}
              {p(0)}
            </div>
            {framed(3)}
          </>
        );
      case "bistro":
        return (
          <>
            <div>
              {p(1)}
              {heading}
            </div>
            {framed(2)}
            {framed(0)}
            {p(3)}
          </>
        );
      case "console":
        return (
          <>
            {pair(1, 0)}
            <div>
              <span>~/2028/</span>
              {heading}
              {p(3, true)}
            </div>
            {p(2)}
          </>
        );
      case "atelier":
        return (
          <>
            {heading}
            {framed(3)}
            {p(1)}
            {framed(0)}
            {p(2, true)}
          </>
        );
      case "night":
        return (
          <>
            {strip(2, 1, 3)}
            {p(0)}
            {heading}
          </>
        );
      case "sail":
        return (
          <>
            {framed(1)}
            {p(0)}
            <div>
              {pair(2, 3)}
              {heading}
            </div>
          </>
        );
      case "stitch":
        return (
          <>
            {pair(3, 0)}
            <figure>
              {heading}
              <figcaption>✳ ✳ ✳</figcaption>
            </figure>
            {pair(1, 2)}
          </>
        );
      case "crop":
        return (
          <>
            {heading}
            {p(1)}
            {framed(2)}
            {pair(3, 0)}
          </>
        );
      case "salon":
        return (
          <>
            {framed(0)}
            <div>
              {pair(1, 3)}
              {heading}
              {p(2, true)}
            </div>
          </>
        );
      case "rail":
        return (
          <>
            <div>
              {p(1)}
              <span>01 ┄ 15</span>
            </div>
            {p(2, true)}
            {heading}
            {pair(3, 0)}
          </>
        );
      case "blossom":
        return (
          <>
            {p(0)}
            {framed(3)}
            {heading}
            {p(1, true)}
            {framed(2)}
          </>
        );
      case "patio":
        return (
          <>
            {strip(3, 2, 1)}
            <div>
              {heading}
              {framed(0)}
            </div>
          </>
        );
      case "breeze":
        return (
          <>
            {heading}
            {framed(2)}
            {pair(0, 1)}
            {p(3)}
          </>
        );
      case "camp":
        return (
          <>
            <div>
              {heading}
              {p(1, true)}
            </div>
            {p(2)}
            {pair(3, 0)}
          </>
        );
      case "chef":
        return (
          <>
            {p(2, true)}
            {pair(0, 3)}
            <div>
              {framed(1)}
              {heading}
            </div>
          </>
        );
      case "wheel":
        return (
          <>
            {pair(2, 0)}
            {p(1)}
            {heading}
            {p(3, true)}
          </>
        );
      case "paper":
        return (
          <>
            {framed(3)}
            <div>
              {heading}
              {strip(0, 1, 2)}
              <span>Fin del capítulo</span>
            </div>
          </>
        );
      case "feast":
        return (
          <>
            {heading}
            {p(0, true)}
            {framed(1)}
            {framed(2)}
            {p(3, true)}
          </>
        );
      case "stage":
        return (
          <>
            {p(1)}
            <div>
              {heading}
              {pair(2, 3)}
            </div>
            {framed(0)}
          </>
        );
      case "pot":
        return (
          <>
            {heading}
            {pair(0, 2)}
            {framed(3)}
            {framed(1)}
          </>
        );
      case "bike":
        return (
          <>
            {p(2, true)}
            {heading}
            {p(3)}
            {strip(0, 1)}
          </>
        );
    }
  }
  return <div className={"story-prints prints-" + mode}>{spread()}</div>;
}
