import type { Demo } from "./demos";

export const graduations = [
  {
    id: "plano",
    type: "Grados",
    title: "La casa que soñé",
    names: "Elisa Moreno",
    concept: "Del plano a la maqueta",
    invitation:
      "De niña dibujaba casas con todas las sillas alrededor de una sola mesa. Hoy me gradúo de arquitecta y quiero que ocupes una de ellas.",
    action: "Construir conmigo",
    moments: [
      [
        "Los muros",
        "Mi primera maqueta fue de cartón de cereal. Papá todavía guarda la puerta, con una manija hecha de arroz.",
      ],
      [
        "El estudio",
        "Una noche se rompió el techo de la entrega final. A las seis de la mañana seguíamos pegando piezas en la cocina. Mis amigos se quedaron hasta el último corte.",
      ],
      [
        "La luz",
        "Esta casa tiene una ventana por cada persona que me ayudó a llegar. Hoy quiero encenderlas todas y celebrar contigo.",
      ],
    ],
    venue: "Biblioteca Virgilio Barco",
    city: "Bogotá",
    date: "2027-12-04T14:30:00-05:00",
    dress: "Elegante de día. Me encantaría verte con un detalle azul.",
    schedule: [
      "Encuentro en el vestíbulo",
      "Entrega de títulos",
      "Brindis y foto de familia",
    ],
  },
  {
    id: "birrete",
    type: "Grados",
    title: "El pulso de un sueño",
    names: "Tomás Rivera",
    concept: "La ceremonia del birrete",
    invitation:
      "Llegó el día de cambiar la borla de lado. Cuando digan mi nombre, voy a buscarte en el público. ¿Me acompañas a recibir mi título de médico?",
    action: "Pasar la borla",
    moments: [
      [
        "Mi primer estetoscopio",
        "Antes de aprender a usarlo, lo puse sobre mi pecho. Sentí los latidos tan fuertes que pensé que se escuchaban en toda la casa.",
      ],
      [
        "Mis primeras guardias",
        "En el bolsillo de mi bata siempre había un papelito de mamá. Un dibujo, la lista del mercado o un «te esperamos a desayunar». Todavía los tengo.",
      ],
      [
        "Mi primera promesa",
        "Quiero que cada persona que entre a mi consulta se sienta escuchada. Me lo enseñaste tú, mucho antes de que empezara esta carrera.",
      ],
    ],
    venue: "Teatro Jorge Eliécer Gaitán",
    city: "Bogotá",
    date: "2027-12-11T16:00:00-05:00",
    dress: "Formal. Yo llevaré la toga y una corbata de mi abuelo.",
    schedule: [
      "Apertura de puertas",
      "Juramento y entrega de diplomas",
      "Retrato de promoción y despedida",
    ],
  },
] as const satisfies readonly Demo[];
