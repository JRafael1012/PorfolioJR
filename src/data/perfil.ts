export interface Experiencia {



  puesto: string;



  empresa: string;



  periodo: string;



  resumen: string;



  /**



   * Opcionales: una ficha sin logros o sin tecnologías no las inventa. El



   * componente no pinta la lista si el campo falta o viene vacío, y así no



   * queda un hueco de margen donde no hay contenido.



   */



  logros?: string[];



  stack?: string[];



  /**



   * Nombres de las fotos del collage de este bloque. Solo el nombre: la



   * carpeta es `public/img/`. Si falta, no se pinta collage, y el bloque se



   * mantiene como un item normal de la trayectoria.



   */



  galeria?: string[];



  /**



   * Texto alternativo de cada foto, en el mismo orden que `galeria`.



   *



   * Opcional a propósito: si falta, la galería cae a una descripción genérica en



   * vez de quedarse sin texto, que es peor para quien usa lector de pantalla.



   */



  galeriaAlt?: string[];



  /**



   * Anclaje vertical de cada foto dentro de su casilla, en el mismo orden que



   * `galeria`. Cualquier valor válido de `object-position`, por ejemplo



   * `'center 20%'`: cuanto más bajo el número, más se ve la parte de arriba.



   *



   * Hace falta en las fotos verticales: con `object-fit: cover` la casilla



   * recorta el alto y un `center` a secas se come la cabeza. Si una foto no



   * lleva entrada, se queda en `center` (el valor por defecto de la CSS), así



   * que el arreglo puede ser de 1 a 7 entradas.



   */



  galeriaPos?: string[];



  /**



   * El detalle de este bloque (logros, stack y galería) se muestra en una



   * sección propia en vez de aquí, para no repetirlo dos veces. Guardar el id



   * de esa sección y no un `true` permite enlazarla desde la línea de tiempo.



   *



   * Los datos NO se mueven: siguen en este mismo objeto y los lee la sección



   * que los Detailed. Ver D28.



   */



  detalleEn?: 'robotica';



  /**



   * Una sola frase para la línea de tiempo, cuando `resumen` es demasiado largo



   * porque el desarrollo entero vive en otra sección. Opcional a propósito: si



   * falta, la línea se queda con fecha, puesto y empresa.



   */



  linea?: string;



}







/**



 * Un proyecto de la sección "Proyectos".



 *



 * IMPORTANTE: todos los campos menos `titulo` son opcionales a propósito.



 * Un dato que no se tiene no se inventa: se deja el campo fuera y la tarjeta



 * dibuja solo lo que hay. Ver D21 en plans/plan_midegs_completo.md.



 */



export interface Proyecto {



  /** Único campo obligatorio: es el nombre del proyecto. */



  titulo: string;



  /** Aparece en "Proyectos destacados", antes de la lista completa. */



  destacado?: boolean;



  /** Qué es, en una o dos frases. */



  descripcion?: string;



  /** Reconocimiento destacado que se muestra como insignia en la tarjeta. */



  distincion?: string;



  /** El problema concreto que resuelve. */



  problema?: string;



  /** Tecnologías usadas. */



  stack?: string[];



  /** Qué hace, en concreto. Lista corta. */



  funcionalidades?: string[];



  /** Qué hiciste tú dentro del equipo. Importante en trabajos de equipo. */



  participacion?: string;



  /** En qué punto está: "En desarrollo", "Terminado", "En pausa"... */



  estado?: string;



  /** Ruta dentro de `public/`, por ejemplo `img/proyectos/finovatech.webp`. */



  imagen?: string;



  /** URL del repositorio, o del perfil mientras el repo no esté publicado. */



  repositorio?: string;



  /** URL de la demo publicada. */



  demo?: string;



  /** Texto del botón cuando ya hay demo o video. */



  demoEtiqueta?: string;



  /** Muestra el botón "Demo no publicada" mientras no haya URL. */



  demoPendiente?: boolean;



  /** Prácticas de seguridad y buenas prácticas del caso. */



  seguridad?: string[];



  /** Decisiones de modelado, capas y control de versiones. */



  arquitectura?: string[];



  /** Pruebas, casos límite y documentación técnica. */



  calidad?: string[];



  /** Decisiones técnicas reales explicadas como bitácora. */



  bitacora?: string[];



}







/** Una pregunta y su respuesta, tal como se muestran en "Sobre mí". */



export interface Pregunta {



  pregunta: string;



  respuesta: string;



  /** Etiquetas opcionales que se muestran debajo de la respuesta. */



  intereses?: string[];



}







/** La sección "Sobre mí" completa. */



export interface SobreMi {



  eyebrow: string;



  titulo: string;



  subtitulo: string;



  items: Pregunta[];



  valor: { label: string; texto: string };



}







/** Una competencia o torneo en el que participaste. */



export interface Competencia {



  /** Temporada o nombre del torneo, por ejemplo "Cargo Connect". */



  titulo: string;



  /** Fase o programa, por ejemplo "Torneo regional y nacional". */



  evento?: string;



  /** Temporada o fecha, por ejemplo "2021 — 2022". */



  periodo: string;



  /** Puesto obtenido, por ejemplo "Campeones regionales y nacionales". */



  resultado?: string;



  /**



   * El mismo puesto, como número. 1 es primero.



   *



   * Existe aparte de `resultado` porque `resultado` es texto para la persona



   * que lee, y un contador no puede contar sobre "Campeones (1.er lugar)" ni



   * sobre "Segundo lugar": hay que interpretar la palabra. Con este campo el



   * podio y los primeros puestos se cuentan, no se estiman (D29).



   */



  puesto?: number;



  /** Ciudad y país donde se hizo, por ejemplo "Sydney, Australia". */



  lugar?: string;



}







export interface Tecnologia {



  nombre: string;



  /** Qué es: se muestra en la cinta y se cuenta en Estadísticas. */



  categoria: 'tecnologia' | 'base-de-datos' | 'herramienta' | 'plataforma' | 'ia';



  /**



   * 'basico' separa lo que aún no respalda un proyecto de lo que uso a diario.



   * Si falta, se trata como 'principal'.



   */



  nivel?: 'principal' | 'basico';



  /** Slug de Simple Icons. Opcional: si falta, el nombre se muestra sin logo. */



  slug?: string;



  /**



   * Nombre del icono en Devicon, para las tecnologías que Simple Icons no



   * tiene (Java, PowerShell, VS Code). Solo entra en juego si no hay `slug`.



   */



  di?: string;



  /**



   * Ruta a un SVG guardado en `public/img/logos/`, para lo que no existe en



   * ninguna fuente (Windows, Copilot, ChatGPT, AntiGravity, Canva). Es la



   * última opción.



   */



  icono?: string;



}







export interface Contacto {



  /** Nombre de la plataforma, en el formato del sitio: "GitHub", no "github". */



  label: string;



  /** Lo que se lee en la tarjeta. No siempre es el `href`: LinkedIn muestra



   *  el nombre de la persona, no la URL larga. */



  valor: string;



  /** Enlace completo, listo para usar en un `href`. */



  href: string;



  /** Segunda línea de la tarjeta: qué encuentra el usuario al pulsar. */



  descripcion?: string;



  /**



   * Icono de la tarjeta.



   *



   * `Mail`, `Github` y `Linkedin` vienen de `lucide-astro`. `Whatsapp` es



   * aparte: Lucide retiró los iconos de marca, así que ese glifo es el que ya



   * usa el Hero en `.hero-social__icon--whatsapp`, reutilizado tal cual para



   * que el WhatsApp se vea igual en las dos secciones.



   *



   * Si es `undefined`, la tarjeta sale sin icono.



   */



  icono?: 'Mail' | 'Github' | 'Linkedin' | 'Whatsapp';



  /** Marca la tarjeta como vía principal: recibe borde y acento reforzado. */



  destacado?: boolean;



}







/**



 * CONTENIDO DEL SITIO — fuente única de verdad.



 *



 * Este archivo es la base editable del portafolio. La estructura, el diseño y



 * las secciones ya están listos; lo que cambia es solo el texto de aquí.



 *



 * YA RESUELTO: correo de contacto, URL de LinkedIn, fechas de SENA



 * (2025 — 2026), ingeniería (inicio 18 de enero de 2027), robótica



 * (2020 — Actualidad), enlaces de GitHub (perfil mientras no haya repo



 * público por tarjeta), hoja de vida ATS en `public/cv-ats.html`,



 * y nombre de la universidad (Universidad Central) y de la fundación de



 * robótica (Fundación Biosbot Robótica / Team Biosbot Colombia).



 */



export const perfil = {



  nombre: 'Jonatan Rafael Arlant Cortes',



  /** El nombre que va en el `<h1>` del hero: corto, como se presenta uno. */



  nombreCorto: 'Rafael Arlant',



  marca: 'Rafael.dev',



  rol: 'Admitido a Ingeniería de Sistemas y Computación · inicio enero 2027',



  subtitulo: 'Técnico en Desarrollo de Software',



  titular: 'Desarrollador de software enfocado en soluciones reales.',



  descripcion:



    'Hola, soy Rafael. Soy Técnico en Desarrollo de Software y estoy admitido en Ingeniería de Sistemas y Computación, con inicio en enero de 2027. Me apasiona aprender y construir cosas nuevas. Aprendo rápido, me adapto a nuevas tecnologías y utilizo la inteligencia artificial como herramienta para investigar, potenciar mis conocimientos y mejorar mi proceso de desarrollo. Me gusta enfrentar problemas reales y convertir ideas en soluciones funcionales.',



  ciudad: 'Bogotá, Colombia',



  areas: 'Frontend · Backend · SQL · Sistemas',



  coordenadas: ["04° 36' N", "74° 04' W"],



  fotoCaption: 'APRENDER HACIENDO',



  fotoAlt: 'Fotografía de Jonatan Rafael Arlant Cortes',



  badge: 'Software',



  /**



   * Tecnologías principales, en la línea de puntos bajo el titular del hero.



   * Es una lista corta y deliberada: lo primero que se lee, no el catálogo



   * entero. El catálogo completo con logos es `stack`.



   *



   * Ojo: aquí aparece SQL, que sí aparece en la formación del SENA



   * (`experiencia`) pero que el usuario quitó de la cinta de logos en D12.



   * Son dos listas distintas con distinta función: esta es una declaración de



   * CABECERA, la cinta es el inventario.



   */



  tecnologiasClave: [



    'HTML',



    'CSS',



    'JavaScript',



    'Python',



    'SQL',



    'PHP',



    'React',



    'MySQL',



  ],



  cv: {



    pdf: {



      label: 'CV PDF',



      href: 'Rafael_Arlant_Desarrollador_de_Software.pdf',



    },



    ats: {



      label: 'CV ATS',



      href: 'cv-ats.html',



    },



  },



  meta: {



    title: 'Rafael.dev — Portafolio',



    description:



      'Portafolio de Rafael Arlant Cortes: desarrollo de software, sistemas y experiencia técnica en Bogotá, Colombia.',



    themeColor: '#03071e',



  },



};







export const nav = [



  { label: 'Stack', href: '#stack' },



  { label: 'Sobre mí', href: '#sobre-mi' },



  { label: 'Trayectoria', href: '#trayectoria' },



  { label: 'Destacados', href: '#destacados' },



  { label: 'Proyectos', href: '#proyectos' },



  { label: 'Servicios', href: '#servicios' },



  { label: 'Certificados', href: '#certificaciones' },



  { label: 'Contacto', href: '#contacto' },



];







