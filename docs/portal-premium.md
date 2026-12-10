# Portal privado de Preludia Premium

El Home y el portafolio se compilan para GitHub Pages. El portal se despliega por separado en Cloudflare Workers, que sirve su interfaz y API del mismo origen. D1 guarda los eventos, cupos, respuestas, mesas, ingresos y fotos. La cuenta de Cloudflare y sus credenciales se administran fuera del repositorio.

## Operación del piloto

1. Acuerda con el anfitrión la fecha de cierre y la fecha de borrado. Identifica al responsable de los datos y el canal para solicitar correcciones, revocar autorizaciones o pedir el retiro de una foto. Aplica la autorización que corresponda a las fotos de menores. [Orientación de la SIC](https://sedeelectronica.sic.gov.co/sites/default/files/normativa/Concepto_15-120296.pdf)
2. Crea el evento con el operador. Guarda o envía al anfitrión el enlace que genera en privado. El fragmento que sigue al símbolo `#` es su llave. Debe conservarlo para entrar de nuevo tras cerrar la sesión.
3. El anfitrión crea las familias con su cupo y mesa, y comparte cada pase de forma individual. Puede reemplazar un pase extraviado. Los cupos se validan en el servidor y las confirmaciones se pueden cambiar hasta registrar el ingreso.
4. El día del evento, el anfitrión abre el panel y busca a la familia para registrar la entrada del grupo confirmado. El piloto requiere conexión y usa registro manual. Conserva una lista de respaldo bajo custodia del responsable para continuar si falla la red.
5. Las familias suben fotos desde su pase. El navegador las comprime a WebP en un máximo de 256 KiB y las envía a moderación. Cada familia puede subir hasta 12, con un máximo de 160 por evento. El anfitrión puede aprobar, borrar o cerrar nuevas subidas. Las fotos aprobadas se ven desde los pases de ese evento.
6. El operador elimina el evento y sus datos en la fecha acordada. Las copias de recuperación de D1 Free expiran conforme al plazo de Time Travel. El alcance del piloto es de 10 eventos activos, hasta 200 familias por evento y 30 cupos por familia.

## Validación local

```sh
npm ci
npm run premium:build
npm run premium:db:local
npm run premium:event -- create --local ensayo "Evento de prueba"
npm run premium:dev
```

El comando de evento imprime un enlace de anfitrión local. El identificador solo admite letras minúsculas, números y guiones. Las pruebas `npm run premium:test` crean una base efímera, distinta de la utilizada al desarrollar o publicar.

## Despliegue en Workers Free

1. Usa `npx wrangler whoami` para comprobar la cuenta. Verifica que Workers esté en Free en la sección de facturación y que tengas permisos de Worker y D1. Crea la base una vez con `npx wrangler d1 create preludia-premium`.
2. Ejecuta `npm run premium:deploy`. Localiza la base por nombre, aplica migraciones y publica su interfaz web. El comando genera `premium/wrangler.production.json` para futuros comandos administrativos.
3. Verifica que `/api/health` responda `{"ok":true}`. En el navegador abre la raíz del portal y comprueba el acceso con un evento ficticio. El subdominio `workers.dev` sirve para el piloto.
4. Para otro dominio, usa `VITE_PREMIUM_PORTAL_URL` con la URL HTTPS del portal y recompila el Home. Nunca pongas un pase en esa variable.

En PowerShell, configura `$env:PRELUDIA_PREMIUM_URL` con la URL del portal antes de crear o rotar accesos remotos. En otras terminales, exporta esa misma variable. Estos comandos imprimen enlaces privados al crear o rotar.

```sh
npm run premium:event -- create --remote id-evento "Nombre del evento"
npm run premium:event -- rotate --remote id-evento
npm run premium:event -- delete --remote id-evento id-evento
```

Las llaves se generan con 256 bits aleatorios, viajan por HTTPS en el encabezado de autorización y se guardan como hashes. Los pases conceden acceso a quien los tenga y se pueden revocar mediante rotación. Los datos y fotos están aislados por evento. La web no almacena fotos, datos de familias ni llaves en el build público. El navegador mantiene la llave temporalmente por pestaña para recargar el portal.

## Cuotas y disponibilidad

Una base Free admite hasta 500 MB. Diez álbumes de hasta 160 fotos de 256 KiB ocupan como máximo 400 MiB de archivos antes de metadatos y capacidad de recuperación. Workers Free incluye 100.000 invocaciones y D1 Free 5 millones de filas leídas y 100.000 escritas por día. Las cuotas de la cuenta se comparten con los otros proyectos. Al agotarlas se pueden rechazar operaciones. El piloto usa D1 y los archivos estáticos de Workers. [Workers](https://developers.cloudflare.com/workers/platform/pricing/) · [D1](https://developers.cloudflare.com/d1/platform/limits/) · [Precios de D1](https://developers.cloudflare.com/d1/platform/pricing/)

GitHub Pages aloja el portafolio estático. Sus términos limitan el uso para operar un negocio o un servicio comercial. El portal y los datos se publican en Cloudflare. [Límites de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
