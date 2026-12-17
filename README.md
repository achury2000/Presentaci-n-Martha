# Tecnoparque Nodo Medellín · SENA — campus 3D isométrico interactivo

Presentación web en 3D (three.js, sin build ni dependencias de servidor) construida a partir del
contenido real de `Presentación_Tecnoparque_Nodo_Medellín_2026._ultima.pptx`.

Es la segunda versión de este portafolio: la primera usaba el mismo lenguaje "universo espacial"
(hub + anillo de planetas) de los portafolios de JJC Technologies y UST, y se pidió explícitamente
algo **visualmente distinto** a ese estilo. Este rediseño cambia por completo el lenguaje visual —
ya no hay espacio, estrellas ni planetas — por un **campus 3D isométrico de cámara ortográfica**:
una plaza central con un edificio de 4 alas (SENNOVA) rodeada de 8 pabellones (uno por línea
tecnológica, cada uno con una arquitectura y animación propia), conectados por caminos, con un
sendero que lleva al proceso de acompañamiento, la ruta del proyecto, un jardín de beneficios y una
puerta de cierre. La cámara no "vuela" por el espacio: se desplaza y hace zoom sobre el campus,
como en un videojuego de gestión de ciudades.

## Cómo abrirla
Abre `index.html` con doble clic (o arrástralo a Chrome/Edge/Firefox). No necesita servidor ni
internet: todo —three.js, fuentes, estilos— está empaquetado localmente.

## Estructura (18 diapositivas)
0. Portada — vista general del campus (plaza + los 8 pabellones) y cifras clave.
1. SENNOVA · Líneas programáticas (las 4 alas del edificio central).
2. Qué es Tecnoparque.
3. Grupo de valor y Talentos.
4. Opciones de etapa productiva.
5. Catálogo de las 8 líneas tecnológicas (vista aérea de todos los pabellones).
6–13. Una diapositiva por línea tecnológica / pabellón (ver abajo qué trae cada una).
14. Proceso de acompañamiento (6 paradas a lo largo del camino).
15. Ruta del proyecto (escalera de 4 fases: Inicio → Planeación → Ejecución → Cierre).
16. Beneficios (jardín con 6 tótems).
17. Contacto / cierre (puerta de salida del campus).

## Controles
→ / ← avanzar/retroceder · `1`–`8` elegir sublínea (en una diapositiva de línea) · `O` vista
general · `N` notas del orador · `F` pantalla completa · `P` recorrido automático · `#5` en la URL
salta directo a la diapositiva 5. Soporta swipe en móvil.

## Qué contenido viene literal del PPTX y qué es elaboración propia
- **Literal del PPTX** (texto extraído directamente): las 4 líneas programáticas de SENNOVA, la
  descripción de Tecnoparque, el grupo de valor, las 4 opciones de etapa productiva, las 8
  descripciones de líneas tecnológicas (diapositiva 7), el proceso de acompañamiento (6 pasos),
  la ruta del proyecto (4 fases con duraciones), los 6 beneficios y los datos de contacto.
- **Sublíneas detalladas** (lista de "qué incluye cada sublínea"): el PPTX solo trae ese nivel de
  detalle para 4 de las 8 líneas — *Diseño de Productos*, *Producción y Transformación*,
  *Materiales y Biotecnología* y *TIC's e Inteligencia Artificial* (ver diapositivas 9–12 del
  original). Las otras 4 líneas (*Usuario/Comercialización y Logística*, *SENA se Transforma*,
  *Sociedad/Cultura y Pedagogía*, *Economía Popular y Campesina*) solo tenían la descripción
  general de la diapositiva 7, así que sus diapositivas (10, 11, 13, 14) muestran únicamente esa
  descripción, sin inventar una lista de sublíneas que no estaba en el original.
- La sublínea "Materiales y Biotecnología" venía como una imagen incrustada (no texto
  seleccionable) en el PPTX original; se transcribió visualmente a texto real y editable.
- La agrupación de "Producción y Transformación" en 4 sublíneas (Automatización e instrumentación,
  Diseño electrónico, Telemática, Gestión de la energía) es una simplificación propia de un
  listado del PPTX que venía mezclado/desordenado en el texto extraído; el contenido (los ítems)
  es el mismo, solo se reorganizó para que se lea con claridad.
- Los 8 colores de los pabellones y los 4 del edificio central se eligieron para que combinen con
  la paleta institucional real extraída del PPTX (verde SENA `#00AD00`, además de `#225D2A`,
  `#503679`, `#39C1D6`, `#07A19E`, `#D2572D`, `#932A2A`), no son literales del documento porque el
  PPTX no asigna un color fijo por línea.
- La arquitectura de los 8 pabellones (taller con impresora 3D para Diseño de Productos, fábrica
  con chimeneas para Producción y Transformación, invernadero con ADN para Biotecnología, centro
  de datos para TIC's/IA, bodega con muelle de carga para Logística, torre con anillo giratorio
  para SENA se Transforma, auditorio para Sociedad y Cultura, granero con cultivo para Economía
  Popular) es una interpretación visual propia de cada línea, pensada para que cada edificio se
  reconozca de un vistazo.

## Edición rápida
- **Contenido**: todo el texto vive en `js/data.js` (`window.TP`), con comentarios en español.
- **Colores / nombres / número de sublíneas por línea**: arrays `LC`, `LS`, `SC` al inicio de
  `js/world.js` (deben coincidir en orden con `js/deck.js`, que tiene copias de `LC`/`LS` para la
  interfaz 2D).
- **Disposición del campus** (radio del anillo de pabellones, largo del camino): constantes `PR`,
  `Z0`, `WP`, `RUTA_P`, `BEN_P`, `GATE_P` al inicio de `js/world.js`.
- **Cámaras**: array `POSES` en `js/deck.js` (cada diapositiva tiene un punto `look` que mira la
  cámara y un `zoom`), en el mismo orden que las diapositivas.
- **Estilos**: `css/style.css` (variables de color en `:root`).

## Limitaciones honestas
- Se probó en un navegador headless con renderizado por software (sin GPU real ni proyector a la
  mano en este entorno), así que vale la pena confirmar una vez en tu equipo que las animaciones
  se vean fluidas con aceleración de hardware real.
- No se incrustaron las fotos reales del PPTX (por ejemplo la foto del laboratorio) como
  pantallas dentro de algún edificio —como sí se hizo con capturas del PPTX en el portafolio de
  UST—; si quieres esa misma técnica aquí, dímelo y la agrego.
- La cámara es ortográfica (isométrica) y mantiene un único ángulo fijo durante toda la
  presentación: solo se desplaza y hace zoom entre puntos del campus, a propósito, para que se
  sienta como un mapa/plano y no como el "universo" de las entregas anteriores.