/**



 * Sección "Sobre mí". Seis preguntas en una pila navegable: quien entra



 * recorre una respuesta a la vez, sin perder el contexto de las demás.



 *



 * REGLA DE ESTA SECCIÓN: no se inventa. Cada respuesta se apoya en datos que



 * ya están en este mismo archivo —`perfil.descripcion`, `experiencia`,



 * `competencias` y `proyectos`—, así que si cambia uno de ellos hay que



 * actualizarla también.



 */



export const sobreMi: SobreMi = {



  eyebrow: 'SOBRE MÍ',



  titulo: 'Quién soy',



  subtitulo: 'Mi camino, lo que me mueve y lo que quiero construir.',



  /**



   * ORDEN DE LAS PREGUNTAS: no es el que se le ocurrió primero, es un arco.



   * Identidad → lo que resuelvo (la capacidad, antes que el papel) → la base



   * técnica → lo que me atrae → qué quiero construir → qué busco. Quien solo



   * lea los títulos ya se queda con el resumen.



   */



  items: [



    {



      pregunta: '¿Quién soy?',



      /** El párrafo largo: aquí es donde de verdad se lee. */



      respuesta: perfil.descripcion,



    },



    {



      pregunta: '¿Qué problemas me gusta resolver?',



      respuesta:



        'Los que existen de verdad: inventarios y ventas, gestión académica y robots que deben seguir una línea de forma estable. Me gusta convertir ideas en soluciones funcionales.',



    },



    {



      pregunta: '¿Qué estudio?',



      respuesta:



        'Soy Técnico en Desarrollo de Software por el SENA y estoy admitido en Ingeniería de Sistemas y Computación en la Universidad Central, con inicio el 18 de enero de 2027. Me interesa bases de datos, algoritmos y arquitectura de sistemas.',



    },



    {



      pregunta: '¿Qué me interesa?',



      respuesta:



        'Que la tecnología sirva para algo: software que una empresa necesita de verdad y proyectos que mejoran la vida de alguien concreto. La programación y la robótica son el oficio; esto es para qué lo uso.',



      /** Etiquetas de la respuesta anterior: nombran, no repiten. */



      intereses: [



        'Programación',



        'Robótica',



        'Automatización',



        'Inteligencia artificial',



        'Ciberseguridad',



        'Software empresarial',



        'Emprendimiento',



        'Impacto social',



        'Aprendizaje continuo',



      ],



    },



    {



      pregunta: '¿Qué quiero construir?',



      respuesta:



        'Empresas de software que resuelvan un problema concreto y le sirvan a más de una persona. Empiezo por lo que veo cerca: inventarios, gestión académica y formación.',



    },



    {



      pregunta: '¿Qué estoy buscando?',



      respuesta:



        'Un lugar donde aprender de quien ya lo hace, ya sea en un trabajo o en un proyecto propio, y la posibilidad de convertir eso en algo propio.',



    },



  ],



  /** La propuesta de valor: lo que aporto frente a un listado de tecnologías. */



  valor: {



    label: 'Mi propuesta de valor',



    texto:



      'Aprendo rápidamente nuevas tecnologías y utilizo herramientas de inteligencia artificial para investigar, prototipar y acelerar el desarrollo de soluciones.',



  },



};







/**



 * Formación y actividades. Solo información verificable: aquí no van



 * métricas inventadas ni empresas que nunca existieron.



 *



 * âš  PENDIENTE



 *   · Los logros describen el programa, ni resultados medidos.



 *   · Faltan las competencias y los torneos: están en `competencias`, más



 *     abajo. Con la lista vacía la sección sale con un aviso en vez de datos



 *     inventados.



 */



export const experiencia: Experiencia[] = [



  {



    puesto: 'Técnico en Desarrollo de Software',



    empresa: 'SENA',



    periodo: '2025 — 2026',



    resumen:



      'Formación técnica en desarrollo de software: programación, bases de datos, redes y construcción de aplicaciones web.',



    logros: [



      'Bases sólidas en algorítmica, estructuras de datos y modelado de datos.',



      'Práctica del ciclo completo: del requerimiento al despliegue de una aplicación.',



    ],



    stack: ['JavaScript', 'Python', 'SQL', 'MySQL', 'HTML5', 'CSS3', 'Java'],



  },



  {



    puesto: 'Ingeniería de Sistemas y Computación',



    empresa: 'Universidad Central',



    periodo: 'Inicio: 18 de enero de 2027',



    resumen:



      'Programa de ingeniería admitido, con inicio el 18 de enero de 2027. Base previa en matemáticas, algoritmos y arquitectura de sistemas.',



    logros: [



      'Los proyectos de esta sección nacen del trabajo personal y de la formación técnica previa.',



    ],



    stack: ['Algoritmos', 'Estructuras de datos', 'Arquitectura de sistemas'],



  },



  {



    puesto: 'Robótica',



    empresa: 'Fundación Biosbot Robótica',



    periodo: '2020 — Actualidad',



    // El detalle de este bloque (resumen largo, logros, stack, galería y los



    // torneos) se renderiza en la sección "Robótica". Aquí, en la línea de



    // tiempo, queda solo la línea compacta. Ver D28.



    detalleEn: 'robotica',



    linea:



      '6 años creciendo entre proyectos, competencias y trabajo en equipo.',



    resumen:



      'Participé seis años en espacios de robótica y tecnología: FIRST LEGO League, WRO, Open BioBots y ferias de ciencia en colegios y universidades. En cada proyecto trabajé con mi equipo en programación, diseño, construcción, investigación y electrónica, aprendiendo a convertir ideas en prototipos que funcionan. Entre 2024 y 2026 fui líder del equipo, llevándome la organización, la coordinación y la preparación de competencias y presentaciones. Hoy, tras cumplir la edad máxima para competir, sigo en la robótica como mentor: acompaño a quienes empiezan y comparto lo que aprendí.',



    logros: [



      'Líder del equipo entre 2024 y 2026: organización, coordinación y preparación de competencias y presentaciones.',



      'Seis años compitiendo en FLL y WRO, y en ferias de ciencia en colegios y universidades.',



      'Como mentor, acompaño a nuevos participantes y transmito lo aprendido.',



    ],



    stack: [



      'Arduino',



      'C++',



      'Scratch',



      'Python',



      'Sensores',



      'Electrónica',



      'Diseño 3D',



      'Diseño 2D',



    ],



    galeria: [



      'documental.jpg',



      'foto competencia.jpg',



      'fotoig.jpg',



      'mexico 1.jpeg',



      'mexico 2.jpg',



      'wro.jpg',



      'wro1.jpg',



    ],



    /**



     * Texto alternativo, en el mismo orden que `galeria`.



     *



     * Lo consume la galería y por eso es un arreglo aparte y no un objeto: el



     * orden tiene que coincidir posición a posición con `galeria`.



     *



     * No se puede describir lo que muestra cada foto a simple vista, y un `alt`



     * inventado es peor que uno genérico: el lector de pantalla announces una



     * descripción que no es la real. Por eso de momento solo se dice qué es



     * (documental, competencia, México, WRO) y el detalle queda pendiente de



     * revisarlo con calma.



     *



     * PENDIENTE: describir el contenido real de cada una.



     */



    galeriaAlt: [



      'Fotograma del documental sobre robótica',



      'Fotografía de una competencia de robótica',



      'Fotografía compartida en Instagram',



      'Fotografía de la competencia en México',



      'Fotografía de la competencia en México',



      'Fotografía de la competencia de WRO',



      'Fotografía de la competencia de WRO',



    ],



    /**



     * Las tres verticales cortaban la cara con el anclaje centrado: con



     * `cover`, una foto de 720Ã—1599 en una casilla cuadrada solo muestra



     * algo más de la mitad de su alto, y el centro de ese hueco caía en el



     * pecho. El anclaje sube la ventana para que entre la cabeza.



     *



     * Se ajusta mirando el sitio: si la cara queda cortada por arriba, baja



     * el número (más arriba); si sobra techo, súbelo. 0 = tope del archivo,



     * 100 = pie.



     */



    galeriaPos: [



      'center 16%', //  documental.jpg — 720Ã—1599



      'center 50%', //  foto competencia.jpg — sin anclaje propio



      'center 50%', //  fotoig.jpg



      'center 50%', //  mexico 1.jpeg



      'center 50%', //  mexico 2.jpg



      'center 11%', //  wro.jpg — 900Ã—1600



      'center 25%', //  wro1.jpg — 1200Ã—1600



    ],



  },



  {



    /* Bachillerato. Va al final de la lista: por encima están la formación



       técnica y la universidad, que es lo que interesa a quien lee. El año es



       el de graduación, confirmado por el usuario. */



    puesto: 'Bachillerato (Grado 11)',



    empresa: 'IED Los Naranjos',



    periodo: '2026',



    resumen: 'Bachillerato completo en el IED Los Naranjos.',



  },



];







/**



 * Competencias y torneos, nacionales e internacionales.



 *



 * De más reciente a más antiguo. Lo que falta va anotado en cada entrada:



 *



 * Todos los regionales y nacionales fueron en Bogotá, salvo *Submerged*, que



 * fue en Cartagena. Cada torneo tiene puesto y ciudad.



 */



export const competencias: Competencia[] = [



  {



    titulo: 'WRO Future Innovator Senior',



    periodo: '2026',



    resultado: '1.er lugar',



    puesto: 1,



  },



  {



    titulo: 'Open International FIRST LEGO League',



    evento: 'Torneo internacional',



    periodo: 'Mayo 2026',



    resultado: '15.º lugar',



    puesto: 15,



    lugar: 'Guadalajara, México',



  },



  {



    titulo: 'Open BioBots',



    periodo: '2025',



    resultado: 'Segundo lugar',



    puesto: 2,



    lugar: 'Bogotá, Colombia',



  },



  {



    titulo: 'Unearthed',



    evento: 'Torneo regional y nacional',



    periodo: '2025 — 2026',



    resultado: 'Segundo lugar',



    puesto: 2,



    lugar: 'Bogotá, Colombia',



  },



  {



    titulo: 'Submerged',



    evento: 'Torneo regional y nacional',



    periodo: '2024 — 2025',



    resultado: 'Cuarto lugar',



    puesto: 4,



    lugar: 'Cartagena, Colombia',



  },



  {



    titulo: 'Masterpiece',



    evento: 'Torneo regional y nacional',



    periodo: '2023 — 2024',



    resultado: 'Tercer lugar',



    puesto: 3,



    lugar: 'Bogotá, Colombia',



  },



  {



    titulo: 'SuperPowered',



    evento: 'Torneo regional y nacional',



    periodo: '2022 — 2023',



    resultado: 'Segundo lugar',



    puesto: 2,



    lugar: 'Bogotá, Colombia',



  },



  {



    titulo: 'Cargo Connect',



    evento: 'Torneo regional y nacional',



    periodo: '2021 — 2022',



    resultado: 'Campeones (1.er lugar)',



    puesto: 1,



    lugar: 'Bogotá, Colombia',



  },



  {



    titulo: 'Asia Pacific Open Championship',



    periodo: '2024',



    resultado: '15.º lugar',



    puesto: 15,



    lugar: 'Sydney, Australia',



  },



];







