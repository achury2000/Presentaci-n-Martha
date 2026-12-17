/* Tecnoparque Nodo Medellín · SENA — contenido extraído del PPTX
   window.TP.lines = las 8 líneas tecnológicas (anillo). "services" son las sublíneas
   (solo 4 de las 8 líneas traían ese detalle en el PPTX; las otras 4 solo tienen la
   descripción de la diapositiva 7, así que su "services" queda vacío). */
window.TP = {
 programaticas: [
  { n: 'Tecnoacademia', d: 'Desarrollo de competencias tecnológicas avanzadas en jóvenes de educación básica y media.' },
  { n: 'Servicios Tecnológicos', d: 'Soluciones y acceso a laboratorios con personal especializado para empresas.' },
  { n: 'Investigación SENNOVA', d: 'Investigación aplicada y transferencia de innovación al sector productivo.' },
  { n: 'Fomento & Modernización', d: 'Cofinanciación empresarial y actualización tecnológica de ambientes de formación.' }
 ],
 lines: [
  { n: 'Diseño de Productos',
    d: 'Incrementar la satisfacción del usuario mediante la optimización del diseño y la generación de soluciones innovadoras que resuelvan problemas y promuevan la creación de conocimiento.',
    r: 'Diseño de productos, desde lo conceptual hasta la fabricación de prototipos funcionales de herramientas, maquinaria y productos de consumo.',
    services: [
     { name: 'Diseño, Manufactura y Ensamble', items: ['Diseño de productos', 'Manufactura por impresión 3D', 'Manufactura sustractiva', 'Ingeniería inversa', 'Modelado tridimensional paramétrico', 'Integración diseño electrónico y diseño industrial'] },
     { name: 'Diseño Mecánico', items: ['Diseño de productos', 'Manufactura por impresión 3D', 'Manufactura sustractiva'] },
     { name: 'Bioingeniería', items: ['Diseño de dispositivos biomédicos', 'Manufactura por impresión 3D', 'Ingeniería inversa'] },
     { name: 'Ingeniería de Materiales', items: ['Aplicación de procesos de manufactura en nuevos materiales', 'Ensayos (pruebas) de nuevos materiales'] }
    ] },
  { n: 'Producción y Transformación',
    d: 'Promover la formación y desarrollo de capacidades que mejoren la competitividad de proyectos productivos, elevando el desempeño en la economía campesina, popular, circular y otras.',
    r: 'Diseño, desarrollo y validación de aplicaciones de control en las áreas de automatización, telecomunicaciones, internet de las cosas y energías alternativas, entre otras (Línea de Electrónica y Telecomunicaciones).',
    services: [
     { name: 'Automatización e Instrumentación', items: ['Robótica', 'Sistemas embebidos y su programación', 'Agroelectrónica', 'Pensamiento óptico y digital de imágenes'] },
     { name: 'Diseño Electrónico', items: ['Diseño de circuitos', 'Diseño de implementaciones (lote / por pedido)'] },
     { name: 'Telemática', items: ['Internet de las cosas (IoT)', 'Diseño de ecosistemas y programación de soluciones'] },
     { name: 'Gestión de la Energía', items: ['Análisis y diseño de sistemas de gestión energética', 'Fuentes alternativas de energía'] }
    ] },
  { n: 'Materiales y Biotecnología',
    d: 'Explorar y desarrollar nuevos materiales y biotecnologías para mejorar los procesos industriales y de producción, impulsando la innovación en este campo.',
    r: 'Aplicaciones tecnológicas que utilizan sistemas biológicos de organismos vivos o sus derivados, y materia a nanoescala, para el desarrollo de prototipos o nuevos productos (Línea de Biotecnología y Nanotecnología).',
    services: [
     { name: 'Biotecnología Industrial', items: ['Agroindustria no alimentaria', 'Alimentos', 'Cosmética', 'Escalado en biorreactor', 'Aprovechamiento de residuos agroindustriales', 'Microbiología industrial', 'Nutracéutica'] },
     { name: 'Biología Molecular', items: ['Bioinformática', 'Marcadores y pruebas moleculares'] },
     { name: 'Ciencias de Materiales', items: ['Nanotecnología y nanocompuestos', 'Formulación / diseño de materiales', 'Aprovechamiento de residuos para nuevos materiales', 'Biomateriales (materiales en medicina)'] },
     { name: 'Medio Ambiente', items: ['Proyectos ambientales aplicados'] },
     { name: 'Microbiología Agrícola y Pecuaria', items: ['Microbiología agrícola y pecuaria'] }
    ] },
  { n: "TIC's e Inteligencia Artificial",
    d: 'Impulsar la innovación y la eficiencia a través de la integración de inteligencia artificial y tecnologías de la información, mejorando la gestión de contenidos y automatizando procesos.',
    r: 'Desarrollo de aplicaciones web y móviles, inteligencia artificial, realidad aumentada, sistemas de información geográfica, seguridad informática y creación de entornos virtuales (Línea de Tecnologías Virtuales, de la Unidad de Servicios Tecnológicos · UST).',
    services: [
     { name: 'Ingeniería de Software', items: ['Desarrollo web', 'Aplicaciones móvil', 'Aplicaciones de escritorio'] },
     { name: 'Diseño y Desarrollo de Videojuegos', items: ['Videojuegos'] },
     { name: 'Realidad Virtual y Simulación', items: ['Desarrollo de realidad virtual', 'Simulación'] },
     { name: 'Inteligencia Artificial y Big Data', items: ['Inteligencia artificial', 'Big Data'] },
     { name: 'Realidad Aumentada', items: ['Desarrollo de realidad aumentada'] },
     { name: 'Animación Digital', items: ['Animación 2D', 'Animación 3D'] },
     { name: 'Contenidos Multimedia', items: ['Desarrollo de contenidos multimedia'] },
     { name: 'Geo Tecnologías', items: ['Desarrollo de aplicaciones con georreferenciación'] }
    ] },
  { n: 'Usuario, Comercialización y Logística',
    d: 'Desarrollo de tecnologías para optimizar el transporte, almacenamiento, suministro y distribución de productos, con el objetivo de reducir costos, mejorar la eficiencia y facilitar el acceso de productos globales a mercados nacionales e internacionales.',
    services: [] },
  { n: 'SENA se Transforma',
    d: 'Generación de proyectos y planes de acción de tipo social relacionados con procesos estratégicos, misionales y de soporte, que mantengan al SENA como una entidad competitiva, con desarrollo tecnológico y como referente nacional e internacional.',
    services: [] },
  { n: 'Sociedad, Cultura y Pedagogía',
    d: 'Promoción de saberes en torno a las dinámicas sociales, valores, prácticas culturales, prácticas formativas y relaciones humanas que configuran la sociedad; busca abordar problemas y oportunidades de la interacción humana, el patrimonio cultural, las identidades colectivas y los cambios sociales.',
    services: [] },
  { n: 'Economía Popular y Campesina',
    d: 'Reconoce y fortalece las dinámicas sociales e institucionales con las que las comunidades construyen conocimiento para resolver problemáticas de ordenamiento territorial, reforma agraria, catastro multipropósito, desarrollo territorial, economía campesina, popular y circular, soberanía alimentaria, convergencia urbana-rural y paz territorial ambiental y energética.',
    services: [] }
 ],
 valor: [
  { n: 'Empresas y Emprendedores', d: 'Pueden acceder al acompañamiento para proyectos de base tecnológica.' },
  { n: 'Aprendices e Instructores', d: 'Comunidad SENA que desarrolla proyectos como parte de su formación.' },
  { n: 'Grupos de Investigación', d: 'Internos y externos, que aportan procesos de investigación aplicada.' }
 ],
 etapas: ['Contrato de Aprendizaje', 'Proyecto Productivo', 'Pasantía', 'Proyecto Formativo'],
 proceso: [
  { n: 'Charla Informativa', d: 'Contextualización y descripción a los usuarios del portafolio de servicios de la Red Tecnoparque y del proceso de acompañamiento.' },
  { n: 'Registro y Postulación', d: 'Postulación de la idea a través del aplicativo en línea: creación del usuario y diligenciamiento del formulario de postulación.' },
  { n: 'Taller de Co-creación', d: 'Revisión de la tecnología requerida, viabilidad del producto, análisis del mercado y modelo de negocio.' },
  { n: 'Comité de Ideas', d: 'Sustentación de la idea por parte del potencial talento, describiendo recursos y requerimientos; el comité determina su aprobación o redireccionamiento.' },
  { n: 'Desarrollo del PBT', d: 'Desarrollo del Proyecto de Base Tecnológica en cuatro fases progresivas: inicio, planeación, ejecución y cierre.' },
  { n: 'Prototipos y Productos', d: 'El prototipo o producto precomercial, resultado del proyecto, podrá ser objeto de acompañamiento por el nodo para ser articulado.' }
 ],
 ruta: [
  { n: 'Inicio', dur: '15 días', d: 'Asignación del titular de la propiedad intelectual y los talentos.' },
  { n: 'Planeación', dur: '15 días', d: 'Elaboración del cronograma y del estado del arte.' },
  { n: 'Ejecución', dur: '—', d: 'Presentación de resultados principales.' },
  { n: 'Cierre', dur: '—', d: 'Finalización del proyecto o producto, de TRL 6 a TRL 7 u 8.' }
 ],
 beneficios: [
  'Acceso a laboratorios e infraestructura técnica y tecnológica de última generación.',
  'Asesoría de expertos con experiencia especializada.',
  'Disponibilidad de materiales para la fabricación de su proyecto.',
  'Acompañamiento y aporte de los requerimientos del SENA; no tiene costo para el beneficiario.',
  'La propiedad intelectual del proyecto es exclusiva del talento, suscrita mediante documento por las partes.',
  'Los derechos patrimoniales de la ejecución del proyecto son propiedad del talento.'
 ],
 contacto: {
  direccion: 'Carrera 46 #56-11, Edificio Tecnoparque, Piso 7 · Medellín, Colombia',
  correo1: 'infotecnomedellin@sena.edu.co',
  correo2: 'tecnoparquemedellin@sena.edu.co',
  horario: 'Lunes a viernes · 8:30 a.m. – 12:00 m. y 2:00 p.m. – 4:00 p.m.',
  web: 'www.redtecnoparque.com'
 }
};
