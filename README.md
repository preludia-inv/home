# Preludia

**Todo gran momento tiene un comienzo.** Invitaciones web y regalos digitales personalizados.

Este repositorio es el **Home oficial de Preludia**. El portafolio reúne 26 invitaciones ficticias (10 bodas, 10 quince años, 2 grados, 2 aniversarios y 2 reuniones) y 3 regalos interactivos. WhatsApp es el contacto inicial. El formulario detallado es opcional para invitaciones.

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
.github/workflows/      Validación y GitHub Pages
premium/                Portal de eventos desplegado aparte en Cloudflare
```

El Home usa anclas. Cada demo también tiene una página estática, por ejemplo `/home/demos/orbita/`, con metadatos y portada propios para compartir. Los enlaces anteriores como `/home/#demo-jardin` siguen abriendo la vista de portafolio. Cada recorrido conserva su navegación y ofrece un acceso directo a fecha, mapa, calendario, programa con horas y vista previa de confirmación por WhatsApp. Cuando hay varias sedes, la demo muestra el horario y acceso de cada una. Las respuestas de prueba quedan en pantalla y los mapas abren lugares de referencia.

La [dirección fotográfica de las demos](docs/fotografia-demos.md) identifica el origen de las imágenes ficticias. Las 26 pistas instrumentales son originales y se reproducen a petición. Los [escenarios de capacidad de Premium](docs/premium.md) documentan el alcance de la oferta y el tiempo que requiere cada pedido. Las páginas y el sitemap se generan desde los catálogos de `src/demos.ts` y `src/gifts.ts`. Los precios se centralizan en `src/pricing.ts`.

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
npm run preview
```

Las pruebas de navegador compilan dos sitios aislados: raíz sin número y `/home/` con número sintético interceptado (ningún mensaje se envía). Comprueban 320, 390, 768 y 1440 px, assets, HTML inicial, navegación, modal/foco, planes, validación de fecha y envío. Nunca se despliega la configuración de prueba. El build publicable vive exclusivamente en `dist/`.

## Configuración y WhatsApp

| Variable pública          | Uso                                                                                                                                      |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `VITE_WHATSAPP_NUMBER`    | Número comercial internacional, solo dígitos: indicativo + número, sin `+`, espacios ni cero inicial. Obligatorio para recibir clientes. |
| `VITE_BASE_PATH`          | `/` local o dominio propio; `/home/` en este repositorio de Pages.                                                                       |
| `VITE_SITE_URL`           | URL HTTPS completa publicada, con subruta y `/` final. Canonical, Open Graph, robots y sitemap.                                          |
| `VITE_PREMIUM_PORTAL_URL` | URL HTTPS pública del portal. Comparte los pases de cada evento por un canal privado.                                                   |

`src/config.ts` lee estas variables una vez; no duplicar el número en componentes. Se integran durante el build: cualquier cambio requiere recompilar/desplegar. **Son públicas y no pueden contener secretos.**

El cliente completa evento, nombres, fecha, plan, contacto, brief y referencias opcionales. Se valida antes de abrir `wa.me` con el mensaje codificado hacia **+57 313 607 1110**. El usuario debe pulsar **Enviar dentro de WhatsApp**: la web no puede verificar la entrega. Un diálogo conserva el texto, permite copiarlo y ofrece un enlace alternativo si la ventana se bloqueó. El formulario permanece en memoria hasta recargar; no hay persistencia local ni base de datos.

Fotografías y música se coordinan después por WhatsApp. Evitamos subir archivos y pagar almacenamiento en esta etapa. Los nombres de los conceptos son ficticios; no hay testimonios ni eventos reales.

## Planes y futuras invitaciones

- **Esencial — $49.000 COP:** diseño personalizado, enlace general, fotos/música, cuenta regresiva, mapas, detalles del evento, animaciones suaves y confirmación por WhatsApp al anfitrión. Hasta **2 rondas** de cambios agrupados.
- **Premium — $99.000 COP:** todo Esencial, dirección visual y narrativa a medida, una interacción especial acordada, portada para compartir, QR del enlace general e itinerario con mapas por sede cuando aplica. Hasta **3 rondas**.

El piloto Premium añade pases familiares, cupos, mesas, panel, registro de ingreso y álbum moderado. Disponibilidad, plazo y alcance se acuerdan antes del pedido. El portafolio público conserva su simulación con datos ficticios. “Acceso anfitriones” enlaza el portal independiente cuando se configura su URL.

El futuro `preludia-invitation-starter` reunirá utilidades en otro repositorio. Cada invitación tendrá libertad de estructura, layout, tipografía, animación y experiencia, sin renderer obligatorio.

El [manual de operación de Premium](docs/portal-premium.md) describe el backend, la activación, la atención el día del evento y la política de fotos. El operador crea un evento y entrega el acceso del anfitrión por un canal privado. Cada invitación personalizada puede enlazar al portal, y cada pase individual se distribuye directamente a su familia.

## GitHub Pages

1. Subir el proyecto a `main` en `preludia-inv/home`.
2. En **Settings → Pages → Source**, elegir **GitHub Actions**.
3. En **Settings → Secrets and variables → Actions → Variables**, configurar `VITE_WHATSAPP_NUMBER` con el contacto comercial real.
4. El workflow deduce `/home/` y `https://preludia-inv.github.io/home/`. Para otro destino, definir `VITE_BASE_PATH` y `VITE_SITE_URL` juntas.
5. Push a `main` o ejecutar **Validate and deploy Preludia**. Pull requests solo validan, nunca publican.