/** La sección "Robótica" completa. Ver D28 en plans/plan_midegs_completo.md. */



export interface Robotica {



  eyebrow: string;



  titulo: string;



  subtitulo: string;



  /**



   * Lo que sabe hacer, no lo que ha ganado. Los torneos van aparte, en



   * `competencias`, porque son otra cosa: evidencia de resultado, no de



   * conocimiento.



   */



  habilidades: string[];



  proyectos: Proyecto[];



  /**



   * Distribución geográfica verificada. Cada entrada es un país donde el



   * equipo competió representando a Colombia. Se contrasta con `competencias`:



   * Australia y México ya aparecen ahí con su ciudad; Brasil está declarado



   * aquí pero su torneo aún no tiene ficha (ver D29).



   */



  paises: string[];



  /**



   * El cambio de rol a lo largo de los años (D29).



   *



   * Es lo que da sentido a todo lo demás. Los eight torneos, el Zero Project y



   * el reconocimiento del Concejo no son una lista de premios sueltos: son lo



   * que pasó mientras pasó de participante a líder y luego a mentor. Sin esta



   * línea de tiempo, un visitante ve cifras sin ver la trayectoria.



   *



   * Se cuenta en tres pasos a propósito. Con más, la línea se parte y deja de



   * leerse; con menos, se pierde el cambio de rol, que es lo que importa.



   */



  hitosRol?: {



    periodo: string;



    rol: string;



    detalle?: string;



    /** Marca el paso en curso. Se dibuja como una etiqueta aparte. */



    actual?: boolean;



  }[];



  /**



   * La organización detrás de los números, si se quiere nombrarla.



   *



   * Va en su propio bloque y no mezclada con los logros de Rafael porque sus



   * credenciales (NASA Astro Camp, Zero Project) son de la fundación. Puestas



   * junto a un torneo, se leerían como de él.



   */



  fundacion?: {



    nombre: string;



    marca?: string;



    descripcion?: string;



    /**



     * Archivo del logo dentro de `public/img`.



     *



     * Solo el nombre, igual que `galeria`: el componente antepone `BASE_URL`.



     * Asi el dato no depende de la configuracion de publicacion, y cambiar el



     * `base` de Astro no rompe la referencia.



     *



     * `logo-fundacion.jpg` se hizo de `logot.jpg`, reducido a 320 px de ancho



     * (587 KB -> 36 KB). El original ya no esta en el repo: se borro tras



     * confirmar que la version comprimida es la que se usa. Si algun dia hace



     * falta mas resolucion, habra que volver a la foto original.



     *



     * El logo trae fondo blanco y el bloque va sobre fondo oscuro, asi que la



     * hoja lo pone sobre una pastilla clara en CSS. Quitarselo no era opcion:



     * al borrar el blanco de un JPEG el contorno queda con halo de compresion.



     */



    logo?: string;



    /** Texto alternativo del logo. Si el nombre ya aparece al lado, se describe. */



    logoAlt?: string;



    instagram?: string;



    instagramUrl?: string;



  };



  /**



   * Reconocimientos y visibilidad: cosas que no son un puesto en un torneo.



   *



   * Van separados de `competencias` a propósito. Un torneo tiene puesto y



   * ciudad; un reconocimiento tiene entidad que lo otorga y categoría. Meter



   * uno en el otro obligaría a inventar el campo que falta.



   *



   * Todos los campos menos `titulo` y `entidad` son opcionales: un dato que



   * no se tiene se deja fuera y la tarjeta dibuja solo lo que hay. Mismo



   * criterio que `Proyecto` (D21).



   */



  reconocimientos: Reconocimiento[];



  /** Apariciones en medios: televisión, entrevistas, documental. */



  medios: Reconocimiento[];



}







/** Un reconocimiento, una aparición en medios, o algo que indique una fecha. */



export interface Reconocimiento {



  /** Qué es: "Reconocimiento", "Documental", "Entrevista". */



  titulo: string;



  /**



   * Quién lo otorga o quién lo hizo: "Concejo de Bogotá", "FIRST LEGO League".



   *



   * Opcional a propósito. En el Zero Project Award el nombre del premio ya



   * dice quién lo otorga, y ponerlo otra vez en su propia línea solo repite



   * el mismo texto dos veces seguidas.



   */



  entidad?: string;



  /** Año o temporada, si se conoce. */



  periodo?: string;



  /** Categoría, motivo o de qué trataba, si se sabe. */



  detalle?: string;



  /** Enlace real. Nunca un enlace al perfil. */



  enlace?: string;



  /**



   * A QUIÉN SE OTORGÓ. Es el campo más importante de esta interfaz.



   *



   * Todo lo que hay en `reconocimientos` y en `medios` se recibió la fundación



   * o el equipo, no Rafael en persona. Sin esta marca, el sitio pondría un



   * premio ajeno en su currículum, que es el error que un visitante



   * comprueba en un minuto.



   *



   *   · 'fundacion' → a la Fundación Biosbot Robótica.



   *   · 'equipo'    → al equipo de la temporada.



   *   · 'personal'  → a Rafael. No hay ninguno todavía: no se inventa.



   */



  dirigidoA?: 'personal' | 'equipo' | 'fundacion';



}







/**



 * â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•



 *  SECCIÓN ROBÓTICA



 * â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•



 *



 * La sección existe para que el sitio no parezca solo un portafolio de páginas



 * web. Reúne lo que YA estaba disperso por el sitio, sin copiarlo:



 *



 *   · La trayectoria de Fundación Biosbot → se lee de `experiencia`, buscando



 *     la entrada con `detalleEn: 'robotica'`. Una sola fuente, no dos copias.



 *   · Los 8 torneos → se leen de `competencias`. No se duplican aquí.



 *   · La galería de fotos → se lee de la misma entrada de `experiencia`.



 *



 * Lo único propio de este bloque es el texto de cabecera, el guion de las



 * habilidades y RAF VESTIGIA, que antes vivía en `proyectos` con



 * `destacado: true` y salía en "Proyectos destacados". Si se dejara en los dos



 * sitios, el mismo nombre se renderizaría dos veces, así que se mueve en vez de



 * duplicarse (D28.3).



 *



 * TODO D28 — PENDIENTE DE CONFIRMAR POR EL USUARIO. Esto no se inventa:



 *   · Qué es RAF VESTIGIA (equipo, robot, año, liga) y cuál es su papel.



 *   · Qué proyectos FLL hay y en qué temporadas.



 *   · Qué hizo exactamente en cada torneo (chasis, intake, shooter, PID...).



 * Por eso `descripcion`, `participacion` y `stack` están fuera: la tarjeta



 * dibuja solo lo que hay, en vez de rellenarse.



 */



