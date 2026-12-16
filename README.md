# Preludia

**Todo gran momento tiene un comienzo.** Invitaciones web y regalos digitales personalizados.

Este repositorio es el **Home oficial de Preludia**. El portafolio reúne 50 invitaciones ficticias (diez por categoría de bodas, quince años, grados, aniversarios y reuniones) y 10 regalos interactivos. WhatsApp es el contacto inicial. El formulario detallado es opcional para invitaciones.

Los regalos tienen sección propia en `#regalos`, páginas en `regalos/{id}/` y consulta directa con la referencia elegida. El precio de lanzamiento de $39.000 COP cubre una historia corta, una interacción a medida, una dedicatoria y una ronda de ajustes. Ver [decisión de producto](docs/regalos-digitales.md) y [estrategia de alojamiento y dominio](docs/alojamiento.md).

## Arquitectura

```text
Home estático → formulario / WhatsApp → brief → trabajo creativo interno
                                                   ↓
                                     repositorio independiente
                                                   ↓
                                       invitación personalizada
```

React 19 + TypeScript + Vite. HTML prerenderizado en build para SEO y carga inicial; React añade formulario, filtros y diálogos. CSS propio, fuentes WOFF2 y fotografías WebP locales generadas para el portafolio. Sin librerías de animación, servidor permanente, analytics ni cookies de seguimiento.

```text
src/App.tsx             Secciones de la landing
src/components/         Formulario, demos completas, diálogo accesible e iconos
src/config.ts           WhatsApp, enlace al portal y helper de assets
src/pricing.ts          Precios para los planes, el formulario y los metadatos
src/data.ts             Planes, eventos, FAQ y conceptos
src/lib/request.ts      Contrato del brief y mensaje de WhatsApp
src/styles.css          Identidad y responsive
scripts/                Prerender y servidores aislados de pruebas
tests/                  Unitarias y navegador
public/                 Fotografía, favicon y tarjeta social
.github/workflows/      Validación, Cloudflare Pages y enlaces antiguos
premium/                Portal de eventos desplegado aparte en Cloudflare
```

El Home usa anclas. Cada demo también tiene una página estática, por ejemplo `/demos/orbita/`, con metadatos y portada propios para compartir. Los enlaces anteriores como `/home/#demo-jardin` siguen abriendo la vista de portafolio. Cada recorrido conserva su navegación y ofrece un acceso directo a fecha, mapa, calendario, programa con horas y vista previa de confirmación por WhatsApp. Cuando hay varias sedes, la demo muestra el horario y acceso de cada una. Las respuestas de prueba quedan en pantalla y los mapas abren lugares de referencia.

La [dirección fotográfica de las demos](docs/fotografia-demos.md) identifica el origen de las imágenes ficticias. Las 50 pistas instrumentales son originales y se reproducen a petición. Los [escenarios de capacidad de Premium](docs/premium.md) documentan el alcance de la oferta y el tiempo que requiere cada pedido. Las páginas y el sitemap se generan desde los catálogos de `src/demos.ts` y `src/gifts.ts`. Los precios se centralizan en `src/pricing.ts`.

## Desarrollo y validación

Node.js 22.12+ (CI utiliza 24), npm.

```sh
npm ci
cp .env.example .env
npm run dev
```

En PowerShell, `Copy-Item .env.example .env`. Abrir la URL que muestra Vite.

```sh
npm run lint
npm run typecheck
npm test
npx playwright install chromium
npm run test:e2e
npm run build
npm run check:pages
npm run preview
```

Las pruebas de navegador compilan dos sitios aislados: raíz sin número y `/home/` con número sintético interceptado (ningún mensaje se envía). Comprueban 320, 390, 768 y 1440 px, assets, HTML inicial, navegación, modal/foco, planes, validación de fecha y envío. Nunca se despliega la configuración de prueba. El build publicable vive exclusivamente en `dist/`.

## Configuración y WhatsApp

| Variable pública          | Uso                                                                                                                                      |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `VITE_WHATSAPP_NUMBER`    | Número comercial internacional, solo dígitos: indicativo + número, sin `+`, espacios ni cero inicial. Obligatorio para recibir clientes. |
| `VITE_BASE_PATH`          | `/` en Cloudflare Pages. También se prueba `/home/` en local.                                                                       |
| `VITE_SITE_URL`           | URL HTTPS completa publicada, con subruta y `/` final. Canonical, Open Graph, robots y sitemap.                                          |
| `VITE_PREMIUM_PORTAL_URL` | `https://preludia-premium.pages.dev/` en producción. Dejar vacía para ocultar el acceso. |

`src/config.ts` lee estas variables una vez; no duplicar el número en componentes. Se integran durante el build: cualquier cambio requiere recompilar/desplegar. **Son públicas y no pueden contener secretos.**

El cliente completa evento, nombres, fecha, plan, contacto, brief y referencias opcionales. Se valida antes de abrir `wa.me` con el mensaje codificado hacia **+57 313 607 1110**. El usuario debe pulsar **Enviar dentro de WhatsApp**: la web no puede verificar la entrega. Un diálogo conserva el texto, permite copiarlo y ofrece un enlace alternativo si la ventana se bloqueó. El formulario permanece en memoria hasta recargar; no hay persistencia local ni base de datos.

## Acceso a Preludia Studio

