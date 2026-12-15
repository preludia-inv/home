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
  {
    id: "pentagrama",
    type: "Grados",
    title: "Una suite para ti",
    names: "Sofía Pardo",
    concept: "Recital a cuatro cuerdas",
    invitation:
      "El día de mi grado en música te voy a buscar desde el escenario. Antes de mi recital, te presto las cuatro cuerdas de mi chelo.",
    action: "Tocar con Sofía",
    moments: [
      [
        "La silla pequeña",
        "Para alcanzar el piso desde la silla del salón de música, mi abuelo me ponía dos libros bajo los zapatos.",
      ],
      [
        "Dúo de cocina",
        "Mi hermana aprendió a silbarse todas las escalas. Si me saltaba un compás, me lo devolvía desde la cocina.",
      ],
      [
        "En primera fila",
        "Antes de cada audición me temblaba el arco. Hoy voy a mirar tu cara antes de tocar la primera nota.",
      ],
    ],
    venue: "Teatro Jorge Eliécer Gaitán",
    city: "Bogotá",
    date: "2028-06-09T17:00:00-05:00",
    dress: "De concierto, con un toque de vino tinto si te gusta.",
    schedule: [
      "Ingreso a la sala",
      "Suite para chelo y entrega del título",
      "Encuentro en el vestíbulo",
    ],
  },
  {
    id: "foco",
    type: "Grados",
    title: "La luz que queda",
    names: "Andrés Quintero",
    concept: "Cuarto oscuro de fotografía",
    invitation:
      "Alguien me regaló una cámara con tres fotos por tomar. Hoy que me gradúo de fotógrafo, quiero que vengas a mi primera exposición.",
    action: "Revelar el rollo",
    moments: [
      [
        "Antes de abrir",
        "Lo primero que fotografié fue la silla vacía de mi padre. Me quedé esperando a que la sombra tocara la última pata.",
      ],
      [
        "Manos quietas",
        "Me pasé un semestre fotografiando a todo el mundo de espaldas. Mi mamá me hizo dar la vuelta y me tomó una a mí.",
      ],
      [
        "Los de siempre",
        "El retrato de grupo tiene un truco. Dejo la cámara en el trípode y corro para llegar a tiempo al abrazo.",
      ],
    ],
    venue: "Museo de Arte Moderno de Bogotá",
    city: "Bogotá",
    date: "2028-06-10T15:00:00-05:00",
    dress: "Ven como te gustaría salir en una foto en blanco y negro.",
    schedule: [
      "Apertura de la exposición",
      "Entrega de diplomas",
      "Retrato colectivo en película",
    ],
  },
  {
    id: "sentencia",
    type: "Grados",
    title: "Quienes me sostienen",
    names: "Gabriela Torres",
    concept: "La balanza de una abogada",
    invitation:
      "A los ocho años defendía el derecho de mis primos a quedarse despiertos. Hoy recibo mi título de abogada y te invito a ser testigo.",
    action: "Equilibrar la balanza",
    moments: [
      [
        "Oír antes de hablar",
        "Una tarde en el consultorio jurídico pasé cuarenta minutos sin abrir mi código. Aprendí más escuchando a esa señora que en toda la semana.",
      ],
      [
        "Tomar la palabra",
        "Practiqué mi primera intervención frente al espejo. Mi hermano hizo de juez, con una cuchara como martillo.",
      ],
      [
        "Saber a quién llamar",
        "Al salir de mi último examen te marqué sin mirar la hora. Gracias por contestar, incluso cuando me quedé muda de la emoción.",
      ],
    ],
    venue: "Biblioteca Virgilio Barco",
    city: "Bogotá",
    date: "2028-06-16T14:00:00-05:00",
    dress: "Traje de calle formal. Yo llevaré los aretes de mi abuela.",
    schedule: [
      "Firma en el libro de invitados",
      "Juramento y entrega de títulos",
      "Brindis con las familias",
    ],
  },
  {
    id: "semilla",
    type: "Grados",
    title: "Lo que sembramos",
    names: "Juan Camilo Reyes",
    concept: "Una semilla bajo tierra",
    invitation:
      "Hace años puse un fríjol en algodón y me quedé mirándolo crecer. Este sábado me gradúo de biólogo. ¿Salimos juntos al jardín?",
    action: "Germinar una semilla",
    moments: [
      [
        "Raíz",
        "Mi primer laboratorio fue un frasco de mermelada en la ventana. Mi vecino venía todas las tardes a revisar el fondo.",
      ],
      [
        "Tallo",
        "En mi primera salida de campo, la lluvia borró las anotaciones. Desde entonces llevo dos lápices y una libreta de repuesto.",
      ],
      [
        "Flor",
        "Mi mamá secó una flor de cada viaje entre las páginas de un diccionario. Hoy me la trajo enmarcada.",
      ],
    ],
    venue: "Jardín Botánico de Bogotá",
    city: "Bogotá",
    date: "2028-06-17T10:00:00-05:00",
    dress: "De día, con zapatos cómodos y una chaqueta para la lluvia.",
    schedule: [
      "Paseo por el jardín",
      "Ceremonia de grado",
      "Entrega de semillas para llevar a casa",
    ],
  },
  {
    id: "receta",
    type: "Grados",
    title: "Mi primera mesa",
    names: "Mariana Gil",
    concept: "Cena de grado a la carta",
    invitation:
      "Esta vez puedes entrar a la cocina. Me gradúo de gastronomía y voy a preparar para ti uno de los platos con los que crecí.",
    action: "Destapar los platos",
    moments: [
      [
        "Raviolis de ahuyama",
        "Los primeros me quedaron cuadrados y enormes. Mi hermano todavía pide los de las esquinas más torcidas.",
      ],
      [
        "Arroz de setas",
        "Mi tía me enseñó a escuchar el arroz. Cada domingo apagaba la radio y me sentaba al lado de su olla.",
      ],
      [
        "Trucha con limón",
        "A mi abuelo le gustaba cortar los limones al pie del árbol, justo cuando sonaba la campana del almuerzo.",
      ],
    ],
    venue: "Jardín Botánico de Bogotá",
    city: "Bogotá",
    date: "2028-07-01T16:30:00-05:00",
    dress: "Elegante de jardín. Deja espacio para el postre.",
    schedule: [
      "Limonada y fotos en familia",
      "Brindis por el título de chef",
      "Cena en la mesa larga",
    ],
  },
  {
    id: "codigo",
    type: "Grados",
    title: "Conexión estable",
    names: "Santiago León",
    concept: "Un circuito para el grado",
    invitation:
      "Para arreglar el primer computador de la casa necesité dos destornilladores y siete llamadas a mi primo. Hoy me gradúo de ingeniero de sistemas. ¡Ven a celebrarlo!",
    action: "Conectar el circuito",
    moments: [
      [
        "La chispa",
        "Mi papá me dejó desarmar una radio dañada. Nos sobraron tres tornillos, pero al cerrar la tapa volvió a sonar.",
      ],
      [
        "En equipo",
        "Mi primera aplicación calculaba a quién le tocaba lavar la loza. Mis hermanos encontraron el primer error el mismo día.",
      ],
      [
        "En línea",
        "La noche que entregué la tesis se fue el internet. Mi mejor amigo llegó en bicicleta y me prestó sus datos desde la puerta.",
      ],
    ],
    venue: "Maloka",
    city: "Bogotá",
    date: "2028-07-07T17:30:00-05:00",
    dress: "Casual elegante. Los tenis están invitados.",
    schedule: [
      "Registro y bienvenida",
      "Muestra de proyectos y grados",
      "Foto de la promoción",
    ],
  },
  {
    id: "tinta",
    type: "Grados",
    title: "Recién impresa",
    names: "Valentina Ruiz",
    concept: "Taller de serigrafía",
    invitation:
      "Me gradúo de ilustradora. Voy a exponer la primera edición de mis grabados y quiero que te lleves una estampa hecha entre los dos.",
    action: "Estampar mi recuerdo",
    moments: [
      [
        "La forma",
        "El gato de la casa siempre dormía sobre mis trabajos. Acabé dibujándolo entre los soles de mi primera colección.",
      ],
      [
        "El color",
        "Aprendí a mezclar tinta en platos de la cocina. La mancha rosa del delantal de papá sigue ahí.",
      ],
      [
        "La firma",
        "Prometí que el día de mi grado iba a regalar una obra a cada persona que creyó en mí. Esta es la tuya.",
      ],
    ],
    venue: "Centro Cultural Gabriel García Márquez",
    city: "Bogotá",
    date: "2028-07-08T14:30:00-05:00",
    dress: "Ponte tu color favorito. Entre todos armaremos una paleta.",
    schedule: [
      "Visita al taller abierto",
      "Ceremonia y exposición",
      "Firma de estampas",
    ],
  },
  {
    id: "cosmos",
    type: "Grados",
    title: "El color de la luz",
    names: "Diego Castro",
    concept: "Laboratorio de estrellas",
    invitation:
      "Me graduaré de físico bajo la cúpula del planetario. Quiero mostrarte cómo leer la luz de una estrella y agradecerte por regalarme tantas noches de preguntas.",
    action: "Probar el prisma",
    moments: [
      [
        "Una luz roja",
        "En mi primera expedición tuve que envolver la linterna en papel rojo para no encandilar a mis compañeros. Guardé el papel dentro del atlas.",
      ],
      [
        "Una estrella cercana",
        "Mi abuela me vio proyectar el Sol en una hoja y se quedó a dibujar conmigo. Todavía tengo su círculo un poco chueco.",
      ],
      [
        "Un cielo azul",
        "Con mi primer sueldo compré unos binoculares. Ese diciembre nos turnamos para ver las estrellas de Orión desde la terraza.",
      ],
    ],
    venue: "Planetario de Bogotá",
    city: "Bogotá",
    date: "2028-07-15T17:00:00-05:00",
    dress: "Azul de noche o gris plata. Trae algo abrigado.",
    schedule: [
      "Bienvenida bajo la cúpula",
      "Proyección y entrega del diploma",
      "Encuentro con mi familia",
    ],
  },
] as const satisfies readonly Demo[];

export const graduationSoundtracks = {
  pentagrama: "Ensayo para dos",
  foco: "Luz roja",
  sentencia: "A viva voz",
  semilla: "Lluvia de junio",
  receta: "Sal y limón",
  codigo: "Tres pulsos",
  tinta: "Secado al sol",
  cosmos: "Línea de absorción",
} as const;