export const robotica: Robotica = {



  eyebrow: 'ROBÓTICA',



  titulo: 'No todo lo que construyo vive en una pantalla.',



  subtitulo:



    '6 años entre robótica, código y competencias. 2 como líder de equipo. Hoy, mentor.',



  habilidades: [



    'Arduino',



    'Sensores',



    'Electrónica',



    'Programación de hardware',



    'Automatización',



    'Control de motores',



    'Resolución de problemas',



    'Construcción de prototipos',



    'Investigación',



    'Liderazgo de equipo',



    'Mentoría',



    'C++',



    'Python',



    'Scratch',



    'Diseño 3D',



    'Diseño 2D',



  ],



  proyectos: [



    {



      titulo: 'RAF VESTIGIA',



      // PENDIENTE: confirmar el título. Viene de la lista de candidatos que



      // escribió el usuario en el documento de contenido, no de los datos del



      // sitio. En `experiencia` la robótica aparece como "Robótica" en



      // Fundación Biosbot Robótica (Team Biosbot Colombia), con 6 fotos en



      // `robotica-N.jpg`. Si el nombre correcto es otro, cámbialo aquí.



    },



  ],



  // Australia y México ya están en `competencias` con su ciudad y su puesto.



  // Brasil no: falta saber qué torneo fue y en qué año (D29).



  paises: ['Australia', 'México', 'Brasil'],



  /**



   * Participante → Líder → Mentor.



   *



   * Las fechas y los tres roles son del usuario. Los detalles de cada paso se



   * escribieron a partir de lo que él ya había contado en el resumen (que fue



   * líder entre 2024 y 2026, y que hoy acompaña a nuevos participantes como



   * mentor tras cumplir la edad máxima), no inventados.



   */



  hitosRol: [



    {



      periodo: '2020',



      rol: 'Participante',



      detalle: 'Entro a los equipos de FLL como participante.',



    },



    {



      periodo: '2024',



      rol: 'Líder',



      detalle:



        'Asumí la organización y la coordinación del equipo, y la preparación de competencias y presentaciones.',



    },



    {



      periodo: '2026',



      rol: 'Mentor',



      detalle:



        'Tras cumplir la edad máxima para competir, sigo en la robótica acompañando a quienes empiezan.',



      actual: true,



    },



  ],



/**



   * TODO D29 — ATRIBUCIÓN. LEE ESTO ANTES DE PUBLICAR.



   *



   * Lo que el usuario declaró textualmente es esto:okaokótextualmente es esto:



   *



   *   · Zero Project Award 2024, categoría "tecnología innovadora y educación



   *     inclusiva". Lo recibió LA FUNDACIÓN.



   *   · Reconocimiento del Concejo de Bogotá del 1 de septiembre de 2026,



   *     Proposición 801 de la plenaria, a propuesta del Julián Espinoza



   *     Ortiz. También LA FUNDACIÓN.



   *   · Dos reconocimientos "de la ONU" en tecnología e inclusión.



   *   · Launcher de televisión, entrevistas, y un documental de FIRST LEGO



   *     League.



   *



   * âš  LO MÁS IMPORTANTE DE ESTE BLOQUE



   * Ninguno de estos premios es personal de Rafael. Todos son de la fundación



   * o del equipo. Por eso existe el campo `dirigidoA`: sin él, el sitio



   * diría "reconocimiento de Rafael" sobre un premio que se llevó la



   * fundación, y eso es exactamente el una afirmación que no se



   * sostiene cuando alguien lo busca. Se dice lo que pasó y quién lo recibió.



   *



   * CONFIRMADO POR EL USUARIO (2026-10-05). Lo que queda abierto:



   *   · Los reconocimientos "de la ONU" son UNO, y es el Zero Project Award



   *     2024 que ya está arriba. No se añade segunda tarjeta.



   *   · El Zero Project Award es totalmente un reconocimiento a la



   *     fundación, que es dueña del equipo. `dirigidoA: 'fundacion'` es



   *     correcto y no se toca.



*   · Rafael NO aparece en la entrega: el reconocimiento entero es de la



    *     fundación.



   *   · Los canales de TV fueron varios, pero el usuario no recuerda cuáles.



   *     Se conserva 'Varios canales' porque el hecho está confirmado; los



   *     nombres concretos no se inventan.



   *   · El documental de FLL saldrá en NETFLIX. El título aún no se sabe,



   *     así que la tarjeta no lo nombra.



   */



reconocimientos: [



    {



      titulo: 'Zero Project Award 2024',



      /* `entidad` no se pone: el nombre del premio ya dice quién lo otorga, y



         escribir "Zero Project Award" en las dos líneas repetía el mismo texto



         dos veces seguidas. Aquí no se rellena con "Zero Project" solo para



         llenar el hueco.







         Confirmado por el usuario: es un reconocimiento entero a la fundación,



         que es dueña del equipo. Rafael no aparece en la entrega. Por eso



         `dirigidoA` sigue siendo 'fundacion'. */



      periodo: '2024',



      detalle:



        'Galardón internacional en la categoría de tecnología innovadora y educación inclusiva, por un proyecto de inclusión social a través de la robótica.',



      dirigidoA: 'fundacion',



    },



    {



      titulo: 'Reconocimiento oficial a la Fundación Biosbot Robótica',



      entidad: 'Concejo de Bogotá',



      periodo: '1 de septiembre de 2026',



      detalle:



        'Proposición 801, aprobada por la plenaria del Concejo a propuesta del concejal Julián Espinoza Ortiz. Distingue la labor de la fundación en la inclusión y el desarrollo de niños y jóvenes con autismo a través de la robótica.',



      dirigidoA: 'fundacion',



    },



    // Los reconocimientos "de la ONU" son UNO, no dos: el Zero Project Award



    // 2024 de arriba. Confirmado por el usuario, así que no se añade una



    // segunda tarjeta. Ver la nota de atribución de arriba.



  ],



  /**



   * La organización detrás de los números. Va aparte porque sus credenciales



   * (NASA, Zero Project) son de la fundación, y mezcladas con los logros de



   * Rafael se leerían como de él.



   */



  fundacion: {



    nombre: 'Fundación Biosbot Robótica',



    marca: 'Team Biosbot Colombia',



    descripcion:



      'Socios oficiales autorizados de NASA ASTRO CAMP en Colombia. Compiten y preparan a niños y jóvenes en torneos nacionales e internacionales de robótica, entre ellos FIRST LEGO League.',



    logo: 'logo-fundacion.jpg',



    /** Texto alternativo del logo. Si el nombre ya aparece al lado, se describe. */



    logoAlt: 'Logotipo de la Fundación Biosbot Robótica',



    instagram: 'Team Biosbot',



    // PENDIENTE: el usuario dio el nombre de la cuenta, no la URL. Sin URL



    // no hay enlace; con una inventada, enlace roto.



    instagramUrl: undefined,



  },



  medios: [



    {



      titulo: 'Team Biosbot clasifica a la final nacional en SUBMERGED',



      entidad: 'Instituto UNNO · UNIMINUTO',



      periodo: 'Diciembre de 2024',



      detalle:



        'El equipo aparece clasificado a la final nacional 2024–2025 en las categorías Explore y Challenge, tras las regionales de Bogotá.',



      enlace:



        'https://unno.uniminuto.edu/stem-emocion-y-diversion-ninas-ninos-y-jovenes-brillantes-trabajan-en-la-solucion-de-retos-globales-en-first-lego-league-colombia-submerged/',



      dirigidoA: 'equipo',



    },



    {



      titulo: 'Team Biosbot representó a Colombia en el Asia Pacific Open Championship',



      entidad: 'Instituto UNNO · UNIMINUTO',



      periodo: 'Julio de 2024',



      detalle:



        'Crónica del viaje a Sídney (Australia), del 4 al 7 de julio de 2024, y del premio Zero Project recibido por la fundación.',



      enlace:



        'https://unno.uniminuto.edu/team-biosbot-una-apuesta-por-la-inclusion-social-a-traves-de-la-robotica/',



      dirigidoA: 'equipo',



    },



    {



      titulo: 'Tercer lugar en la final nacional de FIRST LEGO League Colombia',



      entidad: 'Instituto UNNO · UNIMINUTO',



      periodo: 'Marzo de 2024',



      detalle:



        'La final de la temporada Masterpiece: Team Biosbot de Bogotá quedó en tercer lugar y ganó cupo a un open internacional.',



      enlace:



        'https://unno.uniminuto.edu/emocion-y-creatividad-en-la-final-nacional-de-first-lego-league-colombia/',



      dirigidoA: 'equipo',



    },



    {



      titulo: 'La Fundación Biosbot recibe el premio Zero Project',



      entidad: 'Instituto UNNO · UNIMINUTO',



      periodo: 'Febrero de 2024',



      detalle:



        'El 23 de febrero, la fundación fue galardonada en la categoría Tecnología y Proyecto Innovador para la Inclusión Social.',



      enlace:



        'https://unno.uniminuto.edu/equipo-ganador-de-first-lego-league-recibe-premio-zero-project/',



      dirigidoA: 'fundacion',



    },



    {



      titulo: 'Campeones nacionales de FIRST LEGO League y rumbo a Brasil',



      entidad: 'Revista Semana',



      periodo: '22 de julio de 2022',



      detalle:



        'Reportaje sobre el equipo campeón de la temporada Cargo Connect y su búsqueda de fondos para el Open Internacional de Río de Janeiro.',



      enlace:



        'https://www.semana.com/nacion/articulo/jovenes-con-sindrome-de-asperger-autismo-y-labio-leporino-buscan-fondos-para-representar-a-colombia-en-torneo-de-robotica/202200/',



      dirigidoA: 'equipo',



    },



    {



      titulo: 'Team Biosbot, la robótica colombiana que compitió en Brasil',



      entidad: 'Impacto TIC',



      periodo: '25 de julio de 2022',



      detalle:



        'Perfil del club y del origen de Biosbot como proyecto de inclusión, tras quedar campeón nacional en Cargo Connect.',



      enlace:



        'https://impactotic.co/personas/team-biosbot-robotica-e-inclusion-imagen-de-colombia-en-brasil/',



      dirigidoA: 'equipo',



    },



    {



      titulo: 'Apariciones en televisión',



      entidad: 'Varios canales',



      // El usuario confirma que fueron varios canales, pero no recuerda



      // cuáles ni el año. Se conserva 'Varios canales': el hecho está



      // confirmado y los nombres no se inventan. Si en algún momento se



      // recuerdan, este es el sitio donde se desglosan.



    },



    {



      titulo: 'Entrevistas',



      entidad: 'Robótica y tecnología',



      // El usuario describe así las entrevistas: a canales, fundaciones y



      // organizaciones que apoyan la robótica en Colombia y en el mundo.



      // Sin fecha ni enlace porque no los tiene localizados.



    },



    {



      titulo: 'Participación en el documental',



      entidad: 'FIRST LEGO League · Netflix',



      // Saldrá en Netflix, pero aún no se conoce el título ni la fecha. Por



      // eso la tarjeta no nombra el documental ni enlaza a nada: se actualizará



      // cuando exista el enlace real.



    },



  ],



};







/**



 * Tecnologías y herramientas — divididas en "Uso a diario" y



 * "Conocimientos básicos" para no presentar como dominio lo que todavía no



 * respalda un proyecto público.



 *



 * SOLO TECNOLOGÍAS DE DESARROLLO: lenguajes, frameworks, bases de datos,



 * control de versiones, sistemas operativos y CAD. Las herramientas de



 * productividad, el diseño gráfico y los asistentes de IA se dejan fuera:



 * la IA se menciona como apoyo al trabajo en "Sobre mí", no como stack.



 *



 * FUENTES DE ICONOS:



 *   1. `slug` → Simple Icons, teñido del color de acento:



 *      https://cdn.simpleicons.org/<slug>/ffba08



 *   2. `di`   → Devicon, para lo que Simple Icons no tiene:



 *      https://cdn.jsdelivr.net/gh/devicons/devicon/icons/<di>/<di>-original.svg



 *      Hoy: Java, PowerShell y VS Code.



 *   3. `icono` → SVG local en `public/img/logos/`. Solo Windows sigue en uso;



 *      se lee con `withBase()` para no romper la ruta en GitHub Pages.



 *



 * âš  Un logo es una afirmación: `nivel: 'basico'` mantiene la afirmación honesta.



 */



export const stack: Tecnologia[] = [



  // Uso a diario



  { nombre: 'HTML', categoria: 'tecnologia', slug: 'html5' },



  { nombre: 'CSS', categoria: 'tecnologia', slug: 'css' },



  { nombre: 'JavaScript', categoria: 'tecnologia', slug: 'javascript' },



  { nombre: 'Python', categoria: 'tecnologia', slug: 'python' },



  { nombre: 'PHP', categoria: 'tecnologia', slug: 'php' },



  { nombre: 'React', categoria: 'tecnologia', slug: 'react' },



  { nombre: 'Astro', categoria: 'tecnologia', slug: 'astro' },



  { nombre: 'Node.js', categoria: 'tecnologia', slug: 'nodedotjs' },



  { nombre: 'XAMPP', categoria: 'herramienta', slug: 'xampp' },



  { nombre: 'MySQL', categoria: 'base-de-datos', slug: 'mysql' },



  { nombre: 'SQLite', categoria: 'base-de-datos', slug: 'sqlite' },



  { nombre: 'Arduino', categoria: 'herramienta', slug: 'arduino' },



  { nombre: 'AutoCAD 2D y 3D', categoria: 'herramienta', slug: 'autocad' },



  { nombre: 'Git', categoria: 'herramienta', slug: 'git' },



  { nombre: 'GitHub', categoria: 'plataforma', slug: 'github' },



  { nombre: 'Bash', categoria: 'herramienta', slug: 'gnubash' },



  { nombre: 'PowerShell', categoria: 'herramienta', di: 'powershell' },



  { nombre: 'Linux', categoria: 'plataforma', slug: 'linux' },



  { nombre: 'Windows', categoria: 'plataforma', icono: 'img/logos/windows.svg' },



  { nombre: 'VS Code', categoria: 'herramienta', di: 'vscode' },







  // Conocimientos básicos (sin proyecto público que los respalde todavía)



  { nombre: 'TypeScript', categoria: 'tecnologia', slug: 'typescript', nivel: 'basico' },



  { nombre: 'Java', categoria: 'tecnologia', di: 'java', nivel: 'basico' },



  { nombre: 'C', categoria: 'tecnologia', slug: 'c', nivel: 'basico' },



  { nombre: 'C++', categoria: 'tecnologia', slug: 'cplusplus', nivel: 'basico' },



  { nombre: 'Dart', categoria: 'tecnologia', slug: 'dart', nivel: 'basico' },



  { nombre: 'Android Studio', categoria: 'herramienta', slug: 'androidstudio', nivel: 'basico' },



  { nombre: 'Kali Linux', categoria: 'plataforma', slug: 'kalilinux', nivel: 'basico' },



];







/**



 * PROYECTOS DE SOFTWARE.



 *



 * Las catorce tarjetas tienen descripción, problema, funcionalidades y stack;



 * FinovaTech, AutoAlDía, CursoTracker, GYM Control, RDV SYSTEMS y Reaction Race



 * tienen `imagen`. No hay diagramas.



 *



 * Siete tarjetas enlazan su repo real; las siete prácticas académicas (tres



 * webs, tres scripts Python y una evidencia PHP) no tienen repo público. RDV



 * SYSTEMS también tiene demo pública. No queda `demoPendiente`.



 *



 * RAF VESTIGIA vive en `robotica.proyectos`, su sitio natural. No se duplica



 * aquí: la sección "Proyectos" lo señala y el contador de Estadísticas lo suma.



 */



