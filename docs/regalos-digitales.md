# Regalos digitales en Preludia

Preludia ofrece [regalos digitales](https://preludia.pages.dev/#regalos) en una sección propia, con precio y pedido independientes de las invitaciones. Una anécdota, una costumbre o un apodo pueden convertirse en una sorpresa que la otra persona descubre a su ritmo y puede volver a abrir.

## Catálogo y filtros

La vista **Todos** reúne diez historias ficticias. El filtro **Para quién es el regalo** permite explorar **En pareja** (3), **Familia** (5) y **Amistad** (2). La categoría orienta la búsqueda. Cada encargo se diseña a partir de la historia de quien lo pide.

| Filtro | Regalo | Qué descubre quien lo recibe |
| --- | --- | --- |
| En pareja | [La luz que nos une](https://preludia.pages.dev/regalos/faros/) | Guía un velero, envía tres destellos y recibe la respuesta dibujada en las estrellas. |
| En pareja | [Seis lunas contigo](https://preludia.pages.dev/regalos/lunas/) | Recorre seis meses de recuerdos y junta a dos conejitos para descubrir una cita en la azotea. |
| En pareja | [Correo de besos](https://preludia.pages.dev/regalos/besos/) | Pega tres estampillas en un sobre y recibe una sorpresa de Nube, la gata mensajera. |
| Familia | [Una vuelta al sol](https://preludia.pages.dev/regalos/cajita/) | Da cuerda a un carrusel, abre tres deseos de cumpleaños y compone el final de la canción con hasta doce notas. |
| Familia | [Chocolate para mamá](https://preludia.pages.dev/regalos/canela/) | Prepara una taza de chocolate, bate la espuma y encuentra un vale por doce desayunos de domingo. |
| Familia | [Más alto, papá](https://preludia.pages.dev/regalos/barrilete/) | Escoge el papel y la cola de una cometa. Al soltar el hilo, descubre el plan de sus hijos para la tarde. |
| Familia | [Nuestro desorden](https://preludia.pages.dev/regalos/album/) | Encuentra cuatro pares de objetos de la infancia y recupera un pacto entre hermanas. |
| Familia | [La casa de la abuela](https://preludia.pages.dev/regalos/ventanas/) | Abre cuatro ventanas, lee los recuerdos de los nietos y enciende las luces para escuchar una serenata opcional. |
| Amistad | [Por cada vez que estuviste](https://preludia.pages.dev/regalos/ramo/) | Hace florecer cuatro recuerdos, elige una cinta que cambia la dedicatoria y puede guardar la tarjeta en PNG. |
| Amistad | [Línea de abrazos](https://preludia.pages.dev/regalos/telefono/) | Elige entre un abrazo, una risa y un brindis en un teléfono ilustrado. Al leer los tres mensajes aparece un cuarto. |

## Alcance y encargo

El enlace [Desde $39.000 COP](https://preludia.pages.dev/#precio-regalo) lleva al precio y al pedido. El valor inicial cubre una historia breve, una dedicatoria, una interacción a medida, una ronda de ajustes y un enlace para compartir. Las escenas adicionales se cotizan antes de empezar.

El botón de WhatsApp prepara un mensaje con el precio, el destinatario, la fecha deseada y la idea. Al pedir desde una muestra, incluye también su título. La persona completa y envía el mensaje. Si WhatsApp está desactivado, puede copiar el texto. El sitio no almacena pedidos.

Antes del abono se acuerdan el contenido, la fecha de entrega, el soporte y el tiempo de publicación. Un enlace discreto por sí solo no protege datos personales. Cada encargo necesita su propio repositorio y un alojamiento adecuado a los datos que contiene.

## Guía de mantenimiento

El catálogo vive en `src/gifts.ts`, los filtros y el pedido en `src/components/GiftShowcase.tsx`, y el precio en `src/pricing.ts`. Cada regalo tiene una ruta estática `regalos/<id>/` y una experiencia en `src/components/gifts/`. Las portadas están en `public/images/gifts/` y las imágenes para compartir en `public/images/social/`.

Las muestras usan ilustraciones originales, admiten teclado y respetan la preferencia de movimiento reducido. La música se activa a petición. La tarjeta del ramo se genera en el navegador.

## Lo que muestran los proyectos de Rosemberg-Diaz

| Proyecto revisado | Patrón aplicable |
| --- | --- |
| [Invitación de aniversario](https://rosemberg-diaz.github.io/invitacion-aniversario/) | Una apertura deliberada prepara al invitado para lo que viene. La cena y la cuenta regresiva son el centro de la invitación. |
| [Invitación de grado](https://rosemberg-diaz.github.io/invitacion_grado_nico/) | La apertura con música opcional convive con un recorrido práctico de lugar, agenda, galería y confirmación. |
| [Cena de aniversario](https://rosemberg-diaz.github.io/invitacion_aniversario_web/) | La familia y el encuentro estructuran la historia. El mismo contexto admite un tratamiento distinto. |
| [Mesiversario](https://rosemberg-diaz.github.io/mesiversario/) | Un recorrido por mensajes, detalles y una carta que se abre por páginas convierte el acto de explorar en el regalo. |
| [gitf](https://github.com/Rosemberg-Diaz/gitf) | El código público contiene un cuestionario, un mensaje desbloqueable y una sorpresa para raspar. Su URL de Pages devolvió 404 cuando se revisó, por lo que el hallazgo procede del repositorio. |

De esas referencias se tomó la idea de descubrir recuerdos poco a poco hasta llegar a una sorpresa. Los nombres, mensajes, preguntas e ilustraciones de las muestras se crearon para Preludia.

## Cómo decidir si la línea merece crecer

Los regalos de autoservicio tienen alternativas económicas. MiMomento anunciaba **US$2,99** y DAVFOOR una oferta de **$30.000 COP** que incluye un QR y placa física en Colombia. Momenti mostraba experiencias de **$59.000 COP** en su página de QR. Las ofertas tienen alcances diferentes y sus precios pueden variar. [MiMomento](https://www.mimomento.app/es) · [DAVFOOR](https://www.davfoorlegend.com/regalo-qr) · [Momenti](https://www.momenti.vip/QR)

Con un pedido de $39.000 COP, una hora de trabajo total deja $39.000 brutos por hora. Dos horas bajan esa cifra a $19.500 antes de costos. Registrar el tiempo de conversación, diseño, desarrollo, pruebas, publicación, cambios y soporte. Si la mediana de los primeros cinco regalos supera 90 minutos, revisar el alcance o probar un precio de $49.000 COP. Se trata de una hipótesis comercial que debe medirse.

Para comparar regalos e invitaciones, medir los primeros cinco pedidos pagados de cada línea. Registrar tiempo de producción, cambios, costo de adquisición y contribución por hora. Anotar qué muestras inspiraron los encargos permitirá decidir qué experiencias conviene ampliar.
