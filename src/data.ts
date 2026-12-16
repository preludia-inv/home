import { categories } from "./demos";
import { giftPrice } from "./pricing";
export const events = [
  ...categories,
  "Cumpleaños",
  "Baby showers",
  "Otros eventos",
];

export const essentialFeatures = [
  "Diseño personalizado para tu celebración",
  "Fotografías, música y cuenta regresiva",
  "Ubicación, mapas y detalles del evento",
  "Confirmación de asistencia por WhatsApp al anfitrión",
  "Animaciones elegantes y diseño para móvil",
  "Hasta 2 rondas de ajustes",
];
export const premiumFeatures = [
  "Todo lo incluido en el plan Esencial",
  "Dirección visual y narrativa a medida",
  "Una interacción especial acordada contigo",
  "Portada personalizada para compartir el enlace",
  "Itinerario con mapas por sede cuando hay varios lugares",
  "Código QR para compartir el enlace general",
  "Edición en vivo en tu vista previa de Studio",
  "Hasta 3 rondas de ajustes",
];

export const premiumPortalFeatures = [
  "Pase privado por familia con cupos y mesa asignada",
  "Panel para consultar confirmaciones y pendientes",
  "Control de ingreso para el día del evento",
  "Álbum privado con fotos enviadas por tus invitados",
];

export const faqs = [
  {
    question: "¿Cómo entro a Preludia Studio después de pagar?",
    answer:
      "Abre el enlace privado que te enviamos por WhatsApp. Si ya lo tienes abierto, tu proyecto aparecerá cuando el equipo verifique el pago. También puedes pegar el enlace o código en Preludia Studio desde esta página. Si lo pierdes o vence, escríbenos por WhatsApp.",
  },
  {
    question: "¿Cuál es el enlace que puedo compartir?",
    answer:
      "Comparte solo la invitación o el regalo terminado. El enlace de Studio permite ver y editar tu proyecto. Si contrataste Premium, guarda también el acceso de anfitrión en privado y envía a cada familia únicamente su pase.",
  },
  {
    question: "¿Puedo encargar un regalo sin organizar una fiesta?",
    answer: `Sí. Por ${giftPrice} COP creamos una historia corta con tu dedicatoria, una interacción personalizada y una ronda de ajustes. Recibes un enlace para compartir. Si quieres un recorrido más extenso, acordamos su alcance y valor antes de empezar.`,
  },
  {
    question: "¿Quién puede ver el regalo?",
    answer:
      "El enlace se puede reenviar y la página puede ser pública. Usamos textos e imágenes que tengas permiso de publicar. Evita información íntima o sensible. Si necesitas acceso restringido, consúltanos antes de encargarlo.",
  },
  {
    question: "¿Mi invitación será igual a las de los ejemplos?",
    answer:
      "Los ejemplos son conceptos para inspirarte. Diseñamos alrededor de tu historia, fotografías, temática y preferencias. La estructura, los colores y la experiencia pueden ser diferentes en cada celebración.",
  },
  {
    question: "¿Cómo recibo y comparto mi invitación?",
    answer:
      "Recibes un enlace que puedes compartir por WhatsApp, correo o redes sociales. Tus invitados pueden abrirlo desde el navegador de su teléfono, sin instalar una aplicación.",
  },
  {
    question: "¿Qué necesito para empezar?",
    answer:
      "Para empezar, dinos por WhatsApp qué quieres celebrar o a quién quieres sorprender y para cuándo. En Studio te guiaremos para elegir un estilo, contar tu historia y subir las fotos que tengas permiso de usar.",
  },
  {
    question: "¿Qué es una ronda de ajustes?",
    answer:
      "Agrupa varios comentarios sobre textos, fotos, colores o música y envíalos juntos desde Studio. Incluimos una ronda para regalos, hasta 2 para Esencial y hasta 3 para Premium. Las ediciones rápidas del chat Premium tienen su propio límite de 40 cambios. Antes de hacer algo que amplíe el alcance, lo acordamos contigo.",
  },
  {
    question: "¿Cómo funciona la confirmación de asistencia?",
    answer:
      "Esencial prepara un mensaje de WhatsApp para el anfitrión. En eventos Premium con el portal activado, cada familia responde desde su pase privado.",
  },
  {
    question: "¿Cómo se activa el portal Premium?",
    answer:
      "Consulta la disponibilidad para tu fecha antes de contratar. Con el portal activo, abre Invitados en Studio e introduce el enlace privado del anfitrión para ver las respuestas. Desde el panel completo puedes crear pases familiares, asignar mesas, registrar ingresos y moderar el álbum.",
  },
  {
    question: "¿Cuánto tarda y por cuánto tiempo estará disponible?",
    answer:
      "Antes de confirmar tu pedido acordamos contigo la fecha de entrega y el periodo de publicación según tu celebración. Si tienes una fecha cercana, cuéntanos para revisar disponibilidad.",
  },
  {
    question: "¿Qué diferencia hay entre las animaciones de los planes?",
    answer:
      "Esencial incluye transiciones suaves, apariciones al desplazarte y galerías. Premium permite acordar efectos especiales para tu evento, como un sobre que se abre, estrellas o una secuencia de entrada. El alcance se define contigo antes de empezar.",
  },
];
