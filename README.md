# Landing page de VESTIA

Landing page adaptable hecha con Angular. Presenta el sistema y ofrece los instaladores para Windows que figuran en `public/product-types.json`.

## Ejecutar en esta computadora

Desde esta carpeta, ejecutá `npm install` la primera vez y después `npm start`. Angular mostrará la dirección local para abrirla en el navegador.

## Actualizar las descargas

Copiá cada nuevo instalador a `public/downloads/` y agregá su versión, nombre, tamaño y ruta dentro de `releases` en `public/product-types.json`. Marcá una sola versión por rubro como `"latest": true` para destacarla como recomendada. Para sumar otro rubro, agregá un elemento con su identificador, nombre, descripción y catálogo de versiones. Si todavía no está disponible, dejá `"available": false` y una lista `releases` vacía. Al compilar, Angular incluye esos archivos en el sitio.

## Compilar para publicar

Ejecutá `npm run build`. El sitio listo queda en `dist/landing-page/browser`. Publicá el contenido completo de esa carpeta en un hosting de archivos estáticos; las versiones del instalador y el catálogo JSON se sirven desde ahí.
