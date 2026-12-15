import type { Demo } from "./demos";

export const reunions = [
  {
    id: "mantel",
    type: "Reuniones",
    title: "Domingo al sol",
    names: "La pandilla del 5.º",
    concept: "Una cesta para compartir",
    action: "Preparar mi cesta",
    invitation:
      "Éramos vecinos de piso. Ahora vivimos en cuatro barrios distintos y la mesa nos queda pequeña. Este domingo extendemos el mantel en el jardín.",
    moments: [
      [
        "Algo fresco",
        "La limonada de Vero, con hierbabuena y el hielo aparte.",
      ],
      [
        "Algo para partir",
        "El pan de aceitunas de la esquina. Seguimos pidiéndolo aún caliente.",
      ],
      [
        "Algo dulce",
        "Una torta de naranja, cortada en ocho. Ya sabes quién siempre repite.",
      ],
    ],
    venue: "Jardín Botánico de Medellín",
    city: "Medellín",
    date: "2027-06-13T11:00:00-05:00",
    dress: "Ropa fresca, sombrero y una manta para sentarte.",
    schedule: [
      "Nos reunimos a la entrada",
      "Abrimos las cestas",
      "Guitarra y sobremesa",
    ],
  },
  {
    id: "tablero",
    type: "Reuniones",
    title: "Turno de viernes",
    names: "Club del dado",
    concept: "Una partida antes de la partida",
    invitation:
      "Guardamos el viernes para recuperar una vieja tradición. Trae a alguien que nunca haya jugado. La primera ronda es para aprender.",
    action: "Lanzar el dado",
    moments: [
      ["Estrategia", "Elige un juego en el que valga más pensar que correr."],
      ["En equipo", "Arma una dupla con alguien que acabas de conocer."],
      ["Azar", "Quien saque el número más bajo elige el próximo juego."],
    ],
    venue: "Centro Cultural Gabriel García Márquez",
    city: "Bogotá",
    date: "2027-07-16T16:30:00-05:00",
    dress: "Ven como estés. Trae un saco para la salida.",
    schedule: [
      "Conocemos a las mesas",
      "Partida de bienvenida",
      "Torneo por parejas",
    ],
  },
] as const satisfies readonly Demo[];