El workflow ejecuta lint, TypeScript, tests unitarios, navegador, build y publicación de `dist/`. Para dominio propio, configurar el dominio en Pages, verificar DNS y usar base `/` + URL canónica real. Repositorios `usuario.github.io` también deben configurar explícitamente base `/` y URL raíz. Las demos profundas tienen su propio `index.html` y no necesitan un fallback de rutas. Fuentes, imágenes, scripts, favicon y metadatos respetan la subruta.

Referencia: [deploy estático de Vite](https://vite.dev/guide/static-deploy#github-pages).

## Costos y condiciones de hosting

El proyecto no requiere servicios de pago: dependencias libres, almacenamiento en Git, build estático y enlace de WhatsApp, sin API de WhatsApp, uploads, base de datos ni correo automático del Home. GitHub Free permite Pages en repositorios públicos; Actions tiene condiciones y cuotas según visibilidad/plan. Un dominio propio es opcional y normalmente tiene costo anual.

**Revisar antes del lanzamiento comercial:** [las limitaciones de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) prohíben usarlo como hosting gratuito para operar un negocio online o sitios principalmente dirigidos a facilitar transacciones comerciales. Este Home promociona planes y capta solicitudes; la compatibilidad técnica con Pages no implica permiso de uso comercial. Evaluar esos términos antes de publicarlo para clientes. El mismo `dist/` puede publicarse en otro hosting estático compatible con uso comercial, sin cambiar la aplicación (ajustando base y URL).

Límites publicados de Pages: sitio de hasta 1 GB, ancho de banda blando de 100 GB/mes y despliegues con límite de 10 minutos. El portal privado usa Workers y D1 con cuotas gratuitas y límites propios. Consulta el manual antes de activar eventos reales.

## Antes de recibir clientes

- Configurar WhatsApp real y verificar un envío manual desde teléfono.
- Resolver destino de hosting y sus condiciones comerciales; publicar y verificar la URL final, canonical y preview al compartir.
- Confirmar condiciones de entrega/publicación y disponibilidad de funciones Premium antes de aceptar pedidos.
- Sustituir o ampliar conceptos con trabajos autorizados cuando existan.

Roadmap: validar Home y briefs → crear invitaciones en repos independientes → construir utilidades comunes → integrar RSVP y Premium aislado por evento → evaluar automatización y pagos. Sin checkout, generador, editor visual ni CRM en esta versión.

Foto conceptual de boda: [archivo fuente de Unsplash](https://images.unsplash.com/photo-1519741497674-611481863552). Las fuentes incluyen sus licencias OFL en sus paquetes npm.