[Studio](https://preludia-studio.pages.dev/) y [Premium](https://preludia-premium.pages.dev/) tienen dominios propios de Pages. Si el navegador cierra una dirección anterior, pega el enlace original en el portal correspondiente. El Home acepta accesos de cliente, Studio separa los accesos de cliente y de equipo, y Premium admite pases completos de anfitrión o familia. El cambio de dominio conserva las claves vigentes.

[Acceso de clientes](https://preludia.pages.dev/#studio) para invitaciones y regalos. El enlace privado del mensaje de WhatsApp abre el proyecto sin escribir un código. El formulario de respaldo acepta el código o el enlace completo de cliente, valida el formato en memoria y dirige al origen fijo de Studio en `src/config.ts`. El código viaja en el fragmento que Studio retira al abrir. El Home no guarda pedidos, fotos ni credenciales. Los pases familiares y de anfitrión pertenecen a Premium.

En el [panel independiente de Studio](https://github.com/preludia-inv/studio) usa **Preparar acceso** y **Copiar mensaje para el cliente**. Comparte ese mensaje por WhatsApp en privado. Tras comprobar el abono, busca la reserva en **Pago pendiente** y pulsa **Confirmar pago** y **Activar acceso**. El cliente puede esperar en la página o volver con el mismo enlace. La reserva vence a las 72 horas. Para pagos ya verificados se mantiene **Nuevo pedido**. El cobro y la verificación son externos, sin pasarela integrada.

El cliente reúne sus fotos y respuestas en Studio. Los ejemplos del Home son ficticios. Nunca compartas el enlace de edición como si fuera la invitación o el regalo definitivo.

## Planes y futuras invitaciones

- **Esencial — $49.000 COP:** diseño personalizado, enlace general, fotos/música, cuenta regresiva, mapas, detalles del evento, animaciones suaves y confirmación por WhatsApp al anfitrión. Hasta **2 rondas** de cambios agrupados.
- **Premium — $99.000 COP:** todo Esencial, dirección visual y narrativa a medida, una interacción especial acordada, portada para compartir, QR del enlace general e itinerario con mapas por sede cuando aplica. Hasta **3 rondas**.

El piloto Premium añade pases familiares, cupos, mesas, panel, registro de ingreso y álbum moderado. Disponibilidad, plazo y alcance se acuerdan antes del pedido. El portafolio público conserva su simulación con datos ficticios. “Acceso anfitriones” enlaza el portal independiente cuando se configura su URL.

## Invitaciones y regalos de clientes

Cada entrega tiene su propio repositorio privado en GitHub y su propio proyecto en Cloudflare Pages. La [base técnica privada](https://github.com/preludia-inv/preludia-invitation-starter) comparte las comprobaciones de publicación. El diseño, el recorrido y las interacciones se definen en cada proyecto.

Desde la copia de confianza de esa base en el equipo configurado, ejecuta `node scripts/entrega.mjs crear invitacion` o `node scripts/entrega.mjs crear regalo`. La herramienta revisa el cupo, crea y clona el repositorio privado, autoriza solo esa entrega para Cloudflare y comprueba la primera publicación. Si el proceso se interrumpe, usa `node scripts/entrega.mjs reanudar REPO` con el identificador original. Cada cambio en `main` se publica automáticamente y `verificar REPO` contrasta la URL de producción con el commit actual.

Los sitios publicados son públicos, incluso con un repositorio privado y `noindex`. Revisa el consentimiento, los archivos, los metadatos y la vigencia antes de entregar. Mantén originales, datos de gestión y pases de Premium fuera de Git y del sitio. Los proyectos comparten los [límites de Pages Free](https://developers.cloudflare.com/pages/platform/limits/). El Home conserva su flujo de despliegue independiente.

El [manual de operación de Premium](docs/portal-premium.md) describe el backend, la activación, la atención el día del evento y la política de fotos. El operador crea un evento y entrega el acceso del anfitrión por un canal privado. Cada invitación personalizada puede enlazar al portal, y cada pase individual se distribuye directamente a su familia.

## Publicación

El código vive en [GitHub](https://github.com/preludia-inv/home). El Home y las demos se publican en [Cloudflare Pages](https://preludia.pages.dev/) con Direct Upload. Los enlaces compartidos antes de la migración siguen funcionando mediante HTML de redirección en GitHub Pages.

- En `main`, Actions valida el código y guarda el artefacto `preludia-static`. Para publicar automáticamente se requiere la variable `CLOUDFLARE_ACCOUNT_ID` y el secreto `CLOUDFLARE_API_TOKEN` con permiso Cloudflare Pages Edit para la cuenta. Los pull requests solo validan.
- Sin token, Actions informa que la publicación es manual. Con Wrangler autenticado, configurar las variables públicas anteriores, compilar con `npm run build` y publicar con `npm run deploy:cloudflare`. El comando comprueba rutas, portadas, número comercial y tamaño de los archivos antes de subirlos.
- El flujo publica únicamente `.legacy/` en GitHub Pages tras verificar el sitemap en Cloudflare. Los enlaces conservan la ruta, los parámetros y las anclas. Si se añadieron páginas y se desplegó a mano después del flujo, volver a ejecutarlo.
- [Cuotas, dominio y operación](docs/alojamiento.md). El portal Premium se despliega aparte y requiere su propia revisión antes de activar eventos reales.

Foto conceptual de boda de [Unsplash](https://images.unsplash.com/photo-1519741497674-611481863552). Las fuentes incluyen sus licencias OFL en los paquetes npm.
