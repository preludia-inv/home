# Alojamiento y dominio de Preludia

## Decisión

El [Home](https://preludia.pages.dev/), [Studio](https://preludia-studio.pages.dev/) y [Premium](https://preludia-premium.pages.dev/) usan tres proyectos de Cloudflare Pages con HTTPS. GitHub conserva el código. El Home sigue siendo estático. Los otros dos proyectos sirven sus interfaces y conectan únicamente `/api/*` al Worker correspondiente mediante [bindings de servicio](https://developers.cloudflare.com/pages/functions/bindings/#service-bindings). Se conservan las bases D1, los permisos y las credenciales. Los hostnames temporales de cada despliegue no pueden consultar los datos. No se usa Firebase para esta integración.

Las [condiciones de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) limitan su uso comercial. En el origen anterior solo se publican avisos de traslado, nunca el catálogo. No hay un segundo backend de pedidos.

## Presupuesto técnico

- El sitio ampliado ocupa unos 49 MB en disco. La visita inicial solo requiere parte del catálogo. Las portadas fuera de pantalla se cargan al desplazarse y la música se reproduce a petición.
- [Cloudflare Pages Free](https://developers.cloudflare.com/pages/platform/limits/) admite 20.000 archivos y 25 MiB por archivo. Las 500 compilaciones mensuales del servicio de builds son distintas de compilar con GitHub Actions y subir el resultado ya construido. Las [solicitudes estáticas son gratuitas e ilimitadas](https://developers.cloudflare.com/pages/functions/pricing/). Las funciones, Workers y D1 tienen sus propias cuotas. No habilitar funciones para servir este catálogo.
- [Firebase Hosting](https://firebase.google.com/docs/hosting/usage-quotas-pricing) incluye 10 GB almacenados y 10 GB de transferencia mensual por proyecto según su guía de cuotas. El almacenamiento incluye versiones retenidas. Con Spark, superar la transferencia puede suspender el sitio tras un periodo de gracia. En Blaze puede generar cobros. Como ejemplo, 2.000 visitas de 5 MB cada una suman 10 GB. El tráfico real depende de las páginas, la carga diferida y la caché.

## Operación

La rama de producción es `main`. La base es `/`. Configurar `VITE_PREMIUM_PORTAL_URL` para conservar el acceso al portal y confirmar el número comercial. Verificar la publicación abriendo el Home, `sitemap.xml`, una invitación, un regalo y una ruta inexistente. El archivo `404.html` evita que Cloudflare resuelva todos los enlaces rotos como si fueran el Home.

Se usa [Direct Upload con integración continua](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/). La sesión local de Wrangler no se copia a GitHub. En [Cloudflare](https://dash.cloudflare.com/profile/api-tokens), crear un token separado con permiso de edición de Pages para la cuenta de Preludia. Guardarlo únicamente en [Actions secrets](https://github.com/preludia-inv/home/settings/secrets/actions/new) como `CLOUDFLARE_API_TOKEN`. `CLOUDFLARE_ACCOUNT_ID` es una variable de Actions. El token puede editar otros proyectos de Pages de la misma cuenta. Rotarlo al cambiar de operador.

Para volver atrás, seleccionar una publicación anterior en el historial de producción del proyecto en Cloudflare Pages. Reconciliar después el código en GitHub y verificar los enlaces antiguos antes de cambiar su destino. Las redirecciones de GitHub son HTML con enlace manual y alternativa sin JavaScript. El script mantiene los parámetros y el fragmento al navegar.

## Dominio

La dirección gratuita actual sirve para validar el negocio. Las direcciones `web.app` y `firebaseapp.com` de [Firebase](https://firebase.google.com/docs/hosting) también son subdominios del proveedor y dependen de un identificador disponible. Ninguna de estas opciones da propiedad sobre un dominio independiente. Antes de imprimir piezas o QR permanentes conviene registrar un nombre propio con renovación previsible. Conectarlo primero en Cloudflare Pages, verificar DNS y HTTPS y actualizar la URL de producción en Vite, Actions, la página 404, el control de publicación y los enlaces antiguos. Mantener el subdominio anterior redirigiendo a la dirección definitiva.