export const proyectos: Proyecto[] = [



  {



    titulo: 'CursoTracker',



    destacado: true,



    estado: 'SaaS · Fase 09: evaluación',



    imagen: 'img/proyectos/cursotracker.webp',



    descripcion:



      'SaaS multi-tenant para colegios y academias que gestiona estudiantes, cursos y notas y genera reportes y evidencias académicas en PDF/Excel. Web responsive, accesible desde cualquier dispositivo.',



    problema:



      'La gestión académica repartida entre hojas y documentos dificulta consolidar notas, asistencia y evidencias por centro. CursoTracker reúne esos datos con roles y aislamiento por institución.',



    funcionalidades: [



      'CRUD de estudiantes, cursos, períodos, asignaturas y usuarios',



      'Carga de notas por clase, período y corte, y asistencia diaria',



      'Reportes PDF/Excel: boletín por estudiante, sábana por curso y estadísticas',



      'Roles para SuperAdmin, Rector, Coordinador, Docente, Estudiante, Padre y Secretario',



    ],



    participacion:



      'Desarrollé el MVP completo: modelo de datos, autenticación, roles, CRUDs, carga de notas, reportes, pruebas y despliegue en red local.',



    seguridad: [



      'Auth.js con JWT, bcryptjs y validación Zod en los formularios.',



      'Permisos por rol: el docente ve solo sus clases, el estudiante su boletín y el padre solo los de sus hijos.',



      'Aislamiento multi-tenant verificado: rector ajeno 404 y padre ajeno 403.',



      'AuditLog en cada exportación y backup/ restauración documentada con mysqldump.',



    ],



    arquitectura: [



      'Next.js 16 App Router, React 19, TypeScript y Tailwind 4.',



      'Prisma 6 + MySQL/MariaDB; modelo v2 con UUID, Estudiante = Usuario + perfil y CursoAsignaturaDocente.',



      'Sesión con centroId y escala de calificación configurable por centro.',



    ],



    calidad: [



      'tsc 0, eslint 0, vitest 3/3 y next build OK.',



      'Smoke test 22/22 por rol y login de 5 roles demo con /panel 200.',



      '6 exportaciones validadas por magic bytes (PK xlsx, %PDF) y UTF-8; restauración probada 85/85 filas.',



    ],



    bitacora: [



      'Sesión con cookie inválida resuelta: el proxy valida el JWE y limpia la cookie.',



      'Backup diario a las 23:00 con retención de 30 días y health check HTTP+BD en verde.',



      'Auditoría npm documentada: 1 vulnerabilidad alta en xlsx sin fix disponible.',



    ],



    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Prisma', 'MySQL', 'Auth.js', 'Zod'],



    repositorio: 'https://github.com/JRafael1012/CursoTracker',



  },



  {



    titulo: 'AutoAlDía',



    destacado: true,



    estado: 'App móvil · Android',



    imagen: 'img/proyectos/autoaldia-inicio.webp',



    descripcion:



      'Aplicación móvil en Flutter para administrar uno o varios vehículos de forma offline-first: perfil, combustible, mantenimiento, gastos, documentos, seguros, impuestos, tuning y avisos. Todo se guarda en SQLite dentro del teléfono: sin servidor, sin nube y sin cuentas.',



    problema:



      'Llevar el control de un vehículo entre notas, recibos y recordatorios dispersos hace difícil saber cuándo darle servicio o cuánto se ha gastado. La app concentra ese historial en el dispositivo.',



    funcionalidades: [



      'Registro de vehículos, combustible, mantenimiento y gastos con resúmenes',



      'Papelería, seguros, impuestos, préstamos, pagos recurrentes y presupuestos',



      'Notificaciones locales y respaldo/restauración de la base de datos',



      'PIN de bloqueo y modo claro/oscuro en Android',



    ],



    participacion:



      'Proyecto de aprendizaje desarrollado en Dart y Flutter: diseño de la app, capa de datos, lógica de negocio, interfaz, pruebas y documentación de decisiones.',



    seguridad: [



      'PIN opcional con hash HMAC-SHA256, sal por usuario y 100 000 iteraciones, calculado en isolate.',



      '5 intentos fallidos bloquean la app con espera creciente; el contador vive en SQLite, no en memoria.',



      'Sin cuentas ni nube: la información permanece en SQLite local; el README documenta por qué no se añadió cifrado.',



    ],



    arquitectura: [



      'Flutter 3.41 con Riverpod, Drift (SQLite), Material 3 y esquema versionado v12.',



      '26 tablas y 22 DAOs; las cifras viven en docs/arquitectura.md §9 y un test las comprueba contra el código.',



      'Offline-first con migraciones versionadas y borrados en cascada dentro de transacciones en los DAOs.',



    ],



    calidad: [



      '221 pruebas en 27 archivos y flutter analyze sin issues, según el README y docs/arquitectura.md §9.',



      'Suite con base de datos real en disco, sin mocks de infraestructura.',



      'Test de ida y vuelta de respaldo/restauración y 14 capturas de diseño.',



    ],



    bitacora: [



      'Rendimiento por tanque lleno y costo por km calculados con las mismas cargas, sin guardar datos derivados.',



      'Las fotos se copian al almacenamiento permanente y se borran junto a su registro.',



      'Decisiones rechazadas también documentadas en `plans/`: cifrado, biometría y formato de respaldo.',



    ],



    stack: ['Dart', 'Flutter', 'Riverpod', 'Drift', 'SQLite', 'Material 3', 'Android'],



    repositorio: 'https://github.com/JRafael1012/AutoAlDia',



  },



  {



    titulo: 'FinovaTech',



    destacado: true,



    estado: 'Proyecto final · SENA',



    imagen: 'img/proyectos/finovatech.webp',



    descripcion:



      'Sistema de finanzas personales para estudiantes de bachillerato: registra ingresos y gastos, controla el presupuesto mensual, genera alertas y permite agendar sesiones. Aplicación web con HTML/CSS/JS, Flask y MySQL, desarrollada por RDV Systems.',



    problema:



      'Sin un registro central, un estudiante no puede saber cuánto le entra, cuánto le sale ni cuándo se pasa del presupuesto. FinovaTech reúne movimientos, presupuesto y notificaciones en un solo lugar.',



    funcionalidades: [



      'Registro de ingresos y gastos con filtros y paginación en MySQL',



      'Presupuesto mensual, notificaciones y supervisión de padres',



      'Agendamiento de sesiones con validación de fecha, hora y categoría',



      'Reportes con exportación CSV, PDF y gráfico PNG',



    ],



    participacion:



      'Participé en el proyecto final de la formación SENA: modelo de datos, lógica de negocio, interfaz, seguridad y suite de pruebas.',



    seguridad: [



      'Contraseñas cifradas con werkzeug.security y CSRF por sesión validado con hmac.compare_digest.',



      'SQL parametrizado con %s, nombres de tabla en lista blanca y filtros por propietario en la base de datos.',



      'Cookies HttpOnly + SameSite=Lax, rotación de sesión y cabeceras CSP, X-Frame-Options y nosniff.',



      'Bloqueo anti fuerza bruta y bitácora de accesos visible solo para administradores.',



    ],



    arquitectura: [



      'MySQL con 11 tablas, triggers, procedimientos y una vista; modelo documentado en docs/MODELO_DATOS.md.',



      'Flask con fábrica create_app y blueprints por dominio: panel, registros, notificaciones, perfil, supervisión, bitácora y recuperación.',



      'Reportes generados con sp_generar_reporte y descarga de CSV, PDF y gráfico PNG desde /reportes.',



    ],



    calidad: [



      'Suite única de 29 pruebas en tests/test_finovatech.py: flujo general y CP-01 a CP-06 de la actividad SENA.',



      'Casos límite: montos no numéricos, NaN o inf; fechas mal formadas; textos fuera de longitud; validación del agendamiento.',



      'Coherencia del presupuesto en /panel, alta persistida en /lista y rechazo de POST sin token CSRF.',



    ],



    bitacora: [



      'RF-15: filtros q/tipo y paginación de 10 en 10 resueltos en MySQL.',



      'Normalización de correo y usuario con strip/lower al registrar y autenticar.',



      'Separación entre blueprints, modelos y plantillas; el cierre de sesión es POST con CSRF, nunca GET.',



    ],



    stack: ['Python', 'Flask', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'Git'],



    distincion:



      'Graduado con Honores · Mejor Proyecto Final de Promoción (Ficha 3154526) y Representante Institucional en la Muestra de Proyectos de Articulación SENA 2026 (CENIGRAF)',



    repositorio: 'https://github.com/RDVSYSTEMS/FinovaTech-',



  },



  {



    titulo: 'RDV SYSTEMS — Web corporativa',



    imagen: 'img/proyectos/rdvsystems.webp',



    estado: 'Sitio corporativo · GitHub Pages',



    descripcion:



      'Sitio de presentación para RDV SYSTEMS con servicios de presencia digital, software a la medida y soporte TI, precios estimados, portafolio, testimonios y contacto por WhatsApp.',



    problema:



      'Un negocio técnico necesita explicar con claridad qué ofrece, cuánto cuesta y cómo contactarlo. La web convierte esa información en una landing completa y adaptable a móvil.',



    funcionalidades: [



      'Hero con propuesta de valor, CTA de cotización y cifras del negocio',



      'Secciones de servicios, precios estimados, para quién, nosotros y proceso',



      'Portafolio con FinovaTech, Tungig Store y CursoTracker',



      'Formulario de contacto que abre WhatsApp con honeypot anti-spam y chat flotante',



    ],



    participacion:



      'Desarrollé la web completa en HTML, CSS y JavaScript, con SEO básico, PWA manifest, menú móvil, animaciones y despliegue en GitHub Pages.',



    seguridad: [



      'Formulario con honeypot anti-spam: los bots se ignoran sin mostrar error.',



      'Enlaces externos de WhatsApp usan rel="noopener" y apertura en pestaña nueva.',



      'Incluye robots.txt y site.webmanifest para indexación e instalación como app.',



    ],



    arquitectura: [



      'HTML semántico con secciones ancladas y CSS minificado en css/style.min.css; la fuente legible está en style.css.',



      'JavaScript vanilla con IntersectionObserver, menú accesible con aria-expanded y contadores animados.',



      'Despliegue estático en GitHub Pages mediante workflow de GitHub Actions.',



    ],



    calidad: [



      'Sitio publicado verificado: HTTP 200 en https://rdvsystems1012-oss.github.io/rdvsystems/.',



      'Favicon en varios tamaños, site.webmanifest y meta tags SEO/Open Graph.',



      'Las animaciones reveal, contadores y tilt 3D incluyen respeto a prefers-reduced-motion en los contadores.',



    ],



    bitacora: [



      'El formulario arma el mensaje con nombre, negocio y texto antes de abrir WhatsApp.',



      'El menú móvil actualiza aria-expanded y aria-label al abrir y cerrar.',



      'El footer muestra el año dinámico y mantiene copyright y redes en una misma línea.',



    ],



    stack: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Pages', 'GitHub Actions', 'SEO', 'PWA'],



    demo: 'https://rdvsystems1012-oss.github.io/rdvsystems/',



    demoEtiqueta: 'Ver sitio',



    repositorio: 'https://github.com/rdvsystems1012-oss/rdvsystems',



  },



  {



    titulo: 'GYM Control',



    imagen: 'img/proyectos/gym.webp',



    estado: 'Web · v2.0',



    descripcion:



      'Aplicación web en Python (Flask) y MySQL para administrar un gimnasio: registro de clientes, inicio de sesión por correo, tres roles con permisos y gestión de reservas de entrenamientos con aprobación del administrador.',



    problema:



      'Coordinar entrenadores, horarios y solicitudes por mensajes o hojas sueltas duplica reservas y deja estados poco claros. El sistema centraliza la solicitud, la aprobación y el seguimiento de cada sesión.',



    funcionalidades: [



      'Registro de clientes y login por correo con roles de administrador, entrenador y cliente',



      'Reserva directa (Modalidad A) o asignada por el gimnasio (Modalidad B)',



      'Aprobación o rechazo con motivo y asignación de entrenador por el administrador',



      'Agenda del entrenador, disponibilidad semanal y sesiones completadas o canceladas',



    ],



    participacion:



      'Desarrollé la aplicación Flask, las reglas de negocio de reservas, el esquema MySQL, las validaciones por rol y la documentación técnica del sistema.',



    seguridad: [



      'Contraseñas cifradas con hash de Werkzeug y sesiones protegidas.',



      'Validaciones en backend y permisos por rol en cada flujo: administrador, entrenador y cliente.',



      'Solo el administrador crea entrenadores; quien se registra desde /registro queda como cliente.',



    ],



    arquitectura: [



      'Flask con módulos separados para usuarios, disponibilidad y reservas, además de configuración y seguridad propias.',



      'MySQL administrado en XAMPP con el esquema completo en database/schema.sql.',



      'Estados de reserva: Pendiente → Aprobada/Rechazada → Completada/Cancelada.',



    ],



    calidad: [



      'Prueba de humo de los 3 roles: login, reserva directa, bloqueo de horarios duplicados, rechazo, aprobación, asignación, completar y cancelar.',



      'Script scripts/verificar.py para diagnosticar conexión y reglas del sistema.',



      'Documentación completa función por función en docs/DOCUMENTACION_COMPLETA.md.',



    ],



    bitacora: [



      'El horario queda bloqueado mientras la solicitud está pendiente y se libera al rechazar o cancelar.',



      'En Modalidad B se separa la elección de horario de la asignación de entrenador.',



      'Interfaz con Jinja2 y guía de ejecución en Windows con XAMPP y Flask.',



    ],



    stack: ['Python', 'Flask', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'Git'],



    repositorio: 'https://github.com/JRafael1012/GymControl',



  },



  {



    titulo: 'Nexfin Jr',



    imagen: 'img/proyectos/nexfinjr.webp',





    estado: 'Bot de Telegram · Prototipo',



    descripcion:



      'Bot de Telegram en Python que consulta Yahoo Finance y envía reportes de mercado global, S&P 500 y Colombia con gráficos y una recomendación basada en reglas.',



    problema:



      'Seguir divisas, criptomonedas, acciones y materias primas en varias fuentes es lento. Nexfin Jr reúne esos datos en un solo reporte periódico con una lectura rápida del mercado.',



    funcionalidades: [



      'Comando /start con presentación del asistente financiero',



      'Reporte cada 30 minutos con USD/COP, EUR/USD, BTC/USD, ETH/USD, oro y petróleo',



      'Listado del S&P 500 desde Wikipedia con fallback y lista base de la BVC',



      'Gráfico de barras de variaciones y recomendación según promedios global, S&P 500 y Colombia',



    ],



    participacion:



      'Implementé el bot en Python con python-telegram-bot, yfinance, pandas y matplotlib, incluyendo el cálculo de variaciones, el gráfico y el envío automático al chat.',



    seguridad: [



      'Token de Telegram y chat ID se leen desde variables de entorno; no se publican credenciales.',



      'Las consultas de mercado tienen manejo de excepciones para omitir tickers sin datos sin detener el reporte.',



      'El fallback del S&P 500 mantiene el reporte operativo si Wikipedia no responde.',



    ],



    arquitectura: [



      'Python con python-telegram-bot para el bot, yfinance para cotizaciones, pandas para tablas y matplotlib para gráficos.',



      'El listado del S&P 500 se obtiene con pandas.read_html desde Wikipedia y cae a 5 símbolos si falla.',



      'El gráfico se genera en memoria con BytesIO y se envía como foto al mismo chat.',



    ],



    calidad: [



      'Sintaxis verificada con py_compile en los dos módulos publicados.',



      'Cada ticker se salta si no tiene dos días de historia, evitando promedios con datos incompletos.',



      'Documento por fases: base del bot, análisis de noticias, consejero adaptativo e interfaz; las fases IA/web quedan planeadas, no implementadas.',



    ],



    bitacora: [



      'La recomendación compara promedios con un umbral de ±0,5% para indicar oportunidad, cautela o estabilidad.',



      'HORA_ENVIO aparece desactivada en la configuración; el envío real se controla con el bucle de 30 minutos.',



      'El documento de fases prevé marca y versión 2.0 en la nube como expansión futura.',



    ],



    stack: ['Python', 'Telegram', 'python-telegram-bot', 'yfinance', 'pandas', 'matplotlib'],



    repositorio: 'https://github.com/JRafael1012/Nexfin-JR',



  },



  {



    titulo: 'Reaction Race',



    estado: 'Proyecto en equipo · Local',



    imagen: 'img/proyectos/reaction-race.webp',



    descripcion:



      'Sistema local de competición de tiempo de reacción para dos jugadores, inspirado en las salidas de Fórmula 1. Funciona en el navegador con teclado y está preparado para conectarse a un Arduino UNO por USB/Serial.',



    problema:



      'Probar reflejos entre dos personas exigía un cronómetro manual y una señal visual improvisada. El proyecto unifica semáforo, medición, ganador e historial.',



    funcionalidades: [



      'Secuencia de luces roja, amarilla, verde y blanca con detección de salidas falsas',



      'Medición con performance.now(), ganador/perdedor o empate y estadísticas',



      'Historial persistente en localStorage',



      'Firmware Arduino UNO y puente Web Serial',



    ],



    participacion:



      'Proyecto en equipo con Camilo Orjuela, Daniel Conde y Dilman Celis; trabajamos la interfaz web, la lógica de carrera y el protocolo Serial.',



    seguridad: [



      'Las teclas A y L solo responden mientras hay una carrera activa.',



      'La web funciona sin Internet ni dependencias externas; el historial queda en el navegador.',



    ],



    arquitectura: [



      'HTML5, CSS3 y JavaScript vanilla sin frameworks; localStorage guarda historial y nombres.',



      'handlePlayerReaction centraliza la reacción y handleArduinoMessage queda listo para mensajes Serial.',



      'Firmware en arduino/ReactionRace.ino con pines fijos y eventos como SYSTEM_READY, RACE_START y RACE_FINISHED.',



    ],



    calidad: [



      'Protocolo Serial documentado con tiempos en milisegundos, salidas falsas, ganador y empate.',



      'Guía de conexión y puesta en marcha con Arduino UNO a 115200 baudios.',



    ],



    bitacora: [



      'La secuencia de luces es idéntica en la web y en Arduino.',



      'Web Serial exige localhost o HTTPS; por eso la guía incluye python -m http.server 8000 --bind 127.0.0.1.',



    ],



    stack: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage', 'Web Serial', 'Arduino', 'C++'],



    repositorio: 'https://github.com/JRafael1012/-Reaction-Race',



  },



  {



    titulo: 'Buscaminas Web',



    imagen: 'img/proyectos/juego.webp',







    estado: 'Web estática · Proyecto académico',



    descripcion:



      'Implementación de Buscaminas en HTML, CSS y JavaScript con tres niveles, primera jugada segura, banderas, temporizador, sonidos y récord local por dificultad.',



    problema:



      'Un juego clásico sirve para practicar lógica de tablero, eventos y estado en JavaScript sin frameworks. Esta versión añade dificultades y feedback visual y sonoro.',



    funcionalidades: [



      'Niveles fácil 9x9/10 minas, medio 16x16/40 y difícil 20x20/99',



      'Clic izquierdo para revelar y clic derecho para colocar banderas',



      'Primera jugada segura, expansión de celdas vacías y contador de minas',



      'Temporizador, modal de victoria o derrota y récord por dificultad',



    ],



    participacion:



      'Desarrollé la clase Minesweeper con generación del tablero, cálculo de minas vecinas, revelado recursivo y control de eventos del DOM.',



    seguridad: [



      'El juego es completamente local: no hay servidor ni envío de datos.',



      'El contador de minas se deriva de las banderas colocadas y se actualiza en cada acción.',



    ],



    arquitectura: [



      'Clase Minesweeper que encapsula tablero, estado del juego, temporizador y sonidos.',



      'El tablero se renderiza dinámicamente y se regenera al cambiar dificultad o reiniciar.',



      'Cuatro efectos MP3 locales para clic, bandera, explosión y victoria.',



    ],



    calidad: [



      'Sintaxis verificada con node --check en script.js.',



      'La primera jugada se regenera si cae sobre una mina, evitando perder al azar.',



      'Los récords se guardan por nivel con las claves record_easy, record_medium y record_hard.',



    ],



    bitacora: [



      'El revelado de celdas vacías usa recursión sobre las ocho celdas vecinas.',



      'El modal distingue derrota y victoria; al ganar se detiene el temporizador y se guarda el récord.',



      'La interfaz incluye selector de dificultad, contador de minas y temporizador.',



    ],



    stack: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage', 'Web Audio'],



  },



  {



    titulo: 'Quiz de Mecánica Automotriz',



    imagen: 'img/proyectos/quiz.webp',



    estado: 'Web estática · Proyecto académico',



    descripcion:



      'Quiz interactivo de 15 preguntas sobre carros, motos y camiones con navegación entre preguntas, puntaje, mensaje según el nivel y gráfico de aciertos y errores.',



    problema:



      'Repasar conceptos de mecánica sin retroalimentación inmediata dificulta detectar fallos. El quiz entrega un puntaje final y un resumen visual al terminar.',



    funcionalidades: [



      '15 preguntas de mecánica automotriz con opciones seleccionables',



      'Botones Siguiente y Anterior con barra de progreso',



      'Puntaje final con mensaje según porcentaje y opción de reinicio',



      'Gráfico de aciertos y errores con Chart.js',



    ],



    participacion:



      'Implementé la interfaz, el banco de preguntas, la navegación, el cálculo de puntaje y la vista de estadísticas en JavaScript puro.',



    seguridad: [



      'Todo el quiz se ejecuta en el navegador; no requiere backend ni envío de datos.',



      'La selección se valida antes de avanzar: no permite seguir sin elegir una opción.',



    ],



    arquitectura: [



      'HTML con contenedor del quiz y sección de estadísticas oculta hasta el final.',



      'preguntas.js separa el banco de preguntas, script.js controla el flujo y estadisticas.js dibuja la gráfica.',



      'Chart.js se carga por CDN y los resultados se mantienen en memoria durante la sesión.',



    ],



    calidad: [



      'Sintaxis verificada con node --check en preguntas.js, script.js y estadisticas.js.',



      'Corregí una referencia sobrante en estadisticas.js que impedía cargar la gráfica.',



      'El reinicio limpia respuestas, resultados y puntaje antes de volver a la primera pregunta.',



    ],



    bitacora: [



      'La carpeta de origen menciona ICFES, pero el contenido real del quiz es mecánica automotriz.',



      'Los mensajes van de “Sigue estudiando” a “Maestro Mecánico” según el porcentaje obtenido.',



      'El gráfico muestra aciertos y errores en porcentaje con escala de 0 a 100.',



    ],



    stack: ['HTML5', 'CSS3', 'JavaScript', 'Chart.js'],



  },



  {



    titulo: 'Panel de Estudio ICFES',



    imagen: 'img/proyectos/ifec.webp',



    estado: 'Web estática · Proyecto académico',



    descripcion:



      'Panel de estudio en HTML, CSS y JavaScript para organizar la preparación del ICFES: tareas con progreso, registro de horas por materia y estadísticas en barras.',



    problema:



      'Preparar un examen sin un lugar único para tareas y horas de estudio dificulta medir el avance. Este panel guarda el progreso en el navegador y lo muestra con reloj, calendario y gráfico.',



    funcionalidades: [



      'Barra lateral con vistas de Tareas, Estadísticas y Plan ICFES',



      'Alta, finalización y borrado de tareas con barra de progreso',



      'Registro de horas por materia con localStorage',



      'Gráfico de barras con Chart.js y reloj/fecha en vivo',



    ],



    participacion:



      'Construí la interfaz y la lógica en JavaScript puro, incluido el guardado local y la vista de estadísticas con Chart.js.',



    seguridad: [



      'No envía datos a servidores: tareas y horas quedan en localStorage del navegador.',



      'Valida que las horas sean mayores a cero antes de guardar una sesión de estudio.',



    ],



    arquitectura: [



      'HTML fijo con barra lateral, contenido dinámico y widgets de calendario/reloj.',



      'JavaScript organizado por funciones: verTareas, planICFES y verEstadisticas.',



      'Chart.js cargado por CDN para el gráfico de horas por materia.',



    ],



    calidad: [



      'Sintaxis verificada con node --check en app.js.',



      'Datos persistentes entre recargas mediante localStorage.',



      'Interfaz en español con las materias del ICFES: Matemáticas, Lectura crítica, Ciencias, Sociales e Inglés.',



    ],



    bitacora: [



      'Corregí el reloj: sus elementos salieron del contenido reemplazable y ahora se actualizan sin error cada segundo.',



      'El progreso se calcula como tareas finalizadas sobre total y se redondea a enteros.',



    ],



    stack: ['HTML5', 'CSS3', 'JavaScript', 'Chart.js', 'LocalStorage'],



  },



  {



    titulo: 'JRAC Hacker Clock',



    imagen: 'img/proyectos/reloj.webp',



    estado: 'Aplicación de escritorio · Python/Tkinter',



    descripcion:



      'Reloj de escritorio en Tkinter con estética Matrix, hora de Bogotá, zonas horarias, clima por wttr.in, alarma configurable y animación en canvas.',



    problema:



      'Un reloj de escritorio sirve para practicar interfaces gráficas, hilos y consumo de APIs sin bloquear la interfaz.',



    funcionalidades: [



      'Hora grande en Bogotá y fecha en vivo',



      'Hora de New York y Tokio con ZoneInfo',



      'Clima de Bogotá consultado cada 10 minutos en un hilo secundario',



      'Alarma HH:MM:SS configurable, beep multiplataforma y animación Matrix',



    ],



    participacion:



      'Construí la interfaz con Tkinter, el bucle de actualización con after(), el hilo del clima y la lógica de alarma.',



    seguridad: [



      'La consulta de clima usa timeout de 5 segundos y muestra mensaje amigable si falla.',



      'Si requests no está instalado, la app indica la dependencia en vez de cerrarse.',



      'Escape cierra la ventana en modo pantalla completa.',



    ],



    arquitectura: [



      'Tkinter con labels, frame de alarma y canvas para la animación.',



      'datetime más ZoneInfo para Bogotá, New York y Tokio.',



      'threading para clima y beep; ventana.after(1000, actualizar) para no bloquear la UI.',



    ],



    calidad: [



      'Sintaxis verificada con py_compile.',



      'El hilo del clima es daemon y se cierra con la ventana.',



      'La alarma usa una bandera para sonar una sola vez por minuto.',



    ],



    bitacora: [



      'La animación Matrix dibuja columnas "01" en verde sobre el canvas.',



      'La hora de alarma se cambia desde un Entry sin reiniciar el programa.',



      'El beep usa winsound en Windows y carácter de campana en Mac/Linux.',



    ],



    stack: ['Python', 'Tkinter', 'ZoneInfo', 'Requests', 'Threading'],



  },



  {



    titulo: 'El Enigma del Valle Perdido',



    imagen: 'img/proyectos/cuento.webp',



    estado: 'Aventura de texto · Python',



    descripcion:



      'Aventura de texto interactiva con tres caminos, acertijos, inventario, energía, finales alternos, logros y sistema de experiencia.',



    problema:



      'Una narrativa ramificada permite practicar control de flujo, validación de entradas y estado del jugador sin interfaz gráfica.',



    funcionalidades: [



      'Tres rutas: sendero del sol, río y bosque, cada una con su acertijo',



      'Inventario dinámico con objetos que se consumen o se combinan',



      'Exploración de zonas, energía limitada y finales según decisiones',



      'Logros, experiencia y tres niveles: Novato, Explorador Experto y Leyenda',



    ],



    participacion:



      'Implementé la historia y sus sistemas en Python: validación sí/no, rutas, inventario, energía, finales secretos y progresión.',



    seguridad: [



      'Valida respuestas sí/no y edad antes de continuar, evitando entradas inválidas.',



      'Las opciones de camino se repiten hasta recibir 1, 2 o 3.',



    ],



    arquitectura: [



      'Funciones por camino: camino_sol, camino_rio y camino_bosque devuelven energía y modifican inventario.',



      'Estado sencillo en variables de inventario, energía, zonas exploradas y experiencia.',



      'Salida por consola con emojis y mensajes narrativos.',



    ],



    calidad: [



      'Sintaxis verificada con py_compile.',



      'Corregí la validación de sí/no para aceptar tildes y mayúsculas.',



      'Corregí una barra invertida sobrante en el mensaje final.',



    ],



    bitacora: [



      'La brújula y el agua se consumen y cambian la energía según la ruta elegida.',



      'La llave dorada tiene prioridad sobre la antigua para evitar finales duplicados.',



      'La combinación de gema solar y pluma encantada desbloquea el Sendero de los Ecos.',



    ],



    stack: ['Python'],



  },



  {



    titulo: 'Calculadora Básica',



    imagen: 'img/proyectos/calculadora.webp',



    estado: 'Script de consola · Python',



    descripcion:



      'Calculadora de consola en Python con menú de suma, resta, multiplicación y división, validación de entrada y control de división por cero.',



    problema:



      'Una calculadora por terminal sirve para practicar entrada de datos, condicionales y bucles con mensajes claros de error.',



    funcionalidades: [



      'Menú con operaciones 1-4 y opción 0 para salir',



      'Lectura de números decimales con reintento si la entrada no es válida',



      'Resultado mostrado junto con la expresión formateada',



      'Manejo explícito de división por cero',



    ],



    participacion:



      'Implementé las funciones obtener_numero, calcular y main para separar validación, operación y menú.',



    seguridad: [



      'Valida el tipo de dato antes de calcular y repite la pregunta si no es número.',



      'La división por cero se detecta antes de operar y muestra un error controlado.',



    ],



    arquitectura: [



      'Funciones separadas para cálculo y validación, reutilizables desde el menú.',



      'Bucle principal con continue para opción inválida y break para salir.',



      'Salida formateada con cajas Unicode y f-strings.',



    ],



    calidad: [



      'Sintaxis verificada con py_compile.',



      'Sin dependencias externas: usa solo la biblioteca estándar.',



      'Flujo completo: elegir operación, ingresar datos, mostrar resultado y repetir.',



    ],



    bitacora: [



      'La validación evita que ValueError interrumpa el programa.',



      'El menú distingue operación inválida de división por cero para dar mensajes distintos.',



      'Los números se manejan como float para admitir decimales.',



    ],



    stack: ['Python'],



  },



  {



    titulo: 'Calculadora PHP — Taller de funciones',



    imagen: 'img/proyectos/calculadoraphp.webp',



    estado: 'Evidencia SENA · PHP',



    descripcion:



      'Ejercicio de PHP que separa las operaciones en una biblioteca de funciones y muestra ejemplos de suma, resta, multiplicación y división.',



    problema:



      'Evidencia del taller “Uso de funciones” para practicar parámetros, valores por defecto, switch y control de división por cero.',



    funcionalidades: [



      'Función operaciones($num1, $num2, $operacion = "S")',



      'Códigos S, R, M y D para cada operación',



      'Valor por defecto de suma si no se envía la operación',



      'Mensajes para división por cero y operación no válida',



    ],



    participacion:



      'Desarrollé la biblioteca de funciones y el script de ejemplos como evidencia del programa Desarrollo Web con PHP del SENA.',



    seguridad: [



      'La división por cero se controla antes de dividir.',



      'Cualquier operación desconocida devuelve “Operación no válida” en vez de fallar.',



    ],



    arquitectura: [



      'index.php incluye biblioteca.php con require_once y muestra los resultados.',



      'biblioteca.php encapsula la lógica en una sola función con switch.',



      'Salida HTML simple con saltos de línea <br>.',



    ],



    calidad: [



      'Lógica dividida en archivo de biblioteca y script de ejemplos.',



      'Cubre las cuatro operaciones y el caso por defecto con los mismos operandos.',



      'Práctica breve y autocontenida, sin dependencias externas.',



    ],



    bitacora: [



      'El encabezado registra desarrollador, programa de formación y evidencia.',



      'Los ejemplos usan 10 y 5 para las cuatro operaciones más la llamada por defecto.',



      'Es una práctica académica breve, no una aplicación con interfaz.',



    ],



    stack: ['PHP', 'SENA'],



  },



];







