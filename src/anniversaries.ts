import type { Demo } from "./demos";

export const anniversaries = [
  {
    id: "reloj",
    type: "Aniversarios",
    title: "El reloj de los dos",
    names: "Rosa & Hernán",
    concept: "Cinco décadas en un reloj de bolsillo",
    invitation:
      "Hace cincuenta años llegamos tarde a nuestra propia boda. Esta vez prometemos ser los primeros en llegar para recibirte con un abrazo.",
    action: "Descubrir nuestro reloj",
    moments: [
      [
        "1977",
        "El bus no pasó. Llegamos en la camioneta de las flores, con pétalos hasta en los zapatos.",
      ],
      [
        "1987",
        "En la cocina apenas cabía una mesa. Cada sábado la corríamos a un lado para bailar boleros.",
      ],
      [
        "1997",
        "La casa se llenó de cuadernos, bicicletas y voces. El reloj de bolsillo acabó marcando la hora de salir al colegio.",
      ],
    ],
    venue: "Casa Museo Otraparte",
    city: "Envigado",
    date: "2027-11-13T15:00:00-05:00",
    dress:
      "Traje de tarde en tonos cálidos. El jardín se disfruta mejor con zapatos bajos.",
    schedule: [
      "Café en el jardín",
      "Renovación de votos",
      "Boleros y torta de bodas",
    ],
  },
  {
    id: "brindis",
    type: "Aniversarios",
    title: "Brindis en las alturas",
    names: "Irene & Félix",
    concept: "Una terraza con barra interactiva",
    invitation:
      "Nuestra primera cita fue en una terraza con dos sillas de plástico. Diez años de casados después, subimos de nuevo a ver la ciudad. Esta vez contigo.",
    action: "Preparar un brindis",
    moments: [
      [
        "Maracuyá",
        "Por el día en que la licuadora saltó y pintamos de amarillo nuestra primera cocina.",
      ],
      [
        "Jamaica",
        "Por la tarde de lluvia en Cartagena en que corrimos descalzos hasta el hotel, con dos flores rojas en la mano.",
      ],
      [
        "Hierbabuena",
        "Por la única planta de nuestro primer balcón que sobrevivió a los dos. Y por lo mucho que ha crecido.",
      ],
    ],
    venue: "Museo de Arte Moderno de Medellín",
    city: "Medellín",
    date: "2027-09-25T18:30:00-05:00",
    dress:
      "Cóctel con un detalle brillante. Trae algo para abrigarte en la terraza.",
    schedule: [
      "Apertura de la terraza",
      "Cena y brindis por los diez",
      "Baile bajo las luces",
    ],
  },
] as const satisfies readonly Demo[];
