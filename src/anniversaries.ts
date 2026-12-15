import type { Demo } from "./demos";

export const anniversarySoundtracks = {
  faro: "Plata sobre el Caribe",
  hilo: "Una puntada más",
  cafe: "Entre guaduales",
  tango: "El último ocho",
  tren: "Puesto de ventana",
  cerezo: "Al abrirse el brote",
  vitrola: "Ritmo del barrio",
  cometa: "El viento de agosto",
} as const;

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
  {
    id: "faro",
    type: "Aniversarios",
    title: "La hora de plata",
    names: "Marina & Joel",
    concept: "Un atardecer que puedes mover",
    invitation:
      "En nuestra primera cita discutimos de qué color era el mar al caer el sol. Llevamos veinticinco años volviendo a la muralla para averiguarlo. Esta vez, ven a decidir con nosotros.",
    action: "Mover el sol",
    moments: [
      [
        "Oro",
        "Marina defendía el dorado. Joel tenía un helado de mango en cada mano y todavía no se atrevía a contradecirla.",
      ],
      [
        "Coral",
        "El día de la boda se pintó todo de rosa. Hasta el traje blanco de Joel, por culpa de un jugo de patilla.",
      ],
      [
        "Plata",
        "Esta noche encendemos el farol que nos regaló el abuelo. Su luz tiembla sobre las olas como un camino de plata.",
      ],
    ],
    venue: "Baluarte de Santo Domingo",
    city: "Cartagena",
    date: "2028-01-15T16:30:00-05:00",
    dress:
      "Lino blanco o arena y un toque plateado. Mejor zapatos planos para caminar por la muralla.",
    schedule: [
      "Helados al llegar",
      "Renovación de promesas",
      "Faroles y brindis",
    ],
  },
  {
    id: "hilo",
    type: "Aniversarios",
    title: "De tu mano",
    names: "Alba & Tomás",
    concept: "Borda el pañuelo de los cinco años",
    invitation:
      "Para nuestra boda, la abuela nos bordó un pañuelo. Cada año le sumamos una flor. Queremos celebrar el quinto contigo y dejarte elegir el hilo de este año.",
    action: "Bordar la flor",
    moments: [
      [
        "Caléndula",
        "Como las flores que asomaban por la ventana del primer apartamento, en macetas hechas de latas de galletas.",
      ],
      [
        "Salvia",
        "El color del sofá que subimos cinco pisos por las escaleras. Casi se queda en el cuarto.",
      ],
      [
        "Bugambilia",
        "Una rama nos prestó su sombra cuando firmamos los papeles de la boda. Todavía guardamos una flor entre las hojas.",
      ],
    ],
    venue: "Jardín Botánico de Medellín",
    city: "Medellín",
    date: "2028-02-12T14:00:00-05:00",
    dress:
      "Vestidos ligeros, camisas de lino y zapatos cómodos para la tarde en el jardín.",
    schedule: ["Agua de flores", "La última puntada", "Merienda y boleros"],
  },
  {
    id: "cafe",
    type: "Aniversarios",
    title: "Cosecha del 88",
    names: "Amalia & Samuel",
    concept: "Una fonda familiar para servir café",
    invitation:
      "Un tinto costaba una moneda y a Samuel le alcanzó para dos. De eso hace cuarenta años. Ponemos el café y el pandebono si tú nos regalas una mañana.",
    action: "Preparar mi café",
    moments: [
      [
        "Tinto",
        "El primero nos lo sirvieron en pocillos de peltre azul. Aún nos peleamos por el único que queda.",
      ],
      [
        "Con leche",
        "Amalia calentaba la leche tempranito y dibujaba un corazón con la espuma, incluso los lunes.",
      ],
      [
        "Con canela",
        "Cuando llegaron los nietos, la casa olía a canela. La echaban por igual al chocolate, al café y al perro.",
      ],
    ],
    venue: "Valle de Cocora",
    city: "Salento",
    date: "2028-03-11T09:30:00-05:00",
    dress:
      "Ven con chaqueta liviana y zapatos de campo. Lleva impermeable por si nos visita la neblina.",
    schedule: [
      "Café recién molido",
      "Desayuno con la familia",
      "Serenata de cuerdas",
    ],
  },
  {
    id: "tango",
    type: "Aniversarios",
    title: "Otra tanda",
    names: "Celia & Ramiro",
    concept: "Una milonga de aniversario entre telones",
    invitation:
      "En la primera clase de tango bailamos mirando al piso. Treinta años de casados después seguimos contando los pasos bajito. Te invitamos a compartir nuestra pista.",
    action: "Abrir el telón",
    moments: [
      [
        "La salida",
        "Ramiro me pidió este baile sin saber qué pie mover. Arrancamos los dos con el izquierdo y nos ganó la risa.",
      ],
      [
        "El cruce",
        "Aquella noche ensayamos hasta que cerraron el salón. En la acera nos salió, por fin, el primer cruce.",
      ],
      [
        "El abrazo",
        "Hoy, cuando terminan los violines, nos quedamos abrazados unos segundos más. Es el paso que mejor nos sale.",
      ],
    ],
    venue: "Museo de Arte Moderno de Medellín",
    city: "Medellín",
    date: "2028-04-15T19:00:00-05:00",
    dress:
      "Negro, vino o marfil. Si piensas sacar a alguien a bailar, trae zapatos de suela suave.",
    schedule: ["Apertura del salón", "Nuestro primer tango", "Milonga abierta"],
  },
  {
    id: "tren",
    type: "Aniversarios",
    title: "Expreso de cristal",
    names: "Isabel & Julián",
    concept: "Un viaje ilustrado por tres estaciones",
    invitation:
      "Nos conocimos en una fila para comprar pasajes. Quince años después de la boda, te guardamos ventana en un viaje por nuestros recuerdos. La fiesta será en Bogotá.",
    action: "Poner el tren en marcha",
    moments: [
      [
        "Usaquén",
        "Perdimos el tren por quedarnos hablando en la fila. El siguiente salía una semana después y nos vimos los siete días.",
      ],
      [
        "La Sabana",
        "De luna de miel llevamos una sola maleta. En el fondo iba una botella de cristal para guardar nuestros tiquetes.",
      ],
      [
        "Bogotá",
        "Hoy la botella está llena. Trae un recuerdo del camino que compartimos contigo para estrenar la segunda.",
      ],
    ],
    venue: "Biblioteca Virgilio Barco",
    city: "Bogotá",
    date: "2028-05-13T14:30:00-05:00",
    dress:
      "Traje de tarde. Elige una prenda azul si quieres salir a juego en la foto del andén.",
    schedule: [
      "Encuentro en la biblioteca",
      "Lectura de las cartas de viaje",
      "Chocolate con almojábana",
    ],
  },
  {
    id: "cerezo",
    type: "Aniversarios",
    title: "Nuestro primer abril",
    names: "Elisa & Mateo",
    concept: "Haz florecer un año entero",
    invitation:
      "El día que nos casamos plantamos un cerezo en el patio. Este abril vimos la primera flor. Ven a desayunar con nosotros para celebrar el primer año de matrimonio.",
    action: "Abrir el primer brote",
    moments: [
      [
        "Raíces",
        "En abril volvimos a casa con tierra en los zapatos de boda. Nos quedamos dormidos en la sala mirando el árbol por la ventana.",
      ],
      [
        "Hojas",
        "En agosto le salió una hoja. Mateo mandó la foto al grupo familiar y la tía la hizo imprimir en una taza.",
      ],
      [
        "Flores",
        "Un domingo se abrió la primera flor. Hoy hay suficientes pétalos para guardar uno en la carta de cada invitado.",
      ],
    ],
    venue: "Jardín Botánico de Bogotá",
    city: "Bogotá",
    date: "2028-04-22T10:00:00-05:00",
    dress:
      "Colores pastel y calzado de jardín. Hay sombra entre los árboles, así que lleva un abrigo.",
    schedule: [
      "Paseo entre flores",
      "Desayuno al aire libre",
      "Cartas para el próximo abril",
    ],
  },
  {
    id: "vitrola",
    type: "Aniversarios",
    title: "Salsa en el patio",
    names: "Rita & Óscar",
    concept: "Una emisora caleña para dedicar canciones",
    invitation:
      "La tarde de nuestra boda se fue la luz. Un radio a pilas salvó la fiesta. Dos décadas después, ven a bailar con nosotros y a pedir tu canción.",
    action: "Sintonizar la fiesta",
    moments: [
      [
        "La esquina",
        "Desde la tienda del barrio, un saludo a Rita, que fingía comprar limones para ver a Óscar pasar en bicicleta.",
      ],
      [
        "El patio",
        "A quienes dejaron la cena a medias para armar la pista con cuatro sillas y un radio, esta tanda va por ustedes.",
      ],
      [
        "La trasnochada",
        "¡Arriba los que se quedaron hasta el amanecer! Guardamos la última canción para quienes nos ayudaron a barrer.",
      ],
    ],
    venue: "Museo La Tertulia",
    city: "Cali",
    date: "2028-07-15T17:00:00-05:00",
    dress:
      "Color, estampados y zapatos que aguanten toda la salsa de la noche.",
    schedule: [
      "Lulada de bienvenida",
      "Salsa para principiantes",
      "Ronda de dedicatorias",
    ],
  },
  {
    id: "cometa",
    type: "Aniversarios",
    title: "A todo viento",
    names: "Ana & Daniel",
    concept: "Vuela una cometa sobre la sabana",
    invitation:
      "Hace doce agostos nos casamos con una cometa enredada en el pelo de Ana. Volvemos a intentarlo con más hilo y menos laca. ¿Vienes al pícnic?",
    action: "Soltar hilo",
    moments: [
      [
        "En el pasto",
        "Daniel construyó la primera cometa con papel de regalo y dos varitas del jardín. Entre los dos le pintamos las franjas.",
      ],
      [
        "A media altura",
        "Un golpe de viento se la llevó justo al salir de la ceremonia. El peinado de Ana amortiguó el aterrizaje.",
      ],
      [
        "Sobre las nubes",
        "Hoy el truco es turnarnos el carrete. Cuando uno se cansa, el otro corre. Queremos ver la tuya junto a la nuestra.",
      ],
    ],
    venue: "Biblioteca Virgilio Barco",
    city: "Bogotá",
    date: "2028-08-12T13:00:00-05:00",
    dress:
      "Ropa cómoda, tenis y una chaqueta cortavientos. Trae una manta para sentarte en el pasto.",
    schedule: ["Pícnic en familia", "Taller de cometas", "Vuelo en grupo"],
  },
] as const satisfies readonly Demo[];