/**



 * â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•



 *  DATOS CONFIGURABLES — CONTACTO



 * â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•



 *



 *  Este bloque es el ÚNICO sitio donde se tocan las coordenadas de contacto.



 *  Todo lo demás (las tarjetas, el CTA, el `mailto:`) se construye a partir de



 *  aquí, así que no hay URLs repetidas por el código.



 *



 *  · ¿Cambiaste tu número de WhatsApp?  → `whatsappNumber`, línea de abajo.



 *  · ¿Cambiaste tu LinkedIn?             → `linkedinUrl`, línea de abajo.



 *  · ¿Cambiaste tu correo?               → `email`, línea de abajo.



 *



 *  â”€â”€ WhatsApp â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€



 *  `whatsappNumber` es SOLO el número, en formato internacional y SIN `+`,



 *  sin espacios, guiones ni paréntesis. Ejemplo: `573238176273`.



 *



 *  El número no se inventa: es el que ya usaba el Hero en sus redes. Si ya no



 *  es el tuyo, cámbialo aquí y se actualiza la tarjeta de Contacto. La tarjeta



 *  del Hero tiene su propia copia hardcodeada en `Hero.astro`, que no se toca



 *  aquí porque esa sección queda fuera de este trabajo.



 */



export const datosContacto = {



  email: 'rafaelarlant1012@gmail.com',



  githubUrl: 'https://github.com/JRafael1012',



  githubUsername: '@JRafael1012',



  linkedinUrl: 'https://www.linkedin.com/in/rafael-arlant-cortes-b735412b3/',



  whatsappNumber: '573238176273',



  /** Texto que WhatsApp abre ya escrito. Se codifica solo, no a mano. */



  whatsappMessage:



    'Hola Rafael, vi tu portafolio y me gustaría hablar contigo sobre un proyecto.',



} as const;







