# Graphics · Retomar desde Windows

**Referencia histórica previa a la integración de fotos** · `graphics-4q8a` en Beans, integrar las fotos en la galería. Estado de referencia del código: `ab6abe9`. La integración de los dos historiales terminó y se publicó en main. La rama local de respaldo era `backup/local-original`.

La tarea de galería está implementada. La biblioteca genera nueve recursos y valida las fichas contra su esquema, los originales y sus sumas de comprobación. La propuesta y los resultados de seis recursos que figuran debajo documentan el punto de partida. Para el trabajo pendiente, consulta ROADMAP.md.

## Inicio de sesión

La carpeta local es `C:\Users\fredy\workspace\CyberPapayas\graphics`. Las instrucciones vigentes están en [AGENTS.md](AGENTS.md) y los requisitos de Node, Beans y el clon hermano de brand en [README.md](README.md).

```powershell
git status --short --branch
beans list -s in-progress
beans show graphics-4q8a
npm.cmd run validate
Start-Process .\dist\library\index.html
```

La última ejecución en Windows pasó dos pruebas y generó 6 recursos, 18 SVG, 18 PNG y cero avisos. Esa validación cubre la biblioteca gráfica existente. Los JPEG aún no aparecen. El laboratorio de ondas tiene una salida separada en `dist/lab/`.

## Propuesta de integración

1. [scripts/build.mjs](scripts/build.mjs) lee [catalog.json](catalog.json) con cinco recetas de ondas y un SVG manual. El validador de originales acepta nombres simples SVG/PNG y el adaptador [scripts/brand.mjs](scripts/brand.mjs) exige PNG 3:2. Una rama de lectura para fotos permitiría conservar esas reglas y los formatos originales.
2. Cada JPEG tiene un JSON del mismo nombre en `assets/photography/<categoría>/`. La ficha es la fuente de metadatos. El build puede descubrirlas y generar el índice en dist sin duplicar entradas a mano. Validaciones propuestas: esquema, IDs únicos globales, archivo vecino, dimensiones y SHA-256. La asociación de VS Code por sí sola no ejecuta estas comprobaciones en CI.
3. [gallery.html](gallery.html) recibe el catálogo incrustado. Para conservar el uso desde file://, el build puede copiar una sola vez cada JPEG y generar rutas relativas. El cambio de modo afecta al soporte. Las tres fichas sugieren un panel externo para el texto. Conviene revisar la orientación del IBM antes de usarlo en una portada.
4. La interfaz usa status=review y las fichas usan rights.editorialStatus=pending. Propuesta: mostrar pending como review, excluir blocked y reservar approved para decisiones humanas explícitas. La licencia y la aprobación de diseño se revisan por separado.

| Original | Autor | Licencia |
| --- | --- | --- |
| [Fibra óptica](assets/photography/telecommunications/fiber-optical-cable.json) | Bquast | CC0 1.0 |
| [Osciloscopio](assets/photography/instrumentation/tektronix-tds-3052.json) | Constant314 | CC0 1.0 |
| [IBM System/360](assets/photography/computing/ibm-system-360.json) | Erik Pitti | CC BY 2.0 |

## Criterios de aceptación propuestos

La biblioteca se abre sin servidor con nueve recursos. Buscar «señales» encuentra la fibra y el osciloscopio. Los créditos y enlaces se pueden consultar. El filtro de aprobados excluye las tres fotos pendientes. Si falla una ficha se conserva la última galería válida. Las pruebas de [test/library.test.mjs](test/library.test.mjs) siguen pasando. Revisión visual en móvil y escritorio para light, dark y papaya.

## Después de la galería

El [roadmap](ROADMAP.md) recoge la curaduría y el piloto de MiniSearch. La búsqueda se haría sobre metadatos, sin reconocimiento visual por consulta. El score textual ordena candidatos y no equivale a un porcentaje de afinidad visual. La integración con production sigue pendiente. Su contrato image requiere source, crop y credit. La URL de procedencia de la ficha es distinta de la ruta del recurso que debe resolver el renderizador. El punto focal sugerido está en composition.focalPoint, con coordenadas normalizadas.
