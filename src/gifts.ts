import { asset } from "./config";

export const gifts = [
  {
    id: "cajita",
    title: "Una vuelta al sol",
    type: "Cumpleaños",
    description:
      "Dale cuerda a un carrusel y escucha cómo se arma una canción de cumpleaños.",
  },
  {
    id: "faros",
    title: "La luz que nos une",
    type: "Amor a distancia",
    description:
      "Enciende las señales que guían un velero hasta la otra orilla.",
  },
  {
    id: "ramo",
    title: "Por cada vez que estuviste",
    type: "Amistad",
    description:
      "Haz florecer cuatro recuerdos y llévate un ramo con una dedicatoria.",
  },
  {
    id: "lunas",
    title: "Seis lunas contigo",
    type: "Mesiversario",
    description:
      "Desliza la luna, mes a mes, hasta descubrir una cita bajo las estrellas.",
  },
  {
    id: "canela",
    title: "Chocolate para mamá",
    type: "Para mamá",
    description:
      "Prepara el chocolate de los domingos y encuentra una sorpresa entre la espuma.",
  },
  {
    id: "telefono",
    title: "Línea de abrazos",
    type: "Amistad",
    description:
      "Elige entre un abrazo, una risa y un brindis. Tu amiga dejó otro mensaje escondido.",
  },
  {
    id: "barrilete",
    title: "Más alto, papá",
    type: "Para papá",
    description:
      "Arma la cometa de dos hermanos y deja que el viento le lleve un secreto a papá.",
  },
  {
    id: "besos",
    title: "Correo de besos",
    type: "Para mi amor",
    description:
      "Pega tres estampillas y deja que Nube, la gata mensajera, te entregue una sorpresa.",
  },
  {
    id: "album",
    title: "Nuestro desorden",
    type: "Hermanas",
    description:
      "Encuentra los pares de un álbum de infancia y rescata un pacto entre hermanas.",
  },
  {
    id: "ventanas",
    title: "La casa de la abuela",
    type: "Para la abuela",
    description:
      "Abre las ventanas de una casa de colores. Detrás de cada una te espera un nieto.",
  },
] as const;

export type Gift = (typeof gifts)[number];
export const giftPath = (id: Gift["id"]) => asset("regalos/" + id + "/");
export function giftFromPath(path: string) {
  const directory = path.replace(/(?:\/index\.html|\/)?$/, "/");
  return gifts.find((g) => giftPath(g.id) === directory);
}