/** `true` si hay número de WhatsApp con el que construir el enlace. */



export const whatsappConfigurado = datosContacto.whatsappNumber.length > 0;







/**



 * Enlace de WhatsApp con el mensaje ya codificado, o `null` si falta el número.



 * Se construye con `encodeURIComponent` porque el mensaje lleva acentos y signos



 * de interrogación, que romperían la URL si se escribieran a mano.



 */



export const whatsappUrl = whatsappConfigurado



  ? `https://wa.me/${datosContacto.whatsappNumber}?text=${encodeURIComponent(



      datosContacto.whatsappMessage,



    )}`



  : null;







/** Enlace `mailto:` del correo, listo para el CTA. */



export const correoUrl = `mailto:${datosContacto.email}`;







/**



 * El número tal como se lee en la tarjeta, que es distinto de como se usa en



 * la URL: aquí sí lleva `+` y espacios, porque es para ojos humanos. Un número



 * colombiano (57 + 10 dígitos) sale como `+57 323 817 6273`; cualquier otro



 * formato cae en `+573...` sin inventar agrupamientos.



 */



export const whatsappDisplay = (() => {



  const n = datosContacto.whatsappNumber;



  if (!n) return 'Sin número configurado';



  if (/^57\d{10}$/.test(n)) {



    return `+57 ${n.slice(2, 5)} ${n.slice(5, 8)} ${n.slice(8)}`;



  }



  return `+${n}`;



})();







