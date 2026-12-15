# Alojamiento y dominio de Preludia

## Decisión

Conservar GitHub para el código, el historial y las revisiones. Usar la publicación de Pages para revisión del portafolio. Antes de impulsar ventas, trasladar el Home a un alojamiento que admita su finalidad comercial. Probar primero una dirección gratuita de Cloudflare Pages. Registrar el dominio cuando el nombre sea definitivo y antes de imprimir códigos QR o lanzar campañas.

El catálogo presenta precios y prepara solicitudes por WhatsApp. [GitHub limita el uso de Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) para operar negocios o facilitar transacciones comerciales. El hecho de que el pago ocurra fuera del sitio no garantiza que el Home esté cubierto. [Configurar un dominio en GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages) cambia la dirección y mantiene los términos del alojamiento.

## Costo y capacidad

El build de referencia ocupa unos 25,4 MB en 234 archivos y su archivo más grande pesa menos de 0,5 MB. Esa cifra corresponde al catálogo completo. Un visitante descarga solo los recursos de las páginas que abre y las imágenes que se van cargando.

[Cloudflare Pages Free](https://developers.cloudflare.com/pages/platform/limits/) ofrece 500 compilaciones mensuales, 20.000 archivos por sitio y un máximo de 25 MiB por archivo. Hay margen para estas 30 páginas estáticas. Verificar las [condiciones del servicio](https://www.cloudflare.com/terms/) al activar la cuenta. No recoger datos de pago en el Home. El portal Premium, el almacenamiento y las fotos de invitados tienen [límites y operación independientes](portal-premium.md).

Un dominio propio facilita recordar la dirección y permite cambiar de proveedor manteniendo las rutas que ya se compartieron. Tiene un costo recurrente de renovación que depende de la extensión y el registrador. Comparar renovación, impuestos y titularidad antes de comprar. Pagar por el nombre no mejora por sí solo la velocidad, la protección de datos ni la calidad de las imágenes.

## Cambio de proveedor

1. Conectar únicamente este repositorio en la [integración de GitHub con Cloudflare Pages](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/). Usar la rama `main`, Node 24, `npm run build` y el directorio de salida `dist`. Mantener las validaciones antes de promover un despliegue.
2. Usar `VITE_BASE_PATH=/` y definir `VITE_SITE_URL` con la URL HTTPS asignada, incluida la barra final. Configurar el contacto comercial de WhatsApp y, si está activo, el enlace público al portal. Todos los valores `VITE_*` son públicos.
3. Abrir el Home, un enlace directo de invitación y otro de regalo. Comprobar contacto, imágenes, audio, tarjeta social, URL canónica y sitemap. Acordar los permisos y la vigencia de publicación de cada encargo. Una URL pública se puede reenviar.
4. Al elegir y registrar el nombre, [vincular el dominio en el panel del proveedor](https://developers.cloudflare.com/pages/configuration/custom-domains/), verificar DNS y HTTPS, actualizar `VITE_SITE_URL` y reconstruir. Mantener las rutas individuales y redirigir las antiguas cuando sea posible. Actualizar manualmente los enlaces de redes sociales, mensajes y QR que no puedan redirigirse. Seguir la [guía de Google sobre cambios de URL](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes).
5. Tras validar la transición, separar la verificación de Actions del despliegue antiguo y retirar la duplicación pública. Mantener el portal Premium y los proyectos de clientes fuera del build del Home.
