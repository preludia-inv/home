import type { Demo, demos } from "../demos";

type Minutes = readonly [number, number, number];
type DemoId = (typeof demos)[number]["id"];

type VenueFixture = {
  title: string;
  name?: string;
  area: string;
  start: number;
  end: number;
};

type LogisticsFixture = {
  minutes: Minutes;
  area: string;
  access: string;
  gifts?: string;
  travel?: string;
  sites?: readonly [VenueFixture, VenueFixture];
  ceremony?: string;
  agenda?: readonly [string, string, string];
};

// Offsets are minutes relative to the first main itinerary item in demos.ts.
// The addresses identify real venues; all times, plans and celebrations are fictional.
const fixtures = {
  pentagrama: {
    area: "Carrera 7 #22-47 · Las Nieves",
    access: "Mi hermano te espera en el vestíbulo con una partitura roja.",
    gifts: "Escribe una canción para mi próxima audición.",
    minutes: [0, 45, 105],
  },
  foco: {
    area: "Calle 24 #6-00 · Centro",
    access:
      "Nos encontramos junto a la taquilla. Busca al grupo de cámaras antiguas.",
    gifts: "Trae tu foto favorita de los años de estudio.",
    minutes: [0, 45, 105],
  },
  sentencia: {
    area: "Avenida Carrera 60 #57-60",
    access: "Sigue la rampa hasta la entrada y busca las cintas marfil.",
    gifts: "Un consejo para mi primer caso será el regalo perfecto.",
    minutes: [0, 45, 105],
  },
  semilla: {
    area: "Avenida Calle 63 #68-95",
    access: "Te espero en la entrada principal junto al mapa de los jardines.",
    gifts: "Me haría ilusión una nota con el nombre de tu árbol favorito.",
    minutes: [0, 45, 105],
  },
  receta: {
    area: "Avenida Calle 63 #68-95",
    access: "La familia te acompaña desde la entrada hasta el comedor.",
    gifts: "Comparte una receta de tu casa para mi primer recetario.",
    minutes: [0, 45, 105],
  },
  codigo: {
    area: "Carrera 68D #24A-51 · Ciudad Salitre",
    access: "Nos vemos antes del ingreso, en la plaza del museo.",
    gifts: "Déjame una idea para ese primer proyecto que tanto sueño.",
    minutes: [0, 45, 105],
  },
  tinta: {
    area: "Calle 11 #5-60 · La Candelaria",
    access: "Busca los pinceles de colores en el patio central.",
    gifts: "Dibuja algo en mi libreta, aunque sea un garabato.",
    minutes: [0, 45, 105],
  },
  cosmos: {
    area: "Calle 26B #5-93",
    access:
      "Mi familia te recibe en la entrada junto al parque de la Independencia.",
    gifts: "Regálame un deseo para mi próxima vuelta al sol.",
    minutes: [0, 45, 105],
  },
  faro: {
    area: "Playa de la Artillería · Centro Histórico",
    access: "Busca el farol al final de la rampa de la muralla.",
    gifts: "Nos gustaría una postal de una costa que ames.",
    minutes: [0, 45, 105],
  },
  hilo: {
    area: "Calle 73 #51D-14 · Carabobo Norte",
    access: "Encuentra el bastidor de flores junto a la entrada.",
    gifts: "Un retazo de tela con historia para nuestra colcha.",
    minutes: [0, 45, 105],
  },
  cafe: {
    area: "Vía al Valle de Cocora · Salento",
    access:
      "Desde el pueblo ven en el transporte del grupo. Nos vemos en el mirador.",
    gifts: "Trae un recuerdo escrito en una servilleta de café.",
    minutes: [0, 45, 105],
  },
  tango: {
    area: "Carrera 44 #19A-100 · Ciudad del Río",
    access: "Busca las rosas rojas en el vestíbulo y subamos juntos.",
    gifts: "Anota tu tango favorito para nuestra última tanda.",
    minutes: [0, 45, 105],
  },
  tren: {
    area: "Avenida Carrera 60 #57-60",
    access: "Nos veremos al final de la rampa, junto a la maleta azul.",
    gifts: "Regálanos la próxima parada de nuestro viaje en un papel.",
    minutes: [0, 45, 105],
  },
  cerezo: {
    area: "Avenida Calle 63 #68-95",
    access: "Del acceso principal saldremos juntos a la sombra de los árboles.",
    gifts: "Nos haría ilusión una flor prensada en un libro.",
    minutes: [0, 45, 105],
  },
  vitrola: {
    area: "Avenida Colombia #5-105 Oeste",
    access: "Nos encontramos en la plazoleta con la radio de madera.",
    gifts: "Elige una canción que te haga bailar sin pensarlo.",
    minutes: [0, 45, 105],
  },
  cometa: {
    area: "Avenida Carrera 60 #57-60",
    access:
      "Busca al grupo de cometas en la explanada exterior de la biblioteca.",
    gifts: "Déjanos una cinta de color para la cola de nuestra cometa.",
    minutes: [0, 45, 105],
  },
  fogata: {
    area: "Vía al Valle de Cocora",
    access:
      "La camioneta del grupo nos deja en el mirador. Nos reunimos en la zona de camping.",
    minutes: [0, 45, 105],
  },
  pasta: {
    area: "Calle 11 #5-60 · La Candelaria",
    access: "Los delantales de rayas estarán en la entrada del patio.",
    minutes: [0, 45, 105],
  },
  pista: {
    area: "Carrera 60 · Parque Metropolitano",
    access: "Nos vemos junto al ingreso de la pista con los cordones rosa.",
    minutes: [0, 45, 105],
  },
  club: {
    area: "Avenida Carrera 60 #57-60",
    access:
      "Sube por la rampa con tu libro. Te guardamos una silla en el café.",
    minutes: [0, 45, 105],
  },
  terraza: {
    area: "Vía al Valle de Cocora",
    access:
      "Saldremos juntos desde el parque principal de Salento hacia la finca.",
    minutes: [0, 45, 105],
  },
  karaoke: {
    area: "Carrera 44 #19A-100 · Ciudad del Río",
    access: "Busca al grupo del micrófono dorado en la plaza de acceso.",
    minutes: [0, 45, 105],
  },
  huerta: {
    area: "Calle 73 #51D-14 · Carabobo Norte",
    access: "Nos reunimos a la sombra del árbol de la entrada.",
    minutes: [0, 45, 105],
  },
  ruta: {
    area: "Avenida Calle 63 #68-95",
    access: "Punto de partida al lado del cicloparqueadero exterior.",
    minutes: [0, 15, 90],
  },
  plano: {
    minutes: [0, 45, 120],
    area: "Avenida Carrera 60 #57-60 · Parque Simón Bolívar",
    access:
      "Nos vemos junto a la rampa de la entrada. Busca a mi familia con las cintas azules.",
    gifts:
      "Para mi primer estudio quiero enmarcar tus buenos deseos. Tráelos escritos a mano.",
  },
  birrete: {
    minutes: [0, 45, 120],
    area: "Carrera 7 #22-47 · Las Nieves",
    access:
      "Entra por la carrera Séptima y busca a mi hermana en el vestíbulo.",
    gifts:
      "Una frase tuya para leer antes de mi primera consulta será el mejor regalo.",
  },
  reloj: {
    minutes: [0, 45, 100],
    area: "Carrera 43A #27A Sur-11 · Avenida Fernando González",
    access:
      "En la entrada al jardín encontrarás el camino marcado con rosas amarillas.",
    gifts:
      "Trae una foto de un día que hayamos compartido para sumarla al álbum familiar.",
  },
  brindis: {
    minutes: [0, 60, 120],
    area: "Carrera 44 #19A-100 · Ciudad del Río",
    access:
      "Nos esperan en el vestíbulo del museo para subir juntos a la terraza.",
    gifts: "Regálanos una canción para nuestro próximo baile.",
  },
  mantel: {
    minutes: [0, 45, 105],
    area: "Calle 73 #51D-14 · Carabobo Norte",
    access:
      "Llega por la estación Universidad y busca el mantel de cuadros rojos en la entrada. Si llueve nos encontramos bajo techo en la cafetería.",
  },
  tablero: {
    minutes: [0, 30, 90],
    area: "Calle 11 #5-60 · La Candelaria",
    access:
      "Nos encontramos en el patio junto a la entrada de la calle 11. Busca un dado naranja sobre la mesa.",
  },
  jardin: {
    minutes: [0, 60, 150],
    area: "Avenida Calle 63 #68-95 · Engativá",
    access:
      "Nos encontramos en la entrada principal antes de caminar juntos al invernadero.",
    gifts: "Una nota para el libro de recuerdos nos hará mucha ilusión.",
  },
  cine: {
    minutes: [0, 45, 120],
    area: "Carrera 44 #19A-100 · Ciudad del Río",
    access:
      "En la parroquia, llega 15 minutos antes. En el museo nos encontraremos en la entrada de la carrera 44.",
    travel:
      "Reserva tiempo para pasar del parque de El Poblado a Ciudad del Río. Para llegar al museo en metro, la estación de referencia es Industriales.",
    gifts:
      "Si quieres participar en los créditos de la noche, trae una foto o un recuerdo en papel.",
    sites: [
      {
        title: "Ceremonia",
        name: "Parroquia San José de El Poblado",
        area: "Carrera 43A #9-30 · El Poblado",
        start: -90,
        end: -35,
      },
      {
        title: "Recepción",
        area: "Carrera 44 #19A-100 · Ciudad del Río",
        start: 0,
        end: 240,
      },
    ],
    ceremony: "Ceremonia en la parroquia",
    agenda: ["Recepción y fotos", "Brindis de estreno", "Créditos y baile"],
  },
  marea: {
    minutes: [0, 60, 135],
    area: "Playa de la Artillería · Centro Histórico",
    access:
      "Llegaremos al Baluarte por la rampa junto a la Playa de la Artillería. Nos vemos arriba, frente al mar.",
    travel:
      "Después de los votos, seguimos a pie por el Centro Histórico hasta Casa 1537. Deja tiempo para caminar sobre adoquines.",
    gifts:
      "Si quieres dejarnos un recuerdo, escribe una postal para nuestro primer viaje como esposos.",
    sites: [
      {
        title: "Bienvenida y ceremonia",
        area: "Playa de la Artillería · Centro Histórico",
        start: 0,
        end: 105,
      },
      {
        title: "Recepción",
        name: "Casa 1537",
        area: "Calle del Colegio #34-75 · Centro Histórico",
        start: 135,
        end: 360,
      },
    ],
  },
  correo: {
    minutes: [0, 60, 120],
    area: "Carrera 43A #27A Sur-11 · Avenida Fernando González",
    access:
      "Al llegar, busca el buzón de invitaciones junto al punto de encuentro de la casa museo.",
    gifts: "Una carta corta para abrirla después del viaje nos encantará.",
  },
  cordillera: {
    minutes: [0, 90, 150],
    area: "Valle de Cocora · Vía Salento–Cocora",
    access:
      "Si llegas al valle por tu cuenta, usa el mapa y toma el sendero desde la entrada principal.",
    travel:
      "El primer encuentro será en el Parque Principal de Salento. Desde allí salimos al Valle de Cocora.",
    sites: [
      {
        title: "Punto de encuentro",
        name: "Parque Principal de Salento",
        area: "Plaza de Bolívar · Centro de Salento",
        start: 0,
        end: 45,
      },
      {
        title: "Ceremonia y celebración",
        area: "Valle de Cocora · Vía Salento–Cocora",
        start: 90,
        end: 260,
      },
    ],
  },
  vinilo: {
    minutes: [0, 60, 150],
    area: "Carrera 7 #22-47 · Las Nieves",
    access:
      "El punto de encuentro es el vestíbulo sobre la carrera Séptima. Llega antes de que pongamos el primer disco.",
    gifts:
      "Trae el título de una canción para sumarla a nuestra selección de invitados.",
  },
  archivo: {
    minutes: [0, 45, 120],
    area: "Avenida Carrera 60 #57-60 · Parque Simón Bolívar",
    access:
      "Encuéntranos junto al acceso principal para el café de bienvenida.",
    gifts:
      "Una foto impresa con nosotros tiene reservada una columna en el álbum.",
  },
  atelier: {
    minutes: [0, 60, 180],
    area: "Avenida Colombia #5-105 Oeste · El Peñón",
    access:
      "En el patio nos encontraremos para el aperitivo. Si tienes una restricción alimentaria, avísanos al confirmar.",
  },
  origami: {
    minutes: [0, 45, 120],
    area: "Calle 73 #51D-14 · Carabobo Norte",
    access:
      "El acceso peatonal está cerca de la estación Universidad del Metro. Nos reunimos junto a la entrada del jardín.",
    gifts: "Dejaremos papel para que nos regales un deseo doblado.",
  },
  vitral: {
    minutes: [0, 45, 120],
    area: "Carrera 1A #6C-75 Sur · San Cristóbal",
    access:
      "Nos encontramos en la entrada del museo para las fotos antes de pasar a la ceremonia.",
    gifts:
      "Si quieres dejar un detalle, elige un color y escribe por qué te recuerda a nosotros.",
  },
  orbita: {
    minutes: [0, 60, 120],
    area: "Calle 26B #5-93 · Parque de la Independencia",
    access:
      "Llega al acceso principal del Planetario antes de la recepción para ubicarte sin prisa.",
    gifts:
      "Si quieres traer un detalle, regálame un recuerdo escrito de algo que hayamos vivido juntas.",
  },
  arcade: {
    minutes: [0, 45, 120],
    area: "Carrera 68D #24A-51 · Ciudad Salitre",
    access:
      "El punto de encuentro es la entrada principal. Si llegas con tu equipo, entren juntos para la primera foto.",
  },
  runway: {
    minutes: [0, 60, 120],
    area: "Calle 24 #6-00 · San Diego",
    access:
      "Llega 15 minutos antes a la iglesia. Para la pasarela, nos encontramos en la entrada del museo sobre la carrera Sexta.",
    travel:
      "Los dos lugares están en San Diego. Entre la misa y la recepción, cruza hacia el Parque Bicentenario y continúa al museo.",
    gifts: "Habrá un sobre para cartas y recuerdos escritos en el vestíbulo.",
    sites: [
      {
        title: "Misa",
        name: "Iglesia de San Diego",
        area: "Carrera 7 #26-47 · San Diego",
        start: -90,
        end: -30,
      },
      {
        title: "Recepción",
        area: "Calle 24 #6-00 · San Diego",
        start: 0,
        end: 255,
      },
    ],
    ceremony: "Misa de acción de gracias",
  },
  mariposa: {
    minutes: [0, 75, 135],
    area: "Calle 73 #51D-14 · Carabobo Norte",
    access:
      "Para la recepción usa la entrada peatonal del jardín cerca de la estación Universidad. Busca el punto de las tarjetas de deseos.",
    travel:
      "Después de la misa, sigue hacia el norte por Carabobo o toma un taxi hasta el acceso peatonal del jardín en la calle 73.",
    gifts: "Una tarjeta con un deseo de cumpleaños será un recuerdo especial.",
    sites: [
      {
        title: "Misa",
        name: "Parroquia Jesús Nazareno",
        area: "Carrera 52 #61-30 · Prado Centro",
        start: -90,
        end: -35,
      },
      {
        title: "Recepción",
        area: "Calle 73 #51D-14 · Carabobo Norte",
        start: 0,
        end: 270,
      },
    ],
    ceremony: "Misa de acción de gracias",
  },
  mixtape: {
    minutes: [0, 60, 120],
    area: "Calle 11 #5-60 · La Candelaria",
    access:
      "Nos encontraremos en el acceso sobre la calle 11 para las fotos antes del vals.",
    gifts: "Trae una canción para la pista extra del casete.",
  },
  manga: {
    minutes: [0, 45, 90],
    area: "Plaza de Cisneros · Centro de Medellín",
    access:
      "La primera viñeta es en la entrada de la biblioteca, junto a la Plaza de las Luces.",
  },
  aurora: {
    minutes: [0, 60, 120],
    area: "Carrera 52 #71-117 · Carabobo Norte",
    access:
      "Nos encontraremos en la entrada del Planetario. El Metro te deja a pocos pasos en la estación Universidad.",
  },
  cereza: {
    minutes: [0, 45, 105],
    area: "Calle 8 #6-23 · Centro de Cali",
    access:
      "Recoge tu credencial en la entrada antes de pasar a la barra de batidos.",
  },
  selva: {
    minutes: [0, 75, 135],
    area: "Carrera 2 Oeste #21-121 · Oficinas y parqueadero del jardín",
    access:
      "Nos reunimos en la entrada antes de recorrer juntos el primer sendero. Si necesitas evitar el tramo a pie, avisa al confirmar.",
  },
  glaseado: {
    minutes: [0, 60, 110],
    area: "Calle 5 #24A-91 · San Fernando",
    access:
      "Encontrémonos en el acceso de la calle Quinta para empezar con la merienda y las fotos.",
    gifts:
      "Si tienes una receta familiar, tráela escrita para el recetario de Lola.",
  },
} satisfies Record<DemoId, LogisticsFixture>;