/**



 * PENDIENTE: hay un segundo correo, jonatanarlantcortes14@gmail.com, que



 * puede añadirse como entrada aparte si se quiere publicarlo también.



 */



export const contacto: Contacto[] = [



  {



    label: 'Correo',



    valor: datosContacto.email,



    href: correoUrl,



    descripcion: 'La forma más rápida de contactarme.',



    icono: 'Mail',



    destacado: true,



  },



  {



    label: 'GitHub',



    valor: datosContacto.githubUsername,



    href: datosContacto.githubUrl,



    descripcion: 'Mis proyectos y código.',



    icono: 'Github',



  },



  {



    label: 'LinkedIn',



    valor: 'Rafael Arlant',



    href: datosContacto.linkedinUrl,



    descripcion: 'Perfil profesional.',



    icono: 'Linkedin',



  },



  {



    label: 'WhatsApp',



    valor: whatsappDisplay,



    href: whatsappUrl ?? '#contacto',



    descripcion: 'Hablemos directamente.',



    icono: 'Whatsapp',



  },



];







/**



 * Certificaciones y cursos.



 *



 * La sección Certificaciones está siempre en la página: el usuario quiere el



 * hueco reservado y rellenarlo después. Con este array vacío se muestra un



 * aviso en lugar de tarjetas (src/components/Certificaciones.astro).



 *



 * PENDIENTE: queda sin cargar `certificado-jonatan-rafael-arlant-cortes.pdf`



 * (el PDF es una imagen sin texto); falta el nombre del curso, la institución



 * y el año. Los dos de Coursera ya están cargados con los datos leídos del



 * propio PDF, que es la fuente real.



 */



export interface Certificacion {



  /** Nombre del curso o de la certificación, tal como aparece en el diploma. */



  titulo: string;



  /** Quién la emite: institución, plataforma o empresa. */



  institucion: string;



  /** Año de obtención. Si falta, la tarjeta no pinta el año. */



  anio?: string;



  /**



   * Dónde se ve el certificado. Dos formatos y el componente los distingue:



   *   · `https://...` → enlace externo, se abre en pestaña nueva.



   *   · `certificados/archivo.pdf` → archivo dentro de `public/`, y la ruta



   *     se antepone con `withBase()` para que no dé 404 en GitHub Pages.



   * Si falta, la tarjeta sale sin botón.



   */



  url?: string;



}







export const certificaciones: Certificacion[] = [



  {



    titulo: 'Apropiación de los conceptos en ciberseguridad',



    institucion: 'SENA',



    anio: '2026',



    url: 'certificados/apropiacion-conceptos-ciberseguridad.pdf',



  },



  {



    titulo: 'Trámites legales para la constitución de una empresa',



    institucion: 'SENA',



    anio: '2026',



    url: 'certificados/tramites-legales-constitucion-empresa.pdf',



  },



  {



    titulo: 'Desarrollo web con PHP',



    institucion: 'SENA',



    anio: '2026',



    url: 'certificados/desarrollo-web-php.pdf',



  },



  {



    titulo: 'Transformación de datos en modelos de inteligencia artificial',



    institucion: 'SENA',



    anio: '2025',



    url: 'certificados/transformacion-datos-modelos-ia.pdf',



  },



  {



    titulo: 'Aplicación de herramientas del procesador de texto Microsoft Word',



    institucion: 'SENA',



    anio: '2025',



    url: 'certificados/aplicacion-herramientas-microsoft-word.pdf',



  },



  {



    titulo: 'Cómo resolver problemas y tomar decisiones con eficacia',



    institucion: 'University of California, Irvine (Coursera)',



    anio: '2025',



    url: 'certificados/como-resolver-problemas-y-tomar-decisiones.pdf',



  },



  {



    titulo: 'Blockchain en criptomonedas',



    institucion: 'SENA',



    anio: '2025',



    url: 'certificados/blockchain-en-criptomonedas.pdf',



  },



  {



    titulo: 'Procesos de soporte técnico para el mantenimiento de equipos de cómputo',



    institucion: 'SENA',



    anio: '2025',



    url: 'certificados/procesos-soporte-tecnico-mantenimiento-equipos.pdf',



  },



  {



    titulo: 'Controles y seguridad informática',



    institucion: 'SENA',



    anio: '2025',



    url: 'certificados/controles-seguridad-informatica.pdf',



  },



  {



    titulo: 'AutoCAD 3D',



    institucion: 'SENA',



    anio: '2025',



    url: 'certificados/autocad-3d.pdf',



  },



  {



    titulo: 'Elaboración del presupuesto para el manejo de las finanzas personales',



    institucion: 'SENA',



    anio: '2025',



    url: 'certificados/elaboracion-presupuesto-finanzas-personales.pdf',



  },



  {



    titulo: 'AutoCAD 2D',



    institucion: 'SENA',



    anio: '2025',



    url: 'certificados/autocad-2d.pdf',



  },



  {



    titulo: 'Aspectos básicos: Datos, datos, en todas partes',



    institucion: 'Google (Coursera)',



    anio: '2025',



    url: 'certificados/datos-datos-en-todas-partes.pdf',



  },



  // Queda una ficha en `public/certificados/`



  // (certificado-jonatan-rafael-arlant-cortes.pdf) sin entrada: el PDF es una



  // imagen y no se puede leer el curso; falta el dato real. No se inventa.



];







/**



 * Servicios que ofrece, en modo reducido (D37).



 *



 * El objetivo principal del portafolio es conseguir empleo o prácticas, no



 * clientes, así que la sección es corta y se presenta como "qué sé hacer", no



 * como un catálogo de agencia. Las descripciones son las que propuso el



 * usuario en la guía de portafolio; los iconos son de `lucide-astro`.



 */



export interface Servicio {



  titulo: string;



  descripcion: string;



  /** Icono de `lucide-astro`. Solo existen los seis mapeados en



   *  `Servicios.astro`; no se añade uno nuevo sin mapearlo allí. */



  icono: 'Globe' | 'Code' | 'Database' | 'Workflow' | 'Wrench' | 'ShieldCheck';



}







export const servicios: Servicio[] = [



  {



    titulo: 'Desarrollo web',



    descripcion: 'Interfaces responsivas, consumo de APIs REST y experiencia de usuario limpia.',



    icono: 'Globe',



  },



  {



    titulo: 'Desarrollo de software',



    descripcion: 'MVC aplicado en FinovaTech y en el sistema vehicular, con lógica separada de la interfaz.',



    icono: 'Code',



  },



  {



    titulo: 'Bases de datos',



    descripcion: 'Modelado Entidad-Relación y consultas parametrizadas en MySQL para FinovaTech y el sistema vehicular.',



    icono: 'Database',



  },



  {



    titulo: 'Automatización',



    descripcion: 'Automatización de tareas y procesos.',



    icono: 'Workflow',



  },



  {



    titulo: 'Mantenimiento',



    descripcion: 'Depuración de errores, pruebas funcionales y mejora continua de sistemas.',



    icono: 'Wrench',



  },



  {



    titulo: 'Ciberseguridad',



    descripcion: 'Validación de formularios y consultas parametrizadas en los proyectos de MySQL; reconocimiento controlado en laboratorio con Kali Linux.',



    icono: 'ShieldCheck',



  },



];







/**



 * Proceso de trabajo (guía 24). Siete pasos de cómo se desarrolla una



 * solución. Son descripciones del proceso, no logros: no se inventa nada.



 */



export interface PasoProceso {



  numero: string;



  titulo: string;



  detalle: string;



}







export const proceso: PasoProceso[] = [



  { numero: '01', titulo: 'Entender', detalle: 'Clarificar qué problema resuelve y qué debe hacer.' },



  { numero: '02', titulo: 'Investigar', detalle: 'Reunir lo que ya se sabe y las herramientas a usar.' },



  { numero: '03', titulo: 'Diseñar', detalle: 'Definir la estructura, los datos y las pantallas antes del código.' },



  { numero: '04', titulo: 'Desarrollar', detalle: 'Construir la solución por partes, con versiones controladas.' },



  { numero: '05', titulo: 'Probar', detalle: 'Verificar que cada función cumple lo que promete.' },



  { numero: '06', titulo: 'Mejorar', detalle: 'Corregir lo que falle y pulir la experiencia.' },



  { numero: '07', titulo: 'Publicar', detalle: 'Dejar la solución en funcionamiento y disponible.' },



];







/**



 * Idiomas (guía 27). Nivel honesto y con fuente: el B1 lo confirma el usuario



 * "según el ICFES". Si algún día hay un certificado a la mano, se actualiza.



 */



export const idiomas = [



  { idioma: 'Español', nivel: 'Nativo' },



  { idioma: 'Inglés', nivel: 'B1 · ICFES, mejorando' },



] as const;







/**



 * Cifras de la sección Estadísticas (D38).



 *



 * La regla: solo números desprendidos de los datos reales de este archivo, o



 * confirmados por el usuario. Nada de "10+ proyectos" redondeado hacia arriba:



 * si el dato no existe, no se muestra.



 *  · proyectos: `proyectos.length` (14) + `robotica.proyectos.length` (1) = 15.



 *  · añosRobotica: los 6 que ya afirma el subtítulo de `robotica`.



 *  · tecnologiasYHerramientas: `stack.length` = 27, incluidas las que la



 *    cinta separa en "Conocimientos básicos".



 *  · certificaciones: `certificaciones.length` = 13.



 */



export const estadisticas = {



  proyectos: proyectos.length + robotica.proyectos.length,



  añosRobotica: 6,



  tecnologiasYHerramientas: stack.length,



  certificaciones: certificaciones.length,



} as const;







export const años = String(new Date().getFullYear());







