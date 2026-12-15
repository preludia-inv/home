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
] as const;

export type Gift = (typeof gifts)[number];
export const giftPath = (id: Gift["id"]) => asset("regalos/" + id + "/");
export function giftFromPath(path: string) {
  const directory = path.replace(/(?:\/index\.html|\/)?$/, "/");
  return gifts.find((g) => giftPath(g.id) === directory);
}
