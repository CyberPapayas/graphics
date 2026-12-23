# Banco fotográfico de CyberPapayas

## Estado al 23 de diciembre de 2026

El merge `ab6abe9` reunió los dos historiales. [HANDOFF.md](HANDOFF.md) contiene el contexto para retomar en Windows.

- [x] Incorporar tres JPEG originales y sus fichas en [assets/photography](assets/photography). Las tres esperan revisión editorial.
- [x] Asociar el [esquema fotográfico](schemas/photograph.schema.json) en VS Code. Su primera versión admite CC0 1.0 y CC BY 2.0.

## Prioridad actual · Galería local (graphics-4q8a)

- [ ] Cargar las fichas durante el build y presentar 6 gráficos y 3 fotografías en la misma biblioteca local.
- [ ] Mostrar crédito, licencia, fuente y estado. Mantener las fotos pendientes fuera del filtro Aprobados.
- [ ] Probar archivos ausentes, IDs duplicados, fichas inválidas, búsqueda y apertura sin servidor. Revisar móvil y escritorio en los tres modos.

## Curaduría continua

- [ ] Revisar las tres fichas de [brand](https://github.com/CyberPapayas/brand/blob/main/assets/editorial/catalog.json) sin romper las rutas que consume el sitio. Empezar por [Parkes](https://commons.wikimedia.org/wiki/File:Parkes_Radio_Telescope.jpg) y revisar las dos fotos de Apolo 11 según las [pautas de NASA](https://www.nasa.gov/nasa-brand-center/images-and-media/).
- [ ] Curar una primera selección para artículos reales sobre privacidad, comunicaciones, autenticación y cuidados digitales. Incluir escenas cotidianas y tecnología en América Latina junto con archivo científico, instrumentación e infraestructura.
- [ ] Priorizar material propio con derechos claros, CC0, dominio público verificado para el uso previsto y CC BY. Buscar en Smithsonian Open Access, Wikimedia Commons y Openverse. Confirmar en la ficha original cada permiso antes de incorporar el archivo.
- [x] Registrar en las tres fichas JSON el ID, autor, título, fuente, licencia y versión, enlace y evidencia fechada, crédito, cambios, dimensiones, punto focal, espacio para texto, elementos visibles y conceptos ilustrativos. Distinguir hechos documentados de asociaciones temáticas.
- [ ] Registrar por separado permisos para archivo y redistribución, publicación sin cambios, adaptaciones y promoción. Revisar personas identificables, contexto y restricciones de terceros. Guardar solo la referencia si los derechos siguen pendientes.
- [ ] Conservar la fuente sin alterar cuando se permita y enlazar cada derivado con el original. Probar recortes 4:5 y 9:16, blanco y negro y titulares sin ocultar el foco. Registrar qué se modificó.

## Criterio editorial propuesto

Solo los usos aprobados entran en selección automática. Revisar NC según la finalidad concreta, SA según la licencia de la adaptación y ND antes de cualquier edición. No publicar adaptaciones ND sin permiso adicional. Una foto ilustrativa no acredita un incidente. Conservar crédito, fuente y condiciones en cada canal.

## Después · Evaluar la búsqueda e integrarla con production

- [x] Prueba exploratoria local con MiniSearch 7.3.0 sobre tres fichas de brand (Parkes y dos de Apolo 11), distintas del lote actual. Las etiquetas añadidas recuperaron «señales» y «supervisión». «Pegasus» quedó sin resultados. El ensayo no mide afinidad visual ni valida escalabilidad.
- [ ] Repetir con 100 fotografías distintas como meta de evaluación y consultas reales, incluidas búsquedas sin resultado válido. Medir relevancia de los cinco primeros resultados, latencia y cumplimiento de permisos.
- [ ] Si el piloto funciona, añadir search_photos y get_photo al [MCP editorial](https://github.com/CyberPapayas/production/blob/main/scripts/editorial-mcp.mjs). Filtrar por permisos antes de ordenar. Devolver solo fichas breves y resolver source, crop y credit para la pieza elegida. Evitar reconocimiento visual en cada búsqueda.
