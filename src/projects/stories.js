/*
  Historia de cada proyecto: lo que se lee en la columna fija de la izquierda
  (en escritorio) al lado de las piezas.

  Clave: "<categoría>/<marca>" (la marca tal cual aparece en obras.json,
  branding.js o videos.js).

  Campos (todos opcionales; si un campo está vacío no se muestra en la web):
    eyebrow    Línea chica sobre el nombre. Ej: para unir dos casos de una misma empresa
    year       Año del trabajo. Ej: '2025'
    role       Qué hice yo en el proyecto. Ej: 'Diseño y gestión de contenido'
    challenge  Desafío: qué necesitaba la marca o qué no funcionaba (1-3 frases)
    approach   Qué hice: decisiones, proceso, herramientas (1-3 frases)
    results    Resultados con números reales: [{ value: '+120%', label: 'alcance en 3 meses' }]
    tools      Programas usados (Web y Piezas y videos con IA, se ven como etiquetas): ['WordPress', 'Divi']

  Mientras se trabaja en local (npm run dev), los campos vacíos se ven como un
  recuadro punteado "Completar" para saber qué falta. En la web publicada no aparecen.
*/
const empty = () => ({ year: '', role: '', challenge: '', approach: '', results: [] })

export const STORIES = {
  // ---- Branding ----
  'branding/Tu Plan Futuro': {
    ...empty(),
    role: 'Diseñadora gráfica',
  },
  'branding/IrazzTech': empty(),

  // ---- Cartelería e impresos ----
  'carteleria/Electronic Games': {
    ...empty(),
    year: '2023 – 2025',
    role: 'Diseño gráfico',
    challenge:
      'Una tienda de videojuegos con locales en tres shoppings de Ecuador, donde cada lanzamiento tiene que verse en la vidriera, en el mostrador y en la pantalla, y cada pieza va en una medida distinta.',
    approach: [
      'Carteles, figuras troqueladas y pantallas verticales para los lanzamientos de Nintendo Switch 2, Donkey Kong Bananza y EA Sports FC 26, armados a la medida de cada espacio.',
      'Tarjetas de sucursal con forma de consola: los Joy-Con a los costados y los datos del local en la pantalla. Se suman bonos, tarjeta de fidelización y remeras para el lanzamiento de FC 26.',
    ],
    results: [
      { value: '3 locales', label: 'Condado, Plaza del Valle y Scala' },
      { value: '5 formatos', label: 'Del cartel a la remera' },
    ],
  },
  'carteleria/Tu Plan Futuro': {
    ...empty(),
    role: 'Diseño gráfico',
    challenge: 'Una marca inmobiliaria que atiende en persona y necesitaba verse igual de cuidada en la oficina y en los eventos que en sus redes.',
    approach: 'Roll up, fondo de prensa con el logo repetido para las fotos y un kit para el equipo con carpeta, credencial y tarjeta, todo en el celeste y rojo de la marca.',
    results: [{ value: 'Roll up', label: 'Oficina y eventos' }],
  },
  'carteleria/Arvel Custom': {
    ...empty(),
    role: 'Diseño gráfico',
    challenge: 'Llevar al papel el universo Y2K de la marca, para sumar gente al grupo de WhatsApp y cuidar el momento de abrir el paquete.',
    approach: [
      'Un flyer A4 de maquillaje importado en negro y rosa, con las marcas a la vista y el QR al grupo.',
      'Una tarjeta de agradecimiento A6 en bordó, con trama de puntos, que invita a compartir la prenda en historias.',
    ],
    results: [{ value: 'A4 y A6', label: 'Flyer y tarjeta' }],
  },

  // ---- Redes sociales ----
  'redes-sociales/Arvel Custom': {
    ...empty(),
    role: 'Diseño gráfico para redes',
    challenge:
      'Una marca chica de ropa personalizada con estética Y2K que vende por Instagram y WhatsApp, y necesitaba un feed con personalidad que además explicara cómo comprar: personalización, ofertas y venta mayorista.',
    approach: [
      'Un universo visual propio en negro y rosa: cadenas, stickers, mariposas y una serif cursiva que suena a los 2000.',
      'Piezas para ofertas, personalización de prendas, condiciones de venta mayorista, la comunidad de WhatsApp y el lanzamiento de la tienda web.',
    ],
    results: [
      { value: 'Y2K', label: 'Feed en negro y rosa' },
      { value: '4 canales', label: 'Redes, web y mayorista' },
    ],
  },
  'redes-sociales/Brüna': {
    ...empty(),
    role: 'Diseño gráfico para redes',
    challenge:
      'Una marca nueva de ropa fitness para mujeres que necesitaba presentarse en redes y dar confianza para comprar online.',
    approach: [
      'Un sistema limpio en blanco y rosa, con la palabra FITNESS como recurso gráfico y mensajes centrados en la comodidad: "Diseñado para sentirte más cómoda".',
      'Piezas de presentación de marca y de beneficios de compra: tienda online, 3 cuotas sin interés y envíos a todo el país.',
    ],
    results: [
      { value: 'Lanzamiento', label: 'Marca y tienda online' },
      { value: '2 beneficios', label: 'Cuotas y envíos al país' },
    ],
  },
  'redes-sociales/Dielec': {
    ...empty(),
    role: 'Diseño gráfico para redes',
    challenge:
      'Un almacén eléctrico en el valle de Quito, Ecuador, que vende a electricistas, instaladores y hogares. Su catálogo es enorme y técnico, y necesitaba mostrarlo en redes sin que cada producto pareciera una ficha aburrida.',
    approach: [
      'Una plantilla fija en blanco, rojo y azul del logo: el producto recortado grande, el nombre en dos colores, el modelo en una banda roja y la dirección y el teléfono siempre abajo.',
      'Piezas de producto con sus datos técnicos ordenados para leerse rápido: cables, UPS, perfiles LED, herramientas, controles de nivel y materiales de puesta a tierra.',
    ],
    results: [
      { value: 'Plantilla', label: 'Rápida de producir' },
      { value: 'Catálogo', label: 'Datos técnicos claros' },
    ],
  },
  'redes-sociales/Electronic Games': {
    year: '2023 – 2025',
    role: 'Diseñadora gráfica, Community Manager & Editora de video',
    challenge:
      'Una tienda de videojuegos y consolas en Ecuador que vende online y necesitaba comunicar cada lanzamiento, precio y promo rápido, sin que el feed pierda una identidad reconocible.',
    approach: [
      'Piezas promocionales para redes y medios impresos: lanzamientos (PS5, Nintendo Switch 2, Steam Deck), preventas como EA Sports FC 26 y Silent Hill f, promos con regalo, fechas especiales como Halloween y dinámicas como "¡Jugá y ganá!" con giftcards.',
      'Catálogos de productos, flyers, presentaciones y gigantografías, y gestión de la comunidad y la comunicación de productos para la venta online.',
    ],
    results: [
      { value: '2,5 años', label: 'Con la marca' },
      { value: '5 formatos', label: 'Redes, catálogos y flyers' },
    ],
  },
  'redes-sociales/Todotrabajo.ar': {
    year: '2026 – hoy',
    role: 'Diseñadora gráfica',
    challenge:
      'Un portal de empleo que publica decenas de ofertas laborales por día en nueve ciudades de Argentina y necesitaba que cada una salga rápido sin perder la línea visual.',
    approach: [
      'Un sistema de plantillas por ciudad: placa con la empresa, el puesto, la zona y el contacto, siempre en el mismo orden para que se lea de un vistazo.',
      'Las piezas se generan en tanda desde Photoshop con un script, así cada día salen todas las ofertas con el mismo diseño.',
    ],
    results: [
      { value: '+40 piezas', label: 'Por día' },
      { value: '9 ciudades', label: 'Una plantilla por ciudad' },
    ],
  },
  'redes-sociales/AM Games': {
    year: '2026',
    role: 'Diseño gráfico para redes',
    challenge:
      'Una tienda de juegos digitales de PS3, PS4 y PS5 que necesitaba un feed para conversar con su comunidad, además de mostrar qué vende.',
    approach: [
      'Un sistema con dos fondos: violeta pleno para los carruseles de juegos, rankings y novedades, y azul degradado para las preguntas, los memes y las trivias.',
      'Titulares grandes en mayúsculas, el logo siempre a la vista y los personajes recortados saliendo del borde, para que cada posteo se reconozca en el feed.',
      'Portadas fijadas del perfil: productos físicos, juegos digitales y referencias de clientes.',
    ],
    results: [
      { value: '34 posteos', label: 'De enero a mayo' },
      { value: '19 carruseles', label: 'Rankings, juegos y novedades' },
    ],
  },
  'redes-sociales/Invesmar': {
    year: '2025 – hoy',
    role: 'Diseñadora gráfica & Community Manager',
    challenge:
      'Una asesoría inmobiliaria con proyectos en distintas regiones de Chile que necesitaba campañas pensadas para cada público y cada ciudad, sin perder una imagen de marca clara.',
    approach: [
      'Creatividades para campañas de Meta Ads y proyectos inmobiliarios, con piezas gráficas y audiovisuales para redes.',
      'Adaptación de cada campaña a distintos formatos, públicos y regiones de Chile, y apoyo en la planificación de campañas digitales.',
    ],
    results: [
      { value: 'Varias regiones', label: 'Campañas en Chile' },
      { value: 'Meta Ads', label: 'Por formato y público' },
    ],
  },
  'redes-sociales/Irazztech': {
    ...empty(),
    role: 'Diseño gráfico para redes',
    challenge:
      'Un servicio de armado de PC en Buenos Aires, HardBuild, que necesitaba explicar algo que parece complicado: qué incluye y cómo trabaja.',
    approach:
      'Un sistema oscuro y gamer, con HARDBUILD de fondo como textura y piezas que responden las dudas en orden, con WhatsApp en cada una.',
    results: [
      { value: '4 servicios', label: 'Armado, BIOS y más' },
      { value: '2 modalidades', label: 'En el local o a domicilio' },
    ],
  },
  'redes-sociales/Newsline Report': {
    year: '2025 – 2026',
    role: 'Diseñadora gráfica',
    challenge:
      'Un medio de la industria audiovisual y broadcast que necesitaba un sistema visual propio para LinkedIn, YouTube y correo.',
    approach:
      'Publicaciones e infografías para LinkedIn, miniaturas para YouTube, plantillas editoriales y correos interactivos para encuestas.',
    results: [
      { value: '3 canales', label: 'LinkedIn, YouTube, mail' },
      { value: 'Encuestas', label: 'Correos interactivos' },
    ],
  },
  'redes-sociales/Omnitech': {
    ...empty(),
    role: 'Diseño gráfico para redes',
    challenge:
      'Un distribuidor oficial de papel, cintas, plásticos y guantes en Ecuador (Cayambe, Quito y Guayaquil). Vende insumos que parecen todos iguales, así que necesitaba mostrar por qué elegirlo frente a los genéricos.',
    approach: [
      'Carruseles educativos que ayudan a comprar mejor: tipos de cintas, Omnitech vs. genéricos, medidas del stretch film y señales de que es hora de cambiar de proveedor de guantes.',
      'Piezas de producto (resmas, cinta tape, guantes de nitrilo) en un sistema azul constante, con contacto directo por WhatsApp.',
    ],
    results: [
      { value: '4 líneas', label: 'Un mismo sistema' },
      { value: 'Educativo', label: 'Explica, no solo vende' },
    ],
  },
  'redes-sociales/Palanca Store': {
    ...empty(),
    role: 'Diseño gráfico para redes',
    challenge:
      'Una tienda argentina de Robux para Roblox, en un rubro con muchos vendedores y poca confianza. Necesitaba destacarse, mostrar que es segura y llevar a sus compradores a su comunidad de Discord.',
    approach: [
      'Un sistema en negro, rojo y dorado, con las monedas de Robux brillando y un personaje propio que le da cara a la marca, pensado para un público joven y gamer.',
      'Piezas para cada paso de la compra: el gancho del precio, la prueba social con reseñas y miembros, la lista de precios clara y la invitación al Discord, siempre cerrando con "¡Consultá por DM!".',
    ],
    results: [
      { value: 'Personaje', label: 'Mascota propia' },
      { value: 'Confianza', label: 'Reseñas y comunidad' },
    ],
  },
  // Pirámide DTF y Pirámide Idea son la misma empresa: dos casos seguidos, mismo color y eyebrow
  'redes-sociales/Pirámide DTF': {
    eyebrow: 'Pirámide · 1 de 2 · Venta de DTF',
    year: '2025 – 2026',
    role: 'Diseñadora gráfica',
    challenge:
      'Un negocio de impresión DTF en Baja California, México, con dos públicos: quien ya compra metros de DTF y quien quiere empezar a emprender con la técnica. Para el primero, necesitaba promos claras y con ritmo.',
    approach: [
      'Piezas promocionales con precio por metro y campañas de temporada, como la del Mundial: "por cada gol de México, $10 menos" y semanas de descuento.',
      'Edición de imágenes y videos para medios digitales, y adaptación de cada diseño a distintos formatos y canales. Para el público emprendedor armé una segunda línea: Pirámide Idea.',
    ],
    results: [
      { value: '16 meses', label: 'Con la marca' },
      { value: 'Multiformato', label: 'Adaptado a cada canal' },
    ],
  },
  'redes-sociales/Pirámide Idea': {
    ...empty(),
    eyebrow: 'Pirámide · 2 de 2 · Para emprendedores',
    year: '2025 – 2026',
    role: 'Diseñadora gráfica',
    challenge:
      'La segunda línea de Pirámide DTF, para quien quiere emprender con DTF. El desafío: convencer a quien todavía no conoce la técnica.',
    approach:
      'Mismo logo, otro tono: azul noche y magenta. Promos, por qué emprender, tipos de tintas y mitos del DTF, con el teléfono a la vista.',
    results: [
      { value: 'Educativo', label: 'Explica la técnica' },
      { value: 'Emprender', label: 'Un público nuevo' },
    ],
  },
  'redes-sociales/The Best Technology': {
    ...empty(),
    year: '2024',
    role: 'Diseño gráfico para redes',
    challenge:
      'Una tienda de tecnología en Ecuador con un catálogo muy variado que necesitaba mostrar especificaciones y precios de forma clara, y llevar cada consulta a la compra.',
    approach: [
      'Un sistema oscuro con acentos magenta para celulares, audio, notebooks y gaming: fichas con especificaciones, precios y lanzamientos como los Galaxy Buds3.',
      'Cada pieza cierra con un llamado a WhatsApp y a la tienda web.',
    ],
    results: [
      { value: '4 categorías', label: 'De celulares a gaming' },
      { value: '2 canales', label: 'WhatsApp y web' },
    ],
  },
  'redes-sociales/Tu Plan Futuro': {
    year: '2023 – hoy',
    role: 'Diseñadora gráfica & Community Manager',
    challenge:
      'Una asesoría inmobiliaria familiar con 13 años en Chile y más de 250 proyectos, que acompaña a quien quiere invertir, comprar para vivir o proyectar un ingreso que no dependa de la AFP. Necesitaba explicar temas que generan dudas (pie, crédito hipotecario, renta mínima, pensión) con una imagen cercana y confiable.',
    approach: [
      'Piezas de proyectos por comuna (San Joaquín, Quilicura, Macul) con los datos que deciden la compra: precio en UF, pie, renta mínima y dormitorios. Y contenido educativo sobre crédito hipotecario y pensión.',
      'Creatividades para Meta Ads con la cara de la fundadora y del equipo, para que se vea que detrás hay personas reales, manteniendo la identidad de marca en cada pieza.',
    ],
    results: [
      { value: '+3 años', label: 'Con la marca' },
      { value: '3 caminos', label: 'Invertir, vivir y jubilarse' },
    ],
  },
  'redes-sociales/Vitae Charm': {
    ...empty(),
    role: 'Diseño gráfico para redes',
    challenge:
      'Una marca argentina de maquillaje y skincare que vende online. Necesitaba mostrar qué hace cada producto, sumar ventas en fechas clave y que el feed se viera tan cuidado como sus envases.',
    approach: [
      'Un sistema en rosa y blanco con fotos de producto y modelos, titulares cortos y beneficios en lista ("efecto alargador", "color negro intenso") para entender el producto de un vistazo.',
      'Piezas de producto, campañas de temporada como Black Friday y Navidad con combos y descuentos en la web, y una invitación al newsletter con 10% OFF en la primera compra.',
    ],
    results: [
      { value: 'Temporadas', label: 'Black Friday y Navidad' },
      { value: 'Newsletter', label: 'Más suscriptores' },
    ],
  },
  'redes-sociales/Zona del Verde': {
    ...empty(),
    role: 'Diseño gráfico para redes',
    challenge:
      'Un restaurante de comida típica ecuatoriana que quería mostrar sus platos con el sabor casero que lo distingue y abrir el apetito desde el feed.',
    approach: [
      'Un sistema en amarillo y crema con tipografía serif cálida, fotos de plato protagonistas y los ingredientes de cada uno: ceviche jipijapa, molloco, calentadito y tablita marinera.',
      'Piezas que cuentan la historia de la casa, como "Así comíamos en mis tiempos y aquí estoy viva", para conectar la carta con la cocina de la abuela.',
    ],
    results: [
      { value: 'Sazón casero', label: 'Plato e ingredientes' },
      { value: 'Tradición', label: 'La historia de la casa' },
    ],
  },
  'redes-sociales/Zona DTF': {
    ...empty(),
    role: 'Diseño gráfico para redes',
    challenge:
      'Un taller de impresión DTF en Mexicali con mucha competencia, que necesitaba mostrar precios claros y qué técnica conviene para cada tela.',
    approach:
      'Un sistema negro y amarillo de alto contraste, con el precio por metro bien grande y contenido educativo sobre errores comunes del DTF.',
    results: [
      { value: 'Precio claro', label: 'Valor por metro a la vista' },
      { value: 'Educativo', label: 'Ayuda a elegir' },
    ],
  },

  // ---- Edición de video ----
  // En video los textos van cortos: una frase por campo
  'video/Invesmar': {
    year: '2025 – hoy',
    role: 'Edición de video',
    challenge: 'Mostrar proyectos inmobiliarios de distintas regiones de Chile en pocos segundos.',
    approach: 'Reels y ads verticales con subtítulos, adaptados a cada formato y región.',
    results: [
      { value: 'Meta Ads', label: 'Campañas por región' },
      { value: '9:16', label: 'Reels y stories' },
    ],
  },
  'video/Grupo Maximus': {
    ...empty(),
    role: 'Edición de video',
    challenge: 'Una tienda de PC gamer que necesitaba mostrar sus armados y generar confianza.',
    approach: 'Reels de armado y producto con ritmo gamer, más reseñas reales de clientes.',
    results: [
      { value: 'Gaming', label: 'Armados y producto' },
      { value: 'Reseñas', label: 'Clientes reales' },
    ],
  },
  'video/Electronic Games': {
    year: '2023 – 2025',
    role: 'Edición de video',
    challenge: 'Comunicar lanzamientos, precios y promos rápido, al ritmo de la tienda.',
    approach: 'Videos de producto y lanzamientos editados para redes, con precio y llamado a comprar.',
    results: [
      { value: '2,5 años', label: 'Con la marca' },
      { value: 'Lanzamientos', label: 'Consolas y juegos' },
    ],
  },
  'video/Tu Plan Futuro': {
    year: '2023 – hoy',
    role: 'Edición de video',
    challenge: 'Explicar temas de inversión inmobiliaria de forma cercana y sin vueltas.',
    approach: 'Videos publicitarios con la fundadora y el equipo, adaptados a cada plataforma.',
    results: [
      { value: '+3 años', label: 'Con la marca' },
      { value: 'Ads', label: 'Con caras reales' },
    ],
  },
  'video/Distribuidora': {
    ...empty(),
    role: 'Edición de video',
    challenge: 'Mostrar el catálogo de una distribuidora en Ecuador de forma ágil.',
    approach: 'Videos cortos de producto para redes, con datos claros y contacto directo.',
    results: [{ value: 'Producto', label: 'Catálogo en video' }],
  },
  'video/Todotrabajo.ar': {
    ...empty(),
    role: 'Animación de logo',
    challenge: 'Darle movimiento al logo de la marca para abrir o cerrar sus videos.',
    approach:
      'Animación en After Effects: el isotipo aparece desde el centro y crece, un brillo lo recorre, se corre a la izquierda y entra el nombre. Con sonido y luces azules que se mueven en el fondo.',
    results: [{ value: '4 segundos', label: 'Del isotipo al logo completo' }],
    tools: ['After Effects'],
  },
  'video/Newsline Report': {
    year: '2025 – 2026',
    role: 'Edición de video',
    challenge: 'Un medio de broadcast que necesitaba contenido audiovisual propio.',
    approach: 'Edición de videos institucionales para sus canales.',
    results: [{ value: 'Institucional', label: 'Medio broadcast' }],
  },
  'video/Otros proyectos': {
    ...empty(),
    role: 'Edición de video',
    challenge: 'Proyectos puntuales de tecnología e inmobiliarias en Chile y Argentina.',
    approach: 'Reels de armado de PC y recorridos de proyectos en Parque Quinta y Puerto Montt.',
    results: [{ value: '2 países', label: 'Chile y Argentina' }],
  },

  // ---- Fotografía ----
  'fotografia/Arvel Custom': {
    ...empty(),
    role: 'Fotografía y edición',
    challenge: 'Mostrar las prendas Y2K de la marca puestas, con la actitud de la calle.',
    approach: 'Sesión en exteriores de Buenos Aires con modelos reales y edición de color propia.',
    results: [{ value: 'Street', label: 'Sesión en exteriores' }],
  },
  'fotografia/Maximus Gaming': {
    ...empty(),
    role: 'Fotografía y edición',
    challenge: 'Que el hardware se vea tan potente en la foto como en la mano.',
    approach: 'Fotos de producto de cerca, con luces RGB y los colores de la marca.',
    results: [{ value: 'Producto', label: 'Hardware gamer' }],
  },

  // ---- Packaging ----
  'editorial/Water Oceane': {
    ...empty(),
    eyebrow: 'Revista',
    year: '2024',
    role: 'Diseño editorial',
    challenge:
      'Una revista de 20 páginas sobre fauna marina, con notas largas, testimonios, citas, sumario y avisos que tenían que leerse como una sola publicación.',
    approach: [
      'Una grilla base de 12 puntos y 10 columnas para todas las notas, comprobada con un calco sobre la página.',
      'Recursos que se repiten para dar unidad: titulares en mayúsculas pesadas con una bajada en cursiva, líneas negras gruesas, tramas diagonales y citas destacadas.',
      'Animales y corales recortados que cruzan de una página a la otra, y aperturas a doble página donde la foto manda.',
      'Archivo compaginado en pliegos para imprenta, con marcas de corte.',
    ],
    results: [
      { value: '20 páginas', label: 'De la tapa a la contratapa' },
      { value: '12 pt', label: 'Interlínea en toda la revista' },
    ],
  },
  'packaging-carteleria/Electronic Games': {
    ...empty(),
    year: '2023 – 2025',
    role: 'Diseño gráfico',
    challenge: 'Una bolsa que se reconozca caminando por el shopping y que lleve a las redes y a la tienda online.',
    approach: 'Seis versiones de bolsa de 30 × 40 cm sobre negro: el cable del joystick dibuja el logo o los símbolos de los botones. Abajo, los tres locales con su contacto; arriba, el QR.',
    results: [{ value: '6 versiones', label: 'Bolsa de 30 × 40 cm' }],
  },
  'packaging-carteleria/BMH · Despertador Amanecer': {
    ...empty(),
    role: 'Diseño de packaging',
    challenge:
      'bmh (be my home) vende un despertador que simula el amanecer. La caja clara, con telas y celeste, no mostraba para qué sirve el producto y se perdía sobre fondos claros en góndola.',
    approach: [
      'Probé tres caminos sobre el mismo troquel: la versión clara, una en azul con acento naranja y titular grande, y una en azul noche.',
      'Elegimos azul noche: el producto encendido como protagonista, logo y título en blanco, "amanecer" en tono cálido y la ficha técnica en un panel translúcido. Cerré el archivo para imprenta y los mockups.',
    ],
    results: [
      { value: '3 opciones', label: 'Sobre el mismo troquel' },
      { value: '23,5 × 24,5 × 5,5', label: 'cm, sin cambiar medidas' },
    ],
  },
  'packaging-carteleria/Vitae Charm': {
    ...empty(),
    role: 'Diseño de etiquetas',
    challenge:
      'Una marca argentina de maquillaje con varios productos y envases distintos. Cada etiqueta tenía que distinguir su producto y, a la vez, verse parte de la misma línea.',
    approach: [
      'Un color por producto y una estructura en común: nombre en letras finas y elegantes, textos en blanco y el isotipo ampliado que envuelve los sticks. Sobre las barras negras, el color de la etiqueta es lo que identifica cada producto.',
      'Cada etiqueta está armada a la medida de su envase, desde los 8,5 × 3 cm del rubor hasta los 11,5 × 7 cm de la base.',
    ],
    results: [
      { value: '5 etiquetas', label: 'De maquillaje' },
      { value: '1 línea', label: 'Un color por producto' },
    ],
  },
  'packaging-carteleria/Brillare': {
    ...empty(),
    role: 'Diseño de etiqueta',
    challenge:
      'Una base de maquillaje líquida en frasco con dosificador. La etiqueta tenía que verse elegante y dejar a la vista el tono del producto.',
    approach:
      'Fondo negro que se une con el dosificador, una franja dorada como único acento y los textos centrados en blanco. El frasco asoma arriba y abajo de la etiqueta, así se reconoce el tono de un vistazo.',
    results: [
      { value: '9,2 × 6,2', label: 'cm, etiqueta envolvente' },
      { value: '2 colores', label: 'Negro y dorado' },
    ],
  },
  'packaging-carteleria/Limoncello casero': {
    ...empty(),
    role: 'Diseño de etiqueta y packaging',
    challenge:
      'Un limoncello casero elaborado en Argentina que se vende y se regala. Necesitaba una etiqueta que transmitiera lo artesanal y que a la vez informara bien: ingredientes, alérgenos y que es un producto natural.',
    approach: [
      'Una estética de almacén antiguo en crema y dorado, con el nombre en caligrafía, marcos de filigrana y la cotorra entre limones como personaje de la marca: es Pekín, la mascota de la familia.',
      'Un sistema de cuatro piezas: etiqueta frontal, dorso con la info del producto, sticker para la tapa y una tarjeta colgante "Hecho con amor" atada con hilo.',
    ],
    results: [
      { value: '4 piezas', label: 'Frente, dorso, tapa y colgante' },
      { value: 'Sin T.A.C.C.', label: 'Info clara en el dorso' },
    ],
  },

  // ---- Web ----
  'web/ZUR': {
    ...empty(),
    role: 'Diseño web',
    challenge:
      'Una marca argentina de ropa deportiva para mujeres (conjuntos, calzas, shorts y camperas) que vende online a todo el país y necesitaba una tienda que se sintiera tan cuidada como sus prendas y que invitara a comprar.',
    approach: [
      'Una tienda en lila y crema con fotos protagonistas y titulares que mezclan palo seco y serif cursiva: "Un motivo más para ir".',
      'Looks armados listos para comprar (ZUR Moods), un probador de combinaciones de colores y talles (ZUR Studio), los más vendidos con precio con transferencia y una sección con los mensajes y fotos de las clientas.',
    ],
    results: [
      { value: 'ZUR Studio', label: 'Armá tu propio look' },
      { value: 'Todo el país', label: 'Envíos y pago con tarjeta' },
    ],
    tools: ['WordPress', 'WooCommerce', 'Divi', 'Claude', 'ChatGPT'],
  },
  'web/Arvel Custom': {
    ...empty(),
    role: 'Diseño y desarrollo web',
    challenge:
      'Una marca argentina de ropa Y2K customizada, con piezas únicas que cuando se venden no vuelven. Vendía por Instagram y WhatsApp y necesitaba una tienda propia con la misma actitud que sus prendas.',
    approach: [
      'Una tienda en negro y rosa con cadenas, estrellas y stickers cromados, titulares en serif y una cursiva de neón: "Vestite como quieras".',
      'Catálogo con buscador, filtros y favoritos, ficha con talle y color, carrito, y secciones propias de la marca: Custom by Arvel para pedir una prenda a medida, Arvel board y Elegí tu mood.',
      'La versión que se abre desde el botón es una muestra: se navega entera, pero no toma pedidos ni pide datos.',
    ],
    results: [
      { value: 'Navegable', label: 'Con catálogo y carrito' },
      { value: 'Pieza única', label: 'Avisa cuando queda la última' },
    ],
    tools: ['HTML', 'CSS', 'JavaScript', 'Firebase', 'Vercel'],
  },
  'web/IrazzTech': {
    ...empty(),
    role: 'Diseño web',
    challenge:
      'Un servicio de armado y reparación de PC en Almagro, CABA, con más de 6000 equipos armados, que necesitaba transmitir confianza: que quien deja sus componentes sepa cómo se trabaja y pueda reservar turno sin vueltas.',
    approach: [
      'Una web en negro y rojo con estética gamer, títulos en mayúscula y una idea fuerte arriba: "La diferencia está en cómo se arma".',
      'Servicios de armado, mantenimiento y diagnóstico, fotos reales del banco de trabajo, la historia de Juan Cruz y un proceso en 4 pasos que termina en la reserva del turno o en WhatsApp.',
    ],
    results: [
      { value: '+6000', label: 'PCs armadas, contado en la web' },
      { value: '4 pasos', label: 'Del servicio a la entrega' },
    ],
    tools: ['Visual Studio Code', 'Claude', 'ChatGPT'],
  },
  'web/Inkk Studio': {
    ...empty(),
    year: '2026',
    role: 'Diseño y desarrollo web',
    challenge:
      'Mi propio portfolio: necesitaba un lugar donde mostrar trabajos de branding, redes, video, fotografía, packaging y web sin que se mezclaran, y que la web en sí misma demostrara cómo diseño.',
    approach: [
      'Una web oscura con el naranja de la marca, tipografía grande y la gatita de Inkk como personaje: "Portfolio creativo" de entrada y una frase que resume lo que hago.',
      'Proyectos ordenados por categoría con la historia de cada marca, reseñas de LinkedIn, una tarjeta de presentación que se da vuelta y animaciones que acompañan el scroll.',
    ],
    results: [
      { value: '6 categorías', label: 'De branding a web' },
      { value: '15 marcas', label: 'Que confiaron, en la portada' },
    ],
    tools: ['Visual Studio Code', 'Claude Code', 'Animaciones ya hechas'],
  },
  'web/Nutrition Global': {
    ...empty(),
    role: 'Diseño web',
    challenge:
      'Una tienda de suplementos deportivos con local en Balvanera, CABA, que vende online a todo el país y necesitaba un e-commerce que ordenara un catálogo grande y ayudara a elegir a quien no sabe por dónde arrancar.',
    approach: [
      'Una tienda en negro y amarillo, con titulares de impacto y un hero que va al grano: "Tu meta empieza hoy".',
      'Categorías con foto (proteínas, creatinas, vitaminas, accesorios), un asesor que arma tu stack con 2 preguntas, destacados con precio por transferencia y cuotas, el paso a paso del envío por Correo Argentino, el local con horarios y las reseñas de Google.',
    ],
    results: [
      { value: '2 preguntas', label: 'Para armar tu stack' },
      { value: '5,0', label: 'Reseñas de Google en la web' },
    ],
    tools: ['Shopify', 'Claude', 'ChatGPT'],
  },
  // ---- Piezas y videos con IA ----
  'ia/Invesmar': {
    eyebrow: 'Imágenes y video con IA',
    year: '2026',
    role: 'Dirección de arte y diseño',
    challenge:
      'Una campaña de fin de año con un post por tema (crédito, pie, IVA, asesoría) que necesitaba fotos a medida para cada mensaje, sin producir una sesión de fotos para cada una.',
    approach: [
      'Un prompt por pieza: escena, luz, lente y encuadre pensados para el mensaje, con personas ficticias, sin texto en la imagen y con espacio libre para los títulos.',
      'Después, el diseño: un sistema azul y dorado con la misma tipografía en todas las piezas, para que el feed se lea como una sola campaña.',
    ],
    results: [
      { value: '14 posts', label: 'Con fotos generadas' },
      { value: '12 historias', label: 'Y 1 video' },
    ],
    tools: ['Hecho con IA', 'Gemini', 'ChatGPT', 'Claude'],
  },
  'ia/Tu Plan Futuro': {
    ...empty(),
    eyebrow: 'Piezas y videos con IA',
    year: '2026',
    role: 'Diseñadora gráfica',
    tools: ['Hecho con IA', 'Gemini', 'ChatGPT', 'Claude'],
  },

  'ia/Inkk Studio': {
    eyebrow: 'Mis redes',
    year: '2026',
    role: 'Dirección de arte, diseño y contenido',
    challenge:
      'Mostrar en mis propias redes cómo trabajo: que cada post enseñe algo útil a una marca y que el feed se reconozca como Inkk Studio antes de leer el nombre.',
    approach: [
      'Un sistema propio de naranja, papel y notas a mano, con guías, casos reales de clientes y antes y después.',
      'La IA me ayuda a investigar, ordenar ideas y escribir los textos; la dirección de arte y el diseño de cada pieza son míos.',
    ],
    results: [
      { value: '15 posts', label: 'Guías, casos y antes y después' },
      { value: '1 sistema', label: 'Para Instagram y LinkedIn' },
    ],
    tools: ['Hecho con IA', 'Gemini', 'ChatGPT', 'Claude'],
  },

  'web/Tu Plan Futuro': {
    ...empty(),
    role: 'Diseño web',
    challenge:
      'Una asesoría inmobiliaria con 13 años en Chile y más de 250 proyectos evaluados, que necesitaba explicar la inversión a largo plazo con números claros y que quien entra a la web entienda cuánto pagaría antes de hablar con un asesor.',
    approach: [
      'Una web en verde azulado y blanco con Santiago de fondo y una promesa directa: "Tu futuro también es tomar una buena decisión". Arriba, los 13 años, los 250+ proyectos y la UF del día.',
      'Tres caminos según el objetivo (invertir, vivir o proyectar el futuro), los cuatro filtros que pasa cada propiedad, un simulador del dividendo mensual con la UF en vivo, historias de clientes reales y el equipo con nombre y cara.',
    ],
    results: [
      { value: 'Simulador', label: 'Dividendo con la UF en vivo' },
      { value: '3 caminos', label: 'Invertir, vivir o proyectar' },
    ],
    tools: ['Shopify', 'Claude Code', 'ChatGPT'],
  },
}

export const storyFor = (category, brand) => STORIES[`${category}/${brand}`] || empty()
