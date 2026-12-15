import { graduations } from "./graduations";
import { anniversaries } from "./anniversaries";
import { reunions } from "./reunions";

export const categories = [
  "Bodas",
  "15 años",
  "Grados",
  "Aniversarios",
  "Reuniones",
] as const;
export type DemoCategory = (typeof categories)[number];
export const occasion = {
  Bodas: "boda",
  "15 años": "quince años",
  Grados: "grado",
  Aniversarios: "aniversario",
  Reuniones: "reunión",
} satisfies Record<DemoCategory, string>;
type Moment = readonly [label: string, detail: string];

export interface Demo {
  id: string;
  type: DemoCategory;
  title: string;
  names: string;
  concept: string;
  invitation: string;
  action: string;
  moments: readonly [Moment, Moment, Moment];
  venue: string;
  city: string;
  date: string;
  dress: string;
  schedule: readonly [string, string, string];
}

export const demos = [
  {
    id: "jardin",
    type: "Bodas",
    title: "Un jardín para dos",
    names: "Lucía & Martín",
    concept: "Herbario de recuerdos",
    invitation:
      "Entre árboles, sobremesas y las personas que queremos, vamos a decirnos que sí.",
    action: "Abrir el herbario",
    moments: [
      [
        "Romero",
        "Nuestra primera cita olía a pan recién hecho y al romero de la ventana.",
      ],
      [
        "Olivo",
        "La tarde de la propuesta, nos refugiamos de la lluvia debajo de un olivo.",
      ],
      [
        "Lavanda",
        "Habrá lavanda en las mesas, como en el jardín que soñamos tener juntos.",
      ],
    ],
    venue: "Jardín Botánico de Bogotá",
    city: "Bogotá",
    date: "2027-10-16T16:00:00-05:00",
    dress: "Formal campestre. Trae calzado cómodo para caminar por el jardín.",
    schedule: [
      "Ceremonia entre árboles",
      "Cóctel en el invernadero",
      "Cena bajo las luces",
    ],
  },
  {
    id: "cine",
    type: "Bodas",
    title: "El amor en tres actos",
    names: "Ana & Julián",
    concept: "Película por capítulos",
    invitation:
      "Nos vimos por primera vez en una fila de cine. Esta vez, queremos que estés en primera fila.",
    action: "Iniciar la película",
    moments: [
      [
        "01 · El encuentro",
        "Dos entradas para funciones distintas. Una conversación que se alargó hasta que cerraron el cine.",
      ],
      [
        "02 · El giro",
        "Julián preparó un corto con nuestros viajes. El último fotograma decía: ¿nos casamos?",
      ],
      [
        "03 · El estreno",
        "El próximo capítulo se escribe con todos ustedes en Medellín.",
      ],
    ],
    venue: "Museo de Arte Moderno de Medellín",
    city: "Medellín",
    date: "2027-09-18T18:30:00-05:00",
    dress: "Formal en blanco y negro. Puedes sumar un detalle plateado.",
    schedule: ["Recepción y fotos", "Ceremonia", "Créditos, brindis y baile"],
  },
  {
    id: "marea",
    type: "Bodas",
    title: "La orilla del sí",
    names: "Mar & Esteban",
    concept: "Postal con horizonte interactivo",
    invitation:
      "Nos casamos frente al Caribe, donde el viento despeina todo y a nadie le importa.",
    action: "Explorar la marea",
    moments: [
      [
        "Sol",
        "Llega con tiempo para caminar por la muralla y ver el mar antes de la ceremonia.",
      ],
      [
        "Ocaso",
        "Cuando el horizonte se vuelva cobre, acompáñanos al primer brindis.",
      ],
      ["Luna", "La fiesta termina con música y los pies llenos de arena."],
    ],
    venue: "Baluarte de Santo Domingo",
    city: "Cartagena",
    date: "2027-08-21T17:00:00-05:00",
    dress: "Lino, tonos cálidos y zapatos bajos.",
    schedule: [
      "Bienvenida frente al mar",
      "Votos al atardecer",
      "Cena y baile",
    ],
  },
  {
    id: "correo",
    type: "Bodas",
    title: "Cartas de ida y vuelta",
    names: "Paula & Nico",
    concept: "Sobres y correspondencia",
    invitation:
      "Durante dos años nos escribimos entre ciudades. Hoy tenemos una última carta que mandar.",
    action: "Abrir el buzón",
    moments: [
      [
        "De Paula",
        "Nico, todavía guardo la carta que llegó tarde y me encontró justo a tiempo.",
      ],
      [
        "De Nico",
        "Paula, siempre dejaste espacio en el papel para que yo escribiera de vuelta.",
      ],
      [
        "Para ti",
        "Trae un mensaje corto para nuestro buzón. Lo leeremos al regresar de la luna de miel.",
      ],
    ],
    venue: "Casa Museo Otraparte",
    city: "Envigado",
    date: "2027-11-06T16:30:00-05:00",
    dress: "Cóctel en tonos vino, crudo o rosa antiguo.",
    schedule: ["Recepción y buzón", "Lectura de votos", "Cena y brindis"],
  },
  {
    id: "cordillera",
    type: "Bodas",
    title: "La ruta que elegimos",
    names: "Inés & Diego",
    concept: "Mapa de expedición",
    invitation:
      "En Salento nos perdimos por una carretera de montaña. Volvemos para celebrar lo que encontramos.",
    action: "Abrir el mapa",
    moments: [
      [
        "Pueblo",
        "Punto de referencia para encontrarnos y salir juntos hacia el valle.",
      ],
      [
        "Mirador",
        "Reserva unos minutos para las fotos y lleva una capa por si refresca.",
      ],
      [
        "Valle",
        "La celebración será al final del recorrido, junto a las montañas.",
      ],
    ],
    venue: "Valle de Cocora",
    city: "Salento",
    date: "2027-07-17T15:00:00-05:00",
    dress: "Formal relajado, con abrigo ligero y calzado estable.",
    schedule: [
      "Encuentro en el pueblo",
      "Ceremonia en el valle",
      "Comida y música",
    ],
  },
  {
    id: "vinilo",
    type: "Bodas",
    title: "Nuestro lado A",
    names: "Sofía & Tomás",
    concept: "Tornamesa y selección de pistas",
    invitation:
      "Armamos una cara de vinilo con las canciones de nuestra historia. La última pista la bailamos juntos.",
    action: "Encender la tornamesa",
    moments: [
      [
        "A1 · La aguja cae",
        "Tres notas de muestra para una tarde en la que nos presentamos entre discos.",
      ],
      ["A2 · A media luz", "Un interludio suave para el baile de los dos."],
      ["A3 · Hasta tarde", "Un último motivo para que nadie se quede sentado."],
    ],
    venue: "Teatro Jorge Eliécer Gaitán",
    city: "Bogotá",
    date: "2027-09-25T19:00:00-05:00",
    dress: "Cóctel con un detalle retro.",
    schedule: [
      "Apertura y bienvenida",
      "Ceremonia y primer baile",
      "Selección de los invitados",
    ],
  },
  {
    id: "archivo",
    type: "Bodas",
    title: "Edición de domingo",
    names: "Camila & Leo",
    concept: "Periódico con páginas interactivas",
    invitation:
      "Una edición de tiraje único sobre la noticia que más ganas teníamos de compartir.",
    action: "Leer el periódico",
    moments: [
      [
        "Portada",
        "Dos viejos amigos confirman su boda tras años de cafés compartidos.",
      ],
      [
        "La crónica",
        "Fuentes cercanas recuerdan que el primer café se enfrió porque ninguno quería irse.",
      ],
      [
        "Servicios",
        "Trae una foto con nosotros para la sección de última hora de nuestro álbum.",
      ],
    ],
    venue: "Biblioteca Virgilio Barco",
    city: "Bogotá",
    date: "2027-08-29T11:00:00-05:00",
    dress: "Elegante de día, tonos neutros.",
    schedule: ["Café de bienvenida", "Ceremonia civil", "Almuerzo de domingo"],
  },
  {
    id: "atelier",
    type: "Bodas",
    title: "Una mesa larga",
    names: "Elena & Mateo",
    concept: "Menú que se despliega por tiempos",
    invitation:
      "Si pensamos en ustedes, pensamos en una mesa llena, pan caliente y nadie mirando el reloj.",
    action: "Desplegar el menú",
    moments: [
      [
        "Entrada",
        "Un brindis de bienvenida y bocados inspirados en los viajes de Elena.",
      ],
      [
        "Principal",
        "Una cena para compartir al centro. Cuéntanos si tienes alguna restricción alimentaria.",
      ],
      [
        "Postre",
        "Torta de naranja, el postre con el que Mateo intentó conquistar a Elena.",
      ],
    ],
    venue: "Museo La Tertulia",
    city: "Cali",
    date: "2027-11-13T17:30:00-05:00",
    dress: "Cóctel en tonos tierra, cobre y crema.",
    schedule: [
      "Aperitivo en el patio",
      "Votos y cena servida",
      "Postre y fiesta",
    ],
  },
  {
    id: "origami",
    type: "Bodas",
    title: "Pliegues de papel",
    names: "Vera & Andrés",
    concept: "Invitación que se desdobla",
    invitation:
      "Un viaje, dos grullas de papel y una promesa que ya queremos contar.",
    action: "Desdoblar la invitación",
    moments: [
      [
        "Primer pliegue",
        "Vera dobló una grulla en el tren mientras Andrés intentaba leer el mapa.",
      ],
      [
        "Segundo pliegue",
        "La segunda grulla apareció meses después, escondida en un libro.",
      ],
      [
        "Papel abierto",
        "Te guardamos un lugar para acompañarnos cuando demos el siguiente paso.",
      ],
    ],
    venue: "Jardín Botánico de Medellín",
    city: "Medellín",
    date: "2027-10-30T16:00:00-05:00",
    dress: "Siluetas simples en tonos tinta, granate o arena.",
    schedule: ["Bienvenida", "Ceremonia al aire libre", "Cena con amigos"],
  },
  {
    id: "vitral",
    type: "Bodas",
    title: "La luz que compartimos",
    names: "Sara & Mateo",
    concept: "Vitral que recompone la historia",
    invitation:
      "Cada persona que nos ha acompañado tiene un color en esta historia. Queremos verlos juntos ese día.",
    action: "Iluminar el vitral",
    moments: [
      [
        "Ámbar",
        "Las tardes de café en el taller, con el sol entrando por la ventana.",
      ],
      [
        "Esmeralda",
        "Las caminatas con nuestras familias, donde todos empezaron a conocerse.",
      ],
      [
        "Rubí",
        "La fiesta que queremos compartir con todas las personas que hicieron parte del camino.",
      ],
    ],
    venue: "Museo del Vidrio de Bogotá",
    city: "Bogotá",
    date: "2027-12-04T16:00:00-05:00",
    dress: "Formal. Elige un color profundo que te guste.",
    schedule: [
      "Bienvenida y fotografías",
      "Ceremonia",
      "Brindis y pista abierta",
    ],
  },
  {
    id: "orbita",
    type: "15 años",
    title: "Órbita de Valentina",
    names: "Valentina",
    concept: "Constelación para descubrir",
    invitation:
      "Siempre quise una noche en la que pudiéramos bailar debajo de las estrellas.",
    action: "Explorar las estrellas",
    moments: [
      ["Vega", "La primera luz de la noche marca la llegada al salón."],
      ["Sirio", "Bajo esta estrella empieza mi vals con mi familia."],
      ["Altair", "La última estrella abre la pista para todas mis amigas."],
    ],
    venue: "Planetario de Bogotá",
    city: "Bogotá",
    date: "2027-11-20T19:00:00-05:00",
    dress:
      "Formal en tonos de noche. El lavanda queda reservado para Valentina.",
    schedule: ["Recepción", "Entrada y vals", "Cena y baile"],
  },
  {
    id: "arcade",
    type: "15 años",
    title: "Nivel quince",
    names: "Isabela",
    concept: "Arcade de secuencias",
    invitation:
      "Cumplir quince merece una pantalla de celebración. Ven con ganas de jugar y bailar.",
    action: "Iniciar partida",
    moments: [
      ["▲ Arriba", "Nivel uno: toma una foto en la entrada con tu equipo."],
      ["◆ Centro", "Nivel dos: encuentra a Isabela y únete al reto sorpresa."],
      [
        "● Abajo",
        "Nivel tres: pide una canción y cierra la noche en la pista.",
      ],
    ],
    venue: "Maloka",
    city: "Bogotá",
    date: "2027-08-14T18:00:00-05:00",
    dress: "Urbano con un acento neón y tenis cómodos.",
    schedule: ["Acceso de jugadores", "Reto por equipos", "Pista abierta"],
  },
  {
    id: "runway",
    type: "15 años",
    title: "Una noche de portada",
    names: "Renata",
    concept: "Editorial con carrusel de estilismos",
    invitation:
      "Mi revista favorita siempre traía una página para soñar. Esta noche llenamos la nuestra.",
    action: "Ver la colección",
    moments: [
      ["01 · Negro", "Sastrería, lentes y la primera foto frente al telón."],
      ["02 · Cereza", "Una entrada con focos rojos y mi vestido favorito."],
      ["03 · Plata", "Los accesorios reflejan la luz cuando empieza el baile."],
    ],
    venue: "Museo de Arte Moderno de Bogotá",
    city: "Bogotá",
    date: "2027-09-11T18:30:00-05:00",
    dress: "Elegante en negro o plata. Reserva el rojo cereza para Renata.",
    schedule: [
      "Alfombra de llegada",
      "Entrada editorial y vals",
      "Cena y pista",
    ],
  },
  {
    id: "mariposa",
    type: "15 años",
    title: "Metamorfosis",
    names: "Emilia",
    concept: "Alas que se abren con un deslizador",
    invitation:
      "Mis quince son un jardín al anochecer, con gente querida y tiempo para cambiar de alas.",
    action: "Abrir las alas",
    moments: [
      [
        "Capullo",
        "Al llegar encontrarás una tarjeta donde puedes dejarme un deseo.",
      ],
      ["Primer vuelo", "El vals reúne a las personas que me han visto crecer."],
      [
        "Alas abiertas",
        "Al final encendemos el jardín y bailamos hasta que se apaguen las luces.",
      ],
    ],
    venue: "Jardín Botánico de Medellín",
    city: "Medellín",
    date: "2027-10-09T17:30:00-05:00",
    dress: "Tonos florales y zapatos cómodos para el jardín.",
    schedule: [
      "Recepción entre flores",
      "Vals y palabras de familia",
      "Cena y baile",
    ],
  },
  {
    id: "mixtape",
    type: "15 años",
    title: "Mixtape para mis quince",
    names: "Majo",
    concept: "Casete con lados y rebobinado",
    invitation:
      "Esta invitación es el casete que les habría grabado a todas mis amigas.",
    action: "Poner el casete",
    moments: [
      [
        "A · Antes del vals",
        "La selección suave para las fotos y el primer brindis.",
      ],
      [
        "B · Después del vals",
        "La cara que siempre acabamos poniendo cuando ya queremos bailar.",
      ],
      [
        "Pista extra",
        "Habrá un espacio para que cada invitado deje el título de una canción.",
      ],
    ],
    venue: "Centro Cultural Gabriel García Márquez",
    city: "Bogotá",
    date: "2027-12-11T18:00:00-05:00",
    dress: "Retro libre: mezcla denim, brillos o un accesorio noventero.",
    schedule: [
      "Fotos con el equipo",
      "Vals y cambio de lado",
      "DJ y pista abierta",
    ],
  },
  {
    id: "manga",
    type: "15 años",
    title: "El capítulo 15",
    names: "Hana",
    concept: "Historieta con viñetas revelables",
    invitation:
      "Este año me toca ser la protagonista. Adivina quiénes salen en la última viñeta.",
    action: "Leer el capítulo",
    moments: [
      [
        "Viñeta 1",
        "Hana abre la puerta y descubre que sus amigos llegaron antes que ella.",
      ],
      [
        "Viñeta 2",
        "El antagonista es la timidez. La heroína la vence en la pista de baile.",
      ],
      [
        "Viñeta 3",
        "¡El final te incluye! Ven a aparecer en nuestra foto de grupo.",
      ],
    ],
    venue: "Biblioteca EPM",
    city: "Medellín",
    date: "2027-07-24T17:00:00-05:00",
    dress: "Blanco, negro y un acento amarillo, al estilo de la historieta.",
    schedule: [
      "Encuentro y fotos",
      "Entrada de la protagonista",
      "Fiesta y fotografía final",
    ],
  },
  {
    id: "aurora",
    type: "15 años",
    title: "Aurora a medianoche",
    names: "Luna",
    concept: "Cielo que responde a la luz",
    invitation:
      "Quiero que esa noche cambie de color como una aurora. Acompáñame a encenderla.",
    action: "Encender el cielo",
    moments: [
      ["Verde boreal", "Una luz tenue recibe a quienes llegan temprano."],
      ["Violeta", "La pista cambia de color cuando empieza el vals."],
      [
        "Rosa eléctrico",
        "La última luz anuncia el comienzo de mi parte favorita: bailar con ustedes.",
      ],
    ],
    venue: "Planetario de Medellín",
    city: "Medellín",
    date: "2027-08-28T19:00:00-05:00",
    dress: "Negro o colores iridiscentes.",
    schedule: [
      "Bienvenida boreal",
      "Vals bajo luz violeta",
      "Fiesta y despedida",
    ],
  },
  {
    id: "cereza",
    type: "15 años",
    title: "El club de la cereza",
    names: "Antonia",
    concept: "Credencial que se sella por estaciones",
    invitation:
      "Tus quince pueden ser una fiesta secreta con batidos, fotos y una lista llena de amigas.",
    action: "Reclamar mi credencial",
    moments: [
      ["Barra", "Primer sello: elige un batido de vainilla o cereza."],
      [
        "Fotomatón",
        "Segundo sello: posa con alguien que conozcas desde el colegio.",
      ],
      ["Pista", "Último sello: trae tu movimiento de baile favorito."],
    ],
    venue: "Centro Cultural Comfandi",
    city: "Cali",
    date: "2027-09-04T18:00:00-05:00",
    dress: "Cóctel con algún toque rojo o rosa.",
    schedule: ["Batidos y credenciales", "Fotos y brindis", "Baile del club"],
  },
  {
    id: "selva",
    type: "15 años",
    title: "La selva de Jade",
    names: "Jade",
    concept: "Exploración con linterna",
    invitation:
      "La noche empieza donde acaba el sendero. Sigue el brillo entre las hojas para encontrar la fiesta.",
    action: "Prender mi linterna",
    moments: [
      ["Hojas", "En la entrada encontrarás el primer sendero hacia el jardín."],
      ["Luceros", "Las luces del camino marcan nuestro punto para el vals."],
      [
        "Claro",
        "La pista se abre al otro lado de las plantas. Allí se reúne toda la expedición.",
      ],
    ],
    venue: "Jardín Botánico de Cali",
    city: "Cali",
    date: "2027-10-23T17:00:00-05:00",
    dress: "Tonos verdes o dorados, con calzado de jardín.",
    schedule: [
      "Entrada por el sendero",
      "Vals en el claro",
      "Música entre luces",
    ],
  },
  {
    id: "glaseado",
    type: "15 años",
    title: "La receta de Lola",
    names: "Lola",
    concept: "Torta interactiva por capas",
    invitation:
      "Mi abuela dice que una buena torta necesita paciencia, mantequilla y alguien con quien compartirla.",
    action: "Armar la torta",
    moments: [
      [
        "Bizcocho",
        "La base es de vainilla, como la primera torta que preparé con mi abuela.",
      ],
      [
        "Relleno",
        "Una capa de fresa para mis amigas, que siempre piden algo rosado.",
      ],
      [
        "Glaseado",
        "Y encima, quince velas. Las apagamos con todas las personas de esta invitación.",
      ],
    ],
    venue: "Biblioteca Departamental Jorge Garcés Borrero",
    city: "Cali",
    date: "2027-11-27T16:00:00-05:00",
    dress: "Pasteles suaves y detalles de color mantequilla.",
    schedule: ["Merienda y fotos", "Vals y velas", "Postres y baile"],
  },
  ...graduations,
  ...anniversaries,
  ...reunions,
] as const satisfies readonly Demo[];

export function demoMapUrl(demo: Demo) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${demo.venue}, ${demo.city}, Colombia`)}`;
}