export type DemoSite = {
  title: string;
  name: string;
  area: string;
  arrival: Date;
  end: Date;
  mapUrl: string;
};

export type DemoSlot = {
  label: string;
  date: Date;
  site: DemoSite;
};

const timeZone = "America/Bogota";
const timeFormat = new Intl.DateTimeFormat("es-CO", {
  timeStyle: "short",
  timeZone,
});
const dateTimeFormat = new Intl.DateTimeFormat("es-CO", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone,
});

export const formatDemoTime = (date: Date) => timeFormat.format(date);
export const formatDemoDateTime = (date: Date) => dateTimeFormat.format(date);

export function demoLogistics(demo: Demo) {
  const source: LogisticsFixture | undefined = fixtures[demo.id as DemoId];
  const fixture = source ?? {
    minutes: [0, 60, 120] as const,
    area: "",
    access: "Nos encontramos en la entrada principal.",
  };
  const start = Date.parse(demo.date);
  const at = (minutes: number) => new Date(start + minutes * 60_000);
  const { access, gifts, travel } = fixture;
  const venueFixtures: readonly VenueFixture[] = fixture.sites ?? [
    {
      title: "Celebración",
      area: fixture.area,
      start: 0,
      end: fixture.minutes[2] + 90,
    },
  ];
  const sites: DemoSite[] = venueFixtures.map((venue) => {
    const name = venue.name ?? demo.venue;
    const search = [name, venue.area, demo.city, "Colombia"]
      .filter(Boolean)
      .join(", ");
    return {
      title: venue.title,
      name,
      area: venue.area,
      arrival: at(venue.start),
      end: at(venue.end),
      mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(search)}`,
    };
  });
  const agenda: DemoSlot[] = (fixture.agenda ?? demo.schedule).map(
    (label, index) => {
      const offset = fixture.minutes[index];
      const site =
        offset >= (venueFixtures[1]?.start ?? Infinity) ? sites[1] : sites[0];
      return { label, date: at(offset), site };
    },
  );
  if (fixture.ceremony) {
    agenda.unshift({
      label: fixture.ceremony,
      date: sites[0].arrival,
      site: sites[0],
    });
  }
  return { sites, agenda, access, gifts, travel };
}

const calendarTime = (date: Date) =>
  date.toISOString().replace(/[-:]|\.\d{3}/g, "");

export function googleDemoCalendar(demo: Demo, site: DemoSite) {
  const url = new URL("https://calendar.google.com/calendar/render");
  url.search = new URLSearchParams({
    action: "TEMPLATE",
    text: `Demo de Preludia · ${site.title}: ${demo.title}`,
    dates: `${calendarTime(site.arrival)}/${calendarTime(site.end)}`,
    ctz: "America/Bogota",
    location: [site.name, site.area, demo.city, "Colombia"]
      .filter(Boolean)
      .join(", "),
    details: "Horario de una celebración ficticia.",
  }).toString();
  return url.href;
}

const calendarText = (text: string) =>
  text
    .replaceAll("\\", "\\\\")
    .replace(/\r\n|\r|\n/g, "\\n")
    .replace(/[,;]/g, "\\$&");

function foldCalendarLine(line: string) {
  const encoder = new TextEncoder();
  let length = 0;
  let result = "";
  for (const character of line) {
    const bytes = encoder.encode(character).length;
    if (length + bytes > 75) {
      result += "\r\n ";
      length = 1;
    }
    result += character;
    length += bytes;
  }
  return result;
}

export function buildDemoCalendar(demo: Demo, now = new Date()) {
  const { sites, agenda } = demoLogistics(demo);
  const entries = sites.flatMap((site, index) => [
    "BEGIN:VEVENT",
    `UID:${demo.id}-demo${site.name === demo.venue ? "" : `-${index + 1}`}@preludia`,
    `DTSTAMP:${calendarTime(now)}`,
    `DTSTART:${calendarTime(site.arrival)}`,
    `DTEND:${calendarTime(site.end)}`,
    `SUMMARY:${calendarText(`Demo ficticia de Preludia - ${site.title}: ${demo.title}`)}`,
    `LOCATION:${calendarText([site.name, site.area, demo.city, "Colombia"].filter(Boolean).join(", "))}`,
    `DESCRIPTION:${calendarText(
      agenda
        .filter((slot) => slot.site === site)
        .map((slot) => `${formatDemoTime(slot.date)} · ${slot.label}`)
        .join("\n"),
    )}`,
    `URL:${site.mapUrl}`,
    "END:VEVENT",
  ]);
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Preludia//Demos//ES",
    ...entries,
    "END:VCALENDAR",
    "",
  ]
    .map(foldCalendarLine)
    .join("\r\n");
}
