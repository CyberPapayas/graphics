# CyberPapayas · Graphics

Biblioteca de recursos gráficos editoriales y laboratorio de ondas. Los originales
manuales viven en `assets/` y las recetas en `catalog.json`. `dist/` es desechable.
Las galerías se abren como archivos locales, sin servidor ni IA.

## Empezar

Node.js 22.12+ (probado con Node 24), npm y un clon de `CyberPapayas/brand`.
Por defecto, `brand/` y `graphics/` son carpetas hermanas. Si están separadas,
exporta su ruta absoluta con `export BRAND_DIR="/ruta/a/brand"`.
Ejecuta los comandos desde la raíz de `graphics` en Bash (en Windows, desde WSL).

```bash
# Desde graphics, solo si falta instalar las herramientas de brand:
npm --prefix "${BRAND_DIR:-../brand}" ci

# Desde graphics, instala el validador de fichas fotográficas:
npm ci

npm run build
```

Abre `dist/library/index.html` en el navegador. Si trabajas en la nube,
puedes descargar la carpeta `dist/library/` completa y abrirla localmente.

Para buscar, escribe `wifi`, `señal`, `ondas`, `manual` o un ID. Pulsa una imagen
para ampliarla y cambia de modo para ver el SVG o PNG correspondiente. Los enlaces
abren el archivo en otra pestaña para guardarlo con «Guardar como» o copiar su ruta.
El fondo de la galería simula el soporte: los trazos se exportan sobre transparencia.
El filtro **Aprobados** muestra únicamente decisiones humanas registradas.

Busca también por autor o sujeto fotográfico. Cada foto incluye el crédito
seleccionable, enlaces a la fuente y licencia, y el JPEG original en todos los modos.
El [catálogo de fuentes fotográficas](photo-sources.json) indica dónde buscar por tema,
qué licencias se pueden encontrar y cómo verificarlas en cada foto. Por ejemplo,
para buscar instrumentación bajo CC0 con Node.js:

```bash
node -e '
  const { sources } = require("./photo-sources.json");
  for (const source of sources) {
    if (source.licenses.includes("CC0-1.0") && source.topics.includes("instrumentación")) {
      console.log(source.name, source.searchUrl);
    }
  }'
```

Confirma el permiso de modificación en la ficha individual. Registra la página
en `source`, la descarga en `originalUrl`, la evidencia en `rights.evidence` y
la fecha en `rights.verifiedAt`. Revisa los derechos de terceros para el uso
previsto. Si el permiso queda pendiente, conserva solo la referencia. Documenta el
crédito y los cambios reales, y usa `rights.editorialStatus: pending` hasta la
revisión humana. [Ejemplo del IBM System/360](assets/photography/computing/ibm-system-360.json).

Para añadir una foto, guarda juntos el JPEG y su ficha del mismo nombre en
`assets/photography/<categoría>/`. El build comprueba el esquema, el ID,
el formato, las dimensiones y el SHA-256. Las fotos bloqueadas quedan fuera de la salida.

## Explorar y seleccionar

```bash
npm run explore -- 12
```

Abre `dist/lab/index.html` para comparar las propuestas.

`explore` genera de 1 a 500 propuestas por lote. Cada ejecución sustituye solo
`dist/lab/`. Ampliar la cantidad conserva las primeras recetas. Para conservar
una propuesta, abre **Ficha**, copia el objeto a `catalog.json` y asigna un ID
estable, un nombre y conceptos útiles. El estado inicial es `review`.
Después de revisar tamaño móvil, significado y encuadre en la pieza real, cambia
a `approved` solo con la aprobación del responsable de diseño. Repite `build`.

`waves` usa `lines` (2–64), `amplitude` y `spread` (unidades del SVG),
`cycles` (ciclos horizontales), `twist` (medias vueltas de la envolvente)
y `phase` (desfase en radianes). Cambia un parámetro por vez para comparar.
Los límites del generador son experimentales, no reglas de identidad.

## Incorporar un original manual

1. Guarda un archivo propio en `assets/`, por ejemplo `relevo.svg`. Usa el
   `viewBox` de supergráficos de `brand` (`0 0 720 480`), título accesible
   y `currentColor` en los atributos de tinta. Evita archivos vinculados.
2. Copia la entrada `relevo` de `catalog.json`. Cambia `id`, `title`,
   `concepts` y `source` (solo el nombre del archivo). No añadas `waves`.
3. Ejecuta `npm run build`. También se acepta PNG manual 3:2: se comprueba el
   formato y se copia sin alterar píxeles, tamaño ni tinta. En ese caso cambia
   solo el fondo de previsualización y el único archivo disponible es PNG.

## Qué se comprueba

`npm test` prueba la repetición, las dos entradas manuales y casos de error.
`npm run validate` requiere además Git y Beans; valida las tareas, ejecuta
las pruebas y reconstruye la biblioteca. Un error de generación o auditoría
detiene el proceso antes de reemplazar la galería anterior. Consulta
`warnings.json` en cada salida para los avisos de revisión.

`scripts/brand.mjs` es el único enlace de desarrollo con `brand` (probado con
0.5.3, base `803303d`). El paquete publicado de activos no contiene sus herramientas.
El adaptador reutiliza su resolución de tokens, su renderizador con Sharp y
`svg-audit` a 320 y 720 px por modo. Los SVG se rasterizan al ancho de feed
(1080 × 720 para un recurso 3:2). Los PNG originales no pasan por `svg-audit`.
Para comparar bytes usa las mismas versiones de Node, `brand`, Sharp y plataforma.

`brand` conserva la identidad y los supergráficos fundamentales; aquí se
exploran y seleccionan recursos editoriales. El sitio compone las portadas
4:5 y `production` captura el artículo. La revisión de un recurso aislado no
sustituye la revisión de esa composición.
