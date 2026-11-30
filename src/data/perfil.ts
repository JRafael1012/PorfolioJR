export interface Experiencia {

  puesto: string;

  empresa: string;

  periodo: string;

  resumen: string;

  /**

   * Opcionales: una ficha sin logros o sin tecnologÃ­as no las inventa. El

   * componente no pinta la lista si el campo falta o viene vacÃ­o, y asÃ­ no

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

   * Opcional a propÃ³sito: si falta, la galerÃ­a cae a una descripciÃ³n genÃ©rica en

   * vez de quedarse sin texto, que es peor para quien usa lector de pantalla.

   */

  galeriaAlt?: string[];

  /**

   * Anclaje vertical de cada foto dentro de su casilla, en el mismo orden que

   * `galeria`. Cualquier valor vÃ¡lido de `object-position`, por ejemplo

   * `'center 20%'`: cuanto mÃ¡s bajo el nÃºmero, mÃ¡s se ve la parte de arriba.

   *

   * Hace falta en las fotos verticales: con `object-fit: cover` la casilla

   * recorta el alto y un `center` a secas se come la cabeza. Si una foto no

   * lleva entrada, se queda en `center` (el valor por defecto de la CSS), asÃ­

   * que el arreglo puede ser de 1 a 7 entradas.

   */

  galeriaPos?: string[];

  /**

   * El detalle de este bloque (logros, stack y galerÃ­a) se muestra en una

   * secciÃ³n propia en vez de aquÃ­, para no repetirlo dos veces. Guardar el id

   * de esa secciÃ³n y no un `true` permite enlazarla desde la lÃ­nea de tiempo.

   *

   * Los datos NO se mueven: siguen en este mismo objeto y los lee la secciÃ³n

   * que los Detailed. Ver D28.

   */

  detalleEn?: 'robotica';

  /**

   * Una sola frase para la lÃ­nea de tiempo, cuando `resumen` es demasiado largo

   * porque el desarrollo entero vive en otra secciÃ³n. Opcional a propÃ³sito: si

   * falta, la lÃ­nea se queda con fecha, puesto y empresa.

   */

  linea?: string;

}



/**

 * Un proyecto de la secciÃ³n "Proyectos".

 *

 * IMPORTANTE: todos los campos menos `titulo` son opcionales a propÃ³sito.

 * Un dato que no se tiene no se inventa: se deja el campo fuera y la tarjeta

 * dibuja solo lo que hay. Ver D21 en plans/plan_midegs_completo.md.

 */

export interface Proyecto {

  /** Ãšnico campo obligatorio: es el nombre del proyecto. */

  titulo: string;

  /** Aparece en "Proyectos destacados", antes de la lista completa. */

  destacado?: boolean;

  /** QuÃ© es, en una o dos frases. */

  descripcion?: string;

  /** Reconocimiento destacado que se muestra como insignia en la tarjeta. */

  distincion?: string;

  /** El problema concreto que resuelve. */

  problema?: string;

  /** TecnologÃ­as usadas. */

  stack?: string[];

  /** QuÃ© hace, en concreto. Lista corta. */

  funcionalidades?: string[];

  /** QuÃ© hiciste tÃº dentro del equipo. Importante en trabajos de equipo. */

  participacion?: string;

  /** En quÃ© punto estÃ¡: "En desarrollo", "Terminado", "En pausa"... */

  estado?: string;

  /** Ruta dentro de `public/`, por ejemplo `img/proyectos/finovatech.webp`. */

  imagen?: string;

  /** URL del repositorio, o del perfil mientras el repo no estÃ© publicado. */

  repositorio?: string;

  /** URL de la demo publicada. */

  demo?: string;

  /** Texto del botÃ³n cuando ya hay demo o video. */

  demoEtiqueta?: string;

  /** Muestra el botÃ³n "Demo no publicada" mientras no haya URL. */

  demoPendiente?: boolean;

  /** PrÃ¡cticas de seguridad y buenas prÃ¡cticas del caso. */

  seguridad?: string[];

  /** Decisiones de modelado, capas y control de versiones. */

  arquitectura?: string[];

  /** Pruebas, casos lÃ­mite y documentaciÃ³n tÃ©cnica. */

  calidad?: string[];

  /** Decisiones tÃ©cnicas reales explicadas como bitÃ¡cora. */

  bitacora?: string[];

}



/** Una pregunta y su respuesta, tal como se muestran en "Sobre mÃ­". */

export interface Pregunta {

  pregunta: string;

  respuesta: string;

  /** Etiquetas opcionales que se muestran debajo de la respuesta. */

  intereses?: string[];

}



/** La secciÃ³n "Sobre mÃ­" completa. */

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

  /** Temporada o fecha, por ejemplo "2021 â€” 2022". */

  periodo: string;

  /** Puesto obtenido, por ejemplo "Campeones regionales y nacionales". */

  resultado?: string;

  /**

   * El mismo puesto, como nÃºmero. 1 es primero.

   *

   * Existe aparte de `resultado` porque `resultado` es texto para la persona

   * que lee, y un contador no puede contar sobre "Campeones (1.er lugar)" ni

   * sobre "Segundo lugar": hay que interpretar la palabra. Con este campo el

   * podio y los primeros puestos se cuentan, no se estiman (D29).

   */

  puesto?: number;

  /** Ciudad y paÃ­s donde se hizo, por ejemplo "Sydney, Australia". */

  lugar?: string;

}



export interface Tecnologia {

  nombre: string;

  /** QuÃ© es: se muestra en la cinta y se cuenta en EstadÃ­sticas. */

  categoria: 'tecnologia' | 'base-de-datos' | 'herramienta' | 'plataforma' | 'ia';

  /**

   * 'basico' separa lo que aÃºn no respalda un proyecto de lo que uso a diario.

   * Si falta, se trata como 'principal'.

   */

  nivel?: 'principal' | 'basico';

  /** Slug de Simple Icons. Opcional: si falta, el nombre se muestra sin logo. */

  slug?: string;

  /**

   * Nombre del icono en Devicon, para las tecnologÃ­as que Simple Icons no

   * tiene (Java, PowerShell, VS Code). Solo entra en juego si no hay `slug`.

   */

  di?: string;

  /**

   * Ruta a un SVG guardado en `public/img/logos/`, para lo que no existe en

   * ninguna fuente (Windows, Copilot, ChatGPT, AntiGravity, Canva). Es la

   * Ãºltima opciÃ³n.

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

  /** Segunda lÃ­nea de la tarjeta: quÃ© encuentra el usuario al pulsar. */

  descripcion?: string;

  /**

   * Icono de la tarjeta.

   *

   * `Mail`, `Github` y `Linkedin` vienen de `lucide-astro`. `Whatsapp` es

   * aparte: Lucide retirÃ³ los iconos de marca, asÃ­ que ese glifo es el que ya

   * usa el Hero en `.hero-social__icon--whatsapp`, reutilizado tal cual para

   * que el WhatsApp se vea igual en las dos secciones.

   *

   * Si es `undefined`, la tarjeta sale sin icono.

   */

  icono?: 'Mail' | 'Github' | 'Linkedin' | 'Whatsapp';

  /** Marca la tarjeta como vÃ­a principal: recibe borde y acento reforzado. */

  destacado?: boolean;

}



/**

 * CONTENIDO DEL SITIO â€” fuente Ãºnica de verdad.

 *

 * Este archivo es la base editable del portafolio. La estructura, el diseÃ±o y

 * las secciones ya estÃ¡n listos; lo que cambia es solo el texto de aquÃ­.

 *

 * YA RESUELTO: correo de contacto, URL de LinkedIn, fechas de SENA

 * (2025 â€” 2026), ingenierÃ­a (inicio 18 de enero de 2027), robÃ³tica

 * (2020 â€” Actualidad), enlaces de GitHub (perfil mientras no haya repo

 * pÃºblico por tarjeta), hoja de vida ATS en `public/cv-ats.html`,

 * y nombre de la universidad (Universidad Central) y de la fundaciÃ³n de

 * robÃ³tica (FundaciÃ³n Biosbot RobÃ³tica / Team Biosbot Colombia).

 */

export const perfil = {

  nombre: 'Jonatan Rafael Arlant Cortes',

  /** El nombre que va en el `<h1>` del hero: corto, como se presenta uno. */

  nombreCorto: 'Rafael Arlant',

  marca: 'Rafael.dev',

  rol: 'Admitido a IngenierÃ­a de Sistemas y ComputaciÃ³n Â· inicio enero 2027',

  subtitulo: 'TÃ©cnico en Desarrollo de Software',

  titular: 'Desarrollador de software enfocado en soluciones reales.',

  descripcion:

    'Hola, soy Rafael. Soy TÃ©cnico en Desarrollo de Software y estoy admitido en IngenierÃ­a de Sistemas y ComputaciÃ³n, con inicio en enero de 2027. Me apasiona aprender y construir cosas nuevas. Aprendo rÃ¡pido, me adapto a nuevas tecnologÃ­as y utilizo la inteligencia artificial como herramienta para investigar, potenciar mis conocimientos y mejorar mi proceso de desarrollo. Me gusta enfrentar problemas reales y convertir ideas en soluciones funcionales.',

  ciudad: 'BogotÃ¡, Colombia',

  areas: 'Frontend Â· Backend Â· SQL Â· Sistemas',

  coordenadas: ["04Â° 36' N", "74Â° 04' W"],

  fotoCaption: 'APRENDER HACIENDO',

  fotoAlt: 'FotografÃ­a de Jonatan Rafael Arlant Cortes',

  badge: 'Software',

  /**

   * TecnologÃ­as principales, en la lÃ­nea de puntos bajo el titular del hero.

   * Es una lista corta y deliberada: lo primero que se lee, no el catÃ¡logo

   * entero. El catÃ¡logo completo con logos es `stack`.

   *

   * Ojo: aquÃ­ aparece SQL, que sÃ­ aparece en la formaciÃ³n del SENA

   * (`experiencia`) pero que el usuario quitÃ³ de la cinta de logos en D12.

   * Son dos listas distintas con distinta funciÃ³n: esta es una declaraciÃ³n de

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

    title: 'Rafael.dev â€” Portafolio',

    description:

      'Portafolio de Rafael Arlant Cortes: desarrollo de software, sistemas y experiencia tÃ©cnica en BogotÃ¡, Colombia.',

    themeColor: '#03071e',

  },

};



export const nav = [

  { label: 'Stack', href: '#stack' },

  { label: 'Sobre mÃ­', href: '#sobre-mi' },

  { label: 'Trayectoria', href: '#trayectoria' },

  { label: 'Destacados', href: '#destacados' },

  { label: 'Proyectos', href: '#proyectos' },

  { label: 'Servicios', href: '#servicios' },

  { label: 'Certificados', href: '#certificaciones' },

  { label: 'Contacto', href: '#contacto' },

];



/**

 * SecciÃ³n "Sobre mÃ­". Seis preguntas en una pila navegable: quien entra

 * recorre una respuesta a la vez, sin perder el contexto de las demÃ¡s.

 *

 * REGLA DE ESTA SECCIÃ“N: no se inventa. Cada respuesta se apoya en datos que

 * ya estÃ¡n en este mismo archivo â€”`perfil.descripcion`, `experiencia`,

 * `competencias` y `proyectos`â€”, asÃ­ que si cambia uno de ellos hay que

 * actualizarla tambiÃ©n.

 */

export const sobreMi: SobreMi = {

  eyebrow: 'SOBRE MÃ',

  titulo: 'QuiÃ©n soy',

  subtitulo: 'Mi camino, lo que me mueve y lo que quiero construir.',

  /**

   * ORDEN DE LAS PREGUNTAS: no es el que se le ocurriÃ³ primero, es un arco.

   * Identidad â†’ lo que resuelvo (la capacidad, antes que el papel) â†’ la base

   * tÃ©cnica â†’ lo que me atrae â†’ quÃ© quiero construir â†’ quÃ© busco. Quien solo

   * lea los tÃ­tulos ya se queda con el resumen.

   */

  items: [

    {

      pregunta: 'Â¿QuiÃ©n soy?',

      /** El pÃ¡rrafo largo: aquÃ­ es donde de verdad se lee. */

      respuesta: perfil.descripcion,

    },

    {

      pregunta: 'Â¿QuÃ© problemas me gusta resolver?',

      respuesta:

        'Los que existen de verdad: inventarios y ventas, gestiÃ³n acadÃ©mica y robots que deben seguir una lÃ­nea de forma estable. Me gusta convertir ideas en soluciones funcionales.',

    },

    {

      pregunta: 'Â¿QuÃ© estudio?',

      respuesta:

        'Soy TÃ©cnico en Desarrollo de Software por el SENA y estoy admitido en IngenierÃ­a de Sistemas y ComputaciÃ³n en la Universidad Central, con inicio el 18 de enero de 2027. Me interesa bases de datos, algoritmos y arquitectura de sistemas.',

    },

    {

      pregunta: 'Â¿QuÃ© me interesa?',

      respuesta:

        'Que la tecnologÃ­a sirva para algo: software que una empresa necesita de verdad y proyectos que mejoran la vida de alguien concreto. La programaciÃ³n y la robÃ³tica son el oficio; esto es para quÃ© lo uso.',

      /** Etiquetas de la respuesta anterior: nombran, no repiten. */

      intereses: [

        'ProgramaciÃ³n',

        'RobÃ³tica',

        'AutomatizaciÃ³n',

        'Inteligencia artificial',

        'Ciberseguridad',

        'Software empresarial',

        'Emprendimiento',

        'Impacto social',

        'Aprendizaje continuo',

      ],

    },

    {

      pregunta: 'Â¿QuÃ© quiero construir?',

      respuesta:

        'Empresas de software que resuelvan un problema concreto y le sirvan a mÃ¡s de una persona. Empiezo por lo que veo cerca: inventarios, gestiÃ³n acadÃ©mica y formaciÃ³n.',

    },

    {

      pregunta: 'Â¿QuÃ© estoy buscando?',

      respuesta:

        'Un lugar donde aprender de quien ya lo hace, ya sea en un trabajo o en un proyecto propio, y la posibilidad de convertir eso en algo propio.',

    },

  ],

  /** La propuesta de valor: lo que aporto frente a un listado de tecnologÃ­as. */

  valor: {

    label: 'Mi propuesta de valor',

    texto:

      'Aprendo rÃ¡pidamente nuevas tecnologÃ­as y utilizo herramientas de inteligencia artificial para investigar, prototipar y acelerar el desarrollo de soluciones.',

  },

};



/**

 * FormaciÃ³n y actividades. Solo informaciÃ³n verificable: aquÃ­ no van

 * mÃ©tricas inventadas ni empresas que nunca existieron.

 *

 * âš  PENDIENTE

 *   Â· Los logros describen el programa, ni resultados medidos.

 *   Â· Faltan las competencias y los torneos: estÃ¡n en `competencias`, mÃ¡s

 *     abajo. Con la lista vacÃ­a la secciÃ³n sale con un aviso en vez de datos

 *     inventados.

 */

export const experiencia: Experiencia[] = [

  {

    puesto: 'TÃ©cnico en Desarrollo de Software',

    empresa: 'SENA',

    periodo: '2025 â€” 2026',

    resumen:

      'FormaciÃ³n tÃ©cnica en desarrollo de software: programaciÃ³n, bases de datos, redes y construcciÃ³n de aplicaciones web.',

    logros: [

      'Bases sÃ³lidas en algorÃ­tmica, estructuras de datos y modelado de datos.',

      'PrÃ¡ctica del ciclo completo: del requerimiento al despliegue de una aplicaciÃ³n.',

    ],

    stack: ['JavaScript', 'Python', 'SQL', 'MySQL', 'HTML5', 'CSS3', 'Java'],

  },

  {

    puesto: 'IngenierÃ­a de Sistemas y ComputaciÃ³n',

    empresa: 'Universidad Central',

    periodo: 'Inicio: 18 de enero de 2027',

    resumen:

      'Programa de ingenierÃ­a admitido, con inicio el 18 de enero de 2027. Base previa en matemÃ¡ticas, algoritmos y arquitectura de sistemas.',

    logros: [

      'Los proyectos de esta secciÃ³n nacen del trabajo personal y de la formaciÃ³n tÃ©cnica previa.',

    ],

    stack: ['Algoritmos', 'Estructuras de datos', 'Arquitectura de sistemas'],

  },

  {

    puesto: 'RobÃ³tica',

    empresa: 'FundaciÃ³n Biosbot RobÃ³tica',

    periodo: '2020 â€” Actualidad',

    // El detalle de este bloque (resumen largo, logros, stack, galerÃ­a y los

    // torneos) se renderiza en la secciÃ³n "RobÃ³tica". AquÃ­, en la lÃ­nea de

    // tiempo, queda solo la lÃ­nea compacta. Ver D28.

    detalleEn: 'robotica',

    linea:

      '6 aÃ±os creciendo entre proyectos, competencias y trabajo en equipo.',

    resumen:

      'ParticipÃ© seis aÃ±os en espacios de robÃ³tica y tecnologÃ­a: FIRST LEGO League, WRO, Open BioBots y ferias de ciencia en colegios y universidades. En cada proyecto trabajÃ© con mi equipo en programaciÃ³n, diseÃ±o, construcciÃ³n, investigaciÃ³n y electrÃ³nica, aprendiendo a convertir ideas en prototipos que funcionan. Entre 2024 y 2026 fui lÃ­der del equipo, llevÃ¡ndome la organizaciÃ³n, la coordinaciÃ³n y la preparaciÃ³n de competencias y presentaciones. Hoy, tras cumplir la edad mÃ¡xima para competir, sigo en la robÃ³tica como mentor: acompaÃ±o a quienes empiezan y comparto lo que aprendÃ­.',

    logros: [

      'LÃ­der del equipo entre 2024 y 2026: organizaciÃ³n, coordinaciÃ³n y preparaciÃ³n de competencias y presentaciones.',

      'Seis aÃ±os compitiendo en FLL y WRO, y en ferias de ciencia en colegios y universidades.',

      'Como mentor, acompaÃ±o a nuevos participantes y transmito lo aprendido.',

    ],

    stack: [

      'Arduino',

      'C++',

      'Scratch',

      'Python',

      'Sensores',

      'ElectrÃ³nica',

      'DiseÃ±o 3D',

      'DiseÃ±o 2D',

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

     * Lo consume la galerÃ­a y por eso es un arreglo aparte y no un objeto: el

     * orden tiene que coincidir posiciÃ³n a posiciÃ³n con `galeria`.

     *

     * No se puede describir lo que muestra cada foto a simple vista, y un `alt`

     * inventado es peor que uno genÃ©rico: el lector de pantalla announces una

     * descripciÃ³n que no es la real. Por eso de momento solo se dice quÃ© es

     * (documental, competencia, MÃ©xico, WRO) y el detalle queda pendiente de

     * revisarlo con calma.

     *

     * PENDIENTE: describir el contenido real de cada una.

     */

    galeriaAlt: [

      'Fotograma del documental sobre robÃ³tica',

      'FotografÃ­a de una competencia de robÃ³tica',

      'FotografÃ­a compartida en Instagram',

      'FotografÃ­a de la competencia en MÃ©xico',

      'FotografÃ­a de la competencia en MÃ©xico',

      'FotografÃ­a de la competencia de WRO',

      'FotografÃ­a de la competencia de WRO',

    ],

    /**

     * Las tres verticales cortaban la cara con el anclaje centrado: con

     * `cover`, una foto de 720Ã—1599 en una casilla cuadrada solo muestra

     * algo mÃ¡s de la mitad de su alto, y el centro de ese hueco caÃ­a en el

     * pecho. El anclaje sube la ventana para que entre la cabeza.

     *

     * Se ajusta mirando el sitio: si la cara queda cortada por arriba, baja

     * el nÃºmero (mÃ¡s arriba); si sobra techo, sÃºbelo. 0 = tope del archivo,

     * 100 = pie.

     */

    galeriaPos: [

      'center 16%', //  documental.jpg â€” 720Ã—1599

      'center 50%', //  foto competencia.jpg â€” sin anclaje propio

      'center 50%', //  fotoig.jpg

      'center 50%', //  mexico 1.jpeg

      'center 50%', //  mexico 2.jpg

      'center 11%', //  wro.jpg â€” 900Ã—1600

      'center 25%', //  wro1.jpg â€” 1200Ã—1600

    ],

  },

  {

    /* Bachillerato. Va al final de la lista: por encima estÃ¡n la formaciÃ³n

       tÃ©cnica y la universidad, que es lo que interesa a quien lee. El aÃ±o es

       el de graduaciÃ³n, confirmado por el usuario. */

    puesto: 'Bachillerato (Grado 11)',

    empresa: 'IED Los Naranjos',

    periodo: '2026',

    resumen: 'Bachillerato completo en el IED Los Naranjos.',

  },

];



/**

 * Competencias y torneos, nacionales e internacionales.

 *

 * De mÃ¡s reciente a mÃ¡s antiguo. Lo que falta va anotado en cada entrada:

 *

 * Todos los regionales y nacionales fueron en BogotÃ¡, salvo *Submerged*, que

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

    resultado: '15.Âº lugar',

    puesto: 15,

    lugar: 'Guadalajara, MÃ©xico',

  },

  {

    titulo: 'Open BioBots',

    periodo: '2025',

    resultado: 'Segundo lugar',

    puesto: 2,

    lugar: 'BogotÃ¡, Colombia',

  },

  {

    titulo: 'Unearthed',

    evento: 'Torneo regional y nacional',

    periodo: '2025 â€” 2026',

    resultado: 'Segundo lugar',

    puesto: 2,

    lugar: 'BogotÃ¡, Colombia',

  },

  {

    titulo: 'Submerged',

    evento: 'Torneo regional y nacional',

    periodo: '2024 â€” 2025',

    resultado: 'Cuarto lugar',

    puesto: 4,

    lugar: 'Cartagena, Colombia',

  },

  {

    titulo: 'Masterpiece',

    evento: 'Torneo regional y nacional',

    periodo: '2023 â€” 2024',

    resultado: 'Tercer lugar',

    puesto: 3,

    lugar: 'BogotÃ¡, Colombia',

  },

  {

    titulo: 'SuperPowered',

    evento: 'Torneo regional y nacional',

    periodo: '2022 â€” 2023',

    resultado: 'Segundo lugar',

    puesto: 2,

    lugar: 'BogotÃ¡, Colombia',

  },

  {

    titulo: 'Cargo Connect',

    evento: 'Torneo regional y nacional',

    periodo: '2021 â€” 2022',

    resultado: 'Campeones (1.er lugar)',

    puesto: 1,

    lugar: 'BogotÃ¡, Colombia',

  },

  {

    titulo: 'Asia Pacific Open Championship',

    periodo: '2024',

    resultado: '15.Âº lugar',

    puesto: 15,

    lugar: 'Sydney, Australia',

  },

];



/** La secciÃ³n "RobÃ³tica" completa. Ver D28 en plans/plan_midegs_completo.md. */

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

   * DistribuciÃ³n geogrÃ¡fica verificada. Cada entrada es un paÃ­s donde el

   * equipo competiÃ³ representando a Colombia. Se contrasta con `competencias`:

   * Australia y MÃ©xico ya aparecen ahÃ­ con su ciudad; Brasil estÃ¡ declarado

   * aquÃ­ pero su torneo aÃºn no tiene ficha (ver D29).

   */

  paises: string[];

  /**

   * El cambio de rol a lo largo de los aÃ±os (D29).

   *

   * Es lo que da sentido a todo lo demÃ¡s. Los eight torneos, el Zero Project y

   * el reconocimiento del Concejo no son una lista de premios sueltos: son lo

   * que pasÃ³ mientras pasÃ³ de participante a lÃ­der y luego a mentor. Sin esta

   * lÃ­nea de tiempo, un visitante ve cifras sin ver la trayectoria.

   *

   * Se cuenta en tres pasos a propÃ³sito. Con mÃ¡s, la lÃ­nea se parte y deja de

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

   * La organizaciÃ³n detrÃ¡s de los nÃºmeros, si se quiere nombrarla.

   *

   * Va en su propio bloque y no mezclada con los logros de Rafael porque sus

   * credenciales (NASA Astro Camp, Zero Project) son de la fundaciÃ³n. Puestas

   * junto a un torneo, se leerÃ­an como de Ã©l.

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

   * Van separados de `competencias` a propÃ³sito. Un torneo tiene puesto y

   * ciudad; un reconocimiento tiene entidad que lo otorga y categorÃ­a. Meter

   * uno en el otro obligarÃ­a a inventar el campo que falta.

   *

   * Todos los campos menos `titulo` y `entidad` son opcionales: un dato que

   * no se tiene se deja fuera y la tarjeta dibuja solo lo que hay. Mismo

   * criterio que `Proyecto` (D21).

   */

  reconocimientos: Reconocimiento[];

  /** Apariciones en medios: televisiÃ³n, entrevistas, documental. */

  medios: Reconocimiento[];

}



/** Un reconocimiento, una apariciÃ³n en medios, o algo que indique una fecha. */

export interface Reconocimiento {

  /** QuÃ© es: "Reconocimiento", "Documental", "Entrevista". */

  titulo: string;

  /**

   * QuiÃ©n lo otorga o quiÃ©n lo hizo: "Concejo de BogotÃ¡", "FIRST LEGO League".

   *

   * Opcional a propÃ³sito. En el Zero Project Award el nombre del premio ya

   * dice quiÃ©n lo otorga, y ponerlo otra vez en su propia lÃ­nea solo repite

   * el mismo texto dos veces seguidas.

   */

  entidad?: string;

  /** AÃ±o o temporada, si se conoce. */

  periodo?: string;

  /** CategorÃ­a, motivo o de quÃ© trataba, si se sabe. */

  detalle?: string;

  /** Enlace real. Nunca un enlace al perfil. */

  enlace?: string;

  /**

   * A QUIÃ‰N SE OTORGÃ“. Es el campo mÃ¡s importante de esta interfaz.

   *

   * Todo lo que hay en `reconocimientos` y en `medios` se recibiÃ³ la fundaciÃ³n

   * o el equipo, no Rafael en persona. Sin esta marca, el sitio pondrÃ­a un

   * premio ajeno en su currÃ­culum, que es el error que un visitante

   * comprueba en un minuto.

   *

   *   Â· 'fundacion' â†’ a la FundaciÃ³n Biosbot RobÃ³tica.

   *   Â· 'equipo'    â†’ al equipo de la temporada.

   *   Â· 'personal'  â†’ a Rafael. No hay ninguno todavÃ­a: no se inventa.

   */

  dirigidoA?: 'personal' | 'equipo' | 'fundacion';

}



/**

 * â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

 *  SECCIÃ“N ROBÃ“TICA

 * â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

 *

 * La secciÃ³n existe para que el sitio no parezca solo un portafolio de pÃ¡ginas

 * web. ReÃºne lo que YA estaba disperso por el sitio, sin copiarlo:

 *

 *   Â· La trayectoria de FundaciÃ³n Biosbot â†’ se lee de `experiencia`, buscando

 *     la entrada con `detalleEn: 'robotica'`. Una sola fuente, no dos copias.

 *   Â· Los 8 torneos â†’ se leen de `competencias`. No se duplican aquÃ­.

 *   Â· La galerÃ­a de fotos â†’ se lee de la misma entrada de `experiencia`.

 *

 * Lo Ãºnico propio de este bloque es el texto de cabecera, el guion de las

 * habilidades y RAF VESTIGIA, que antes vivÃ­a en `proyectos` con

 * `destacado: true` y salÃ­a en "Proyectos destacados". Si se dejara en los dos

 * sitios, el mismo nombre se renderizarÃ­a dos veces, asÃ­ que se mueve en vez de

 * duplicarse (D28.3).

 *

 * TODO D28 â€” PENDIENTE DE CONFIRMAR POR EL USUARIO. Esto no se inventa:

 *   Â· QuÃ© es RAF VESTIGIA (equipo, robot, aÃ±o, liga) y cuÃ¡l es su papel.

 *   Â· QuÃ© proyectos FLL hay y en quÃ© temporadas.

 *   Â· QuÃ© hizo exactamente en cada torneo (chasis, intake, shooter, PID...).

 * Por eso `descripcion`, `participacion` y `stack` estÃ¡n fuera: la tarjeta

 * dibuja solo lo que hay, en vez de rellenarse.

 */

export const robotica: Robotica = {

  eyebrow: 'ROBÃ“TICA',

  titulo: 'No todo lo que construyo vive en una pantalla.',

  subtitulo:

    '6 aÃ±os entre robÃ³tica, cÃ³digo y competencias. 2 como lÃ­der de equipo. Hoy, mentor.',

  habilidades: [

    'Arduino',

    'Sensores',

    'ElectrÃ³nica',

    'ProgramaciÃ³n de hardware',

    'AutomatizaciÃ³n',

    'Control de motores',

    'ResoluciÃ³n de problemas',

    'ConstrucciÃ³n de prototipos',

    'InvestigaciÃ³n',

    'Liderazgo de equipo',

    'MentorÃ­a',

    'C++',

    'Python',

    'Scratch',

    'DiseÃ±o 3D',

    'DiseÃ±o 2D',

  ],

  proyectos: [

    {

      titulo: 'RAF VESTIGIA',

      // PENDIENTE: confirmar el tÃ­tulo. Viene de la lista de candidatos que

      // escribiÃ³ el usuario en el documento de contenido, no de los datos del

      // sitio. En `experiencia` la robÃ³tica aparece como "RobÃ³tica" en

      // FundaciÃ³n Biosbot RobÃ³tica (Team Biosbot Colombia), con 6 fotos en

      // `robotica-N.jpg`. Si el nombre correcto es otro, cÃ¡mbialo aquÃ­.

    },

  ],

  // Australia y MÃ©xico ya estÃ¡n en `competencias` con su ciudad y su puesto.

  // Brasil no: falta saber quÃ© torneo fue y en quÃ© aÃ±o (D29).

  paises: ['Australia', 'MÃ©xico', 'Brasil'],

  /**

   * Participante â†’ LÃ­der â†’ Mentor.

   *

   * Las fechas y los tres roles son del usuario. Los detalles de cada paso se

   * escribieron a partir de lo que Ã©l ya habÃ­a contado en el resumen (que fue

   * lÃ­der entre 2024 y 2026, y que hoy acompaÃ±a a nuevos participantes como

   * mentor tras cumplir la edad mÃ¡xima), no inventados.

   */

  hitosRol: [

    {

      periodo: '2020',

      rol: 'Participante',

      detalle: 'Entro a los equipos de FLL como participante.',

    },

    {

      periodo: '2024',

      rol: 'LÃ­der',

      detalle:

        'AsumÃ­ la organizaciÃ³n y la coordinaciÃ³n del equipo, y la preparaciÃ³n de competencias y presentaciones.',

    },

    {

      periodo: '2026',

      rol: 'Mentor',

      detalle:

        'Tras cumplir la edad mÃ¡xima para competir, sigo en la robÃ³tica acompaÃ±ando a quienes empiezan.',

      actual: true,

    },

  ],

/**

   * TODO D29 â€” ATRIBUCIÃ“N. LEE ESTO ANTES DE PUBLICAR.

   *

   * Lo que el usuario declarÃ³ textualmente es esto:okaokÃ³textualmente es esto:

   *

   *   Â· Zero Project Award 2024, categorÃ­a "tecnologÃ­a innovadora y educaciÃ³n

   *     inclusiva". Lo recibiÃ³ LA FUNDACIÃ“N.

   *   Â· Reconocimiento del Concejo de BogotÃ¡ del 1 de septiembre de 2026,

   *     ProposiciÃ³n 801 de la plenaria, a propuesta del JuliÃ¡n Espinoza

   *     Ortiz. TambiÃ©n LA FUNDACIÃ“N.

   *   Â· Dos reconocimientos "de la ONU" en tecnologÃ­a e inclusiÃ³n.

   *   Â· Launcher de televisiÃ³n, entrevistas, y un documental de FIRST LEGO

   *     League.

   *

   * âš  LO MÃS IMPORTANTE DE ESTE BLOQUE

   * Ninguno de estos premios es personal de Rafael. Todos son de la fundaciÃ³n

   * o del equipo. Por eso existe el campo `dirigidoA`: sin Ã©l, el sitio

   * dirÃ­a "reconocimiento de Rafael" sobre un premio que se llevÃ³ la

   * fundaciÃ³n, y eso es exactamente el una afirmaciÃ³n que no se

   * sostiene cuando alguien lo busca. Se dice lo que pasÃ³ y quiÃ©n lo recibiÃ³.

   *

   * CONFIRMADO POR EL USUARIO (2026-10-05). Lo que queda abierto:

   *   Â· Los reconocimientos "de la ONU" son UNO, y es el Zero Project Award

   *     2024 que ya estÃ¡ arriba. No se aÃ±ade segunda tarjeta.

   *   Â· El Zero Project Award es totalmente un reconocimiento a la

   *     fundaciÃ³n, que es dueÃ±a del equipo. `dirigidoA: 'fundacion'` es

   *     correcto y no se toca.

*   Â· Rafael NO aparece en la entrega: el reconocimiento entero es de la

    *     fundaciÃ³n.

   *   Â· Los canales de TV fueron varios, pero el usuario no recuerda cuÃ¡les.

   *     Se conserva 'Varios canales' porque el hecho estÃ¡ confirmado; los

   *     nombres concretos no se inventan.

   *   Â· El documental de FLL saldrÃ¡ en NETFLIX. El tÃ­tulo aÃºn no se sabe,

   *     asÃ­ que la tarjeta no lo nombra.

   */

reconocimientos: [

    {

      titulo: 'Zero Project Award 2024',

      /* `entidad` no se pone: el nombre del premio ya dice quiÃ©n lo otorga, y

         escribir "Zero Project Award" en las dos lÃ­neas repetÃ­a el mismo texto

         dos veces seguidas. AquÃ­ no se rellena con "Zero Project" solo para

         llenar el hueco.



         Confirmado por el usuario: es un reconocimiento entero a la fundaciÃ³n,

         que es dueÃ±a del equipo. Rafael no aparece en la entrega. Por eso

         `dirigidoA` sigue siendo 'fundacion'. */

      periodo: '2024',

      detalle:

        'GalardÃ³n internacional en la categorÃ­a de tecnologÃ­a innovadora y educaciÃ³n inclusiva, por un proyecto de inclusiÃ³n social a travÃ©s de la robÃ³tica.',

      dirigidoA: 'fundacion',

    },

    {

      titulo: 'Reconocimiento oficial a la FundaciÃ³n Biosbot RobÃ³tica',

      entidad: 'Concejo de BogotÃ¡',

      periodo: '1 de septiembre de 2026',

      detalle:

        'ProposiciÃ³n 801, aprobada por la plenaria del Concejo a propuesta del concejal JuliÃ¡n Espinoza Ortiz. Distingue la labor de la fundaciÃ³n en la inclusiÃ³n y el desarrollo de niÃ±os y jÃ³venes con autismo a travÃ©s de la robÃ³tica.',

      dirigidoA: 'fundacion',

    },

    // Los reconocimientos "de la ONU" son UNO, no dos: el Zero Project Award

    // 2024 de arriba. Confirmado por el usuario, asÃ­ que no se aÃ±ade una

    // segunda tarjeta. Ver la nota de atribuciÃ³n de arriba.

  ],

  /**

   * La organizaciÃ³n detrÃ¡s de los nÃºmeros. Va aparte porque sus credenciales

   * (NASA, Zero Project) son de la fundaciÃ³n, y mezcladas con los logros de

   * Rafael se leerÃ­an como de Ã©l.

   */

  fundacion: {

    nombre: 'FundaciÃ³n Biosbot RobÃ³tica',

    marca: 'Team Biosbot Colombia',

    descripcion:

      'Socios oficiales autorizados de NASA ASTRO CAMP en Colombia. Compiten y preparan a niÃ±os y jÃ³venes en torneos nacionales e internacionales de robÃ³tica, entre ellos FIRST LEGO League.',

    logo: 'logo-fundacion.jpg',

    /** Texto alternativo del logo. Si el nombre ya aparece al lado, se describe. */

    logoAlt: 'Logotipo de la FundaciÃ³n Biosbot RobÃ³tica',

    instagram: 'Team Biosbot',

    // PENDIENTE: el usuario dio el nombre de la cuenta, no la URL. Sin URL

    // no hay enlace; con una inventada, enlace roto.

    instagramUrl: undefined,

  },

  medios: [

    {

      titulo: 'Team Biosbot clasifica a la final nacional en SUBMERGED',

      entidad: 'Instituto UNNO Â· UNIMINUTO',

      periodo: 'Diciembre de 2024',

      detalle:

        'El equipo aparece clasificado a la final nacional 2024â€“2025 en las categorÃ­as Explore y Challenge, tras las regionales de BogotÃ¡.',

      enlace:

        'https://unno.uniminuto.edu/stem-emocion-y-diversion-ninas-ninos-y-jovenes-brillantes-trabajan-en-la-solucion-de-retos-globales-en-first-lego-league-colombia-submerged/',

      dirigidoA: 'equipo',

    },

    {

      titulo: 'Team Biosbot representÃ³ a Colombia en el Asia Pacific Open Championship',

      entidad: 'Instituto UNNO Â· UNIMINUTO',

      periodo: 'Julio de 2024',

      detalle:

        'CrÃ³nica del viaje a SÃ­dney (Australia), del 4 al 7 de julio de 2024, y del premio Zero Project recibido por la fundaciÃ³n.',

      enlace:

        'https://unno.uniminuto.edu/team-biosbot-una-apuesta-por-la-inclusion-social-a-traves-de-la-robotica/',

      dirigidoA: 'equipo',

    },

    {

      titulo: 'Tercer lugar en la final nacional de FIRST LEGO League Colombia',

      entidad: 'Instituto UNNO Â· UNIMINUTO',

      periodo: 'Marzo de 2024',

      detalle:

        'La final de la temporada Masterpiece: Team Biosbot de BogotÃ¡ quedÃ³ en tercer lugar y ganÃ³ cupo a un open internacional.',

      enlace:

        'https://unno.uniminuto.edu/emocion-y-creatividad-en-la-final-nacional-de-first-lego-league-colombia/',

      dirigidoA: 'equipo',

    },

    {

      titulo: 'La FundaciÃ³n Biosbot recibe el premio Zero Project',

      entidad: 'Instituto UNNO Â· UNIMINUTO',

      periodo: 'Febrero de 2024',

      detalle:

        'El 23 de febrero, la fundaciÃ³n fue galardonada en la categorÃ­a TecnologÃ­a y Proyecto Innovador para la InclusiÃ³n Social.',

      enlace:

        'https://unno.uniminuto.edu/equipo-ganador-de-first-lego-league-recibe-premio-zero-project/',

      dirigidoA: 'fundacion',

    },

    {

      titulo: 'Campeones nacionales de FIRST LEGO League y rumbo a Brasil',

      entidad: 'Revista Semana',

      periodo: '22 de julio de 2022',

      detalle:

        'Reportaje sobre el equipo campeÃ³n de la temporada Cargo Connect y su bÃºsqueda de fondos para el Open Internacional de RÃ­o de Janeiro.',

      enlace:

        'https://www.semana.com/nacion/articulo/jovenes-con-sindrome-de-asperger-autismo-y-labio-leporino-buscan-fondos-para-representar-a-colombia-en-torneo-de-robotica/202200/',

      dirigidoA: 'equipo',

    },

    {

      titulo: 'Team Biosbot, la robÃ³tica colombiana que compitiÃ³ en Brasil',

      entidad: 'Impacto TIC',

      periodo: '25 de julio de 2022',

      detalle:

        'Perfil del club y del origen de Biosbot como proyecto de inclusiÃ³n, tras quedar campeÃ³n nacional en Cargo Connect.',

      enlace:

        'https://impactotic.co/personas/team-biosbot-robotica-e-inclusion-imagen-de-colombia-en-brasil/',

      dirigidoA: 'equipo',

    },

    {

      titulo: 'Apariciones en televisiÃ³n',

      entidad: 'Varios canales',

      // El usuario confirma que fueron varios canales, pero no recuerda

      // cuÃ¡les ni el aÃ±o. Se conserva 'Varios canales': el hecho estÃ¡

      // confirmado y los nombres no se inventan. Si en algÃºn momento se

      // recuerdan, este es el sitio donde se desglosan.

    },

    {

      titulo: 'Entrevistas',

      entidad: 'RobÃ³tica y tecnologÃ­a',

      // El usuario describe asÃ­ las entrevistas: a canales, fundaciones y

      // organizaciones que apoyan la robÃ³tica en Colombia y en el mundo.

      // Sin fecha ni enlace porque no los tiene localizados.

    },

    {

      titulo: 'ParticipaciÃ³n en el documental',

      entidad: 'FIRST LEGO League Â· Netflix',

      // SaldrÃ¡ en Netflix, pero aÃºn no se conoce el tÃ­tulo ni la fecha. Por

      // eso la tarjeta no nombra el documental ni enlaza a nada: se actualizarÃ¡

      // cuando exista el enlace real.

    },

  ],

};



/**

 * TecnologÃ­as y herramientas â€” divididas en "Uso a diario" y

 * "Conocimientos bÃ¡sicos" para no presentar como dominio lo que todavÃ­a no

 * respalda un proyecto pÃºblico.

 *

 * SOLO TECNOLOGÃAS DE DESARROLLO: lenguajes, frameworks, bases de datos,

 * control de versiones, sistemas operativos y CAD. Las herramientas de

 * productividad, el diseÃ±o grÃ¡fico y los asistentes de IA se dejan fuera:

 * la IA se menciona como apoyo al trabajo en "Sobre mÃ­", no como stack.

 *

 * FUENTES DE ICONOS:

 *   1. `slug` â†’ Simple Icons, teÃ±ido del color de acento:

 *      https://cdn.simpleicons.org/<slug>/ffba08

 *   2. `di`   â†’ Devicon, para lo que Simple Icons no tiene:

 *      https://cdn.jsdelivr.net/gh/devicons/devicon/icons/<di>/<di>-original.svg

 *      Hoy: Java, PowerShell y VS Code.

 *   3. `icono` â†’ SVG local en `public/img/logos/`. Solo Windows sigue en uso;

 *      se lee con `withBase()` para no romper la ruta en GitHub Pages.

 *

 * âš  Un logo es una afirmaciÃ³n: `nivel: 'basico'` mantiene la afirmaciÃ³n honesta.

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



  // Conocimientos bÃ¡sicos (sin proyecto pÃºblico que los respalde todavÃ­a)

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

 * Las catorce tarjetas tienen descripciÃ³n, problema, funcionalidades y stack;

 * FinovaTech, AutoAlDía, CursoTracker, GYM Control, RDV SYSTEMS y Reaction Race

 * tienen `imagen`. No hay diagramas.

 *

 * Siete tarjetas enlazan su repo real; las siete prÃ¡cticas acadÃ©micas (tres

 * webs, tres scripts Python y una evidencia PHP) no tienen repo pÃºblico. RDV

 * SYSTEMS tambiÃ©n tiene demo pÃºblica. No queda `demoPendiente`.

 *

 * RAF VESTIGIA vive en `robotica.proyectos`, su sitio natural. No se duplica

 * aquÃ­: la secciÃ³n "Proyectos" lo seÃ±ala y el contador de EstadÃ­sticas lo suma.

 */

export const proyectos: Proyecto[] = [

  {

    titulo: 'CursoTracker',

    destacado: true,

    estado: 'SaaS Â· Fase 09: evaluaciÃ³n',

    imagen: 'img/proyectos/cursotracker.png',

    descripcion:

      'SaaS multi-tenant para colegios y academias que gestiona estudiantes, cursos y notas y genera reportes y evidencias acadÃ©micas en PDF/Excel. Web responsive, accesible desde cualquier dispositivo.',

    problema:

      'La gestiÃ³n acadÃ©mica repartida entre hojas y documentos dificulta consolidar notas, asistencia y evidencias por centro. CursoTracker reÃºne esos datos con roles y aislamiento por instituciÃ³n.',

    funcionalidades: [

      'CRUD de estudiantes, cursos, perÃ­odos, asignaturas y usuarios',

      'Carga de notas por clase, perÃ­odo y corte, y asistencia diaria',

      'Reportes PDF/Excel: boletÃ­n por estudiante, sÃ¡bana por curso y estadÃ­sticas',

      'Roles para SuperAdmin, Rector, Coordinador, Docente, Estudiante, Padre y Secretario',

    ],

    participacion:

      'DesarrollÃ© el MVP completo: modelo de datos, autenticaciÃ³n, roles, CRUDs, carga de notas, reportes, pruebas y despliegue en red local.',

    seguridad: [

      'Auth.js con JWT, bcryptjs y validaciÃ³n Zod en los formularios.',

      'Permisos por rol: el docente ve solo sus clases, el estudiante su boletÃ­n y el padre solo los de sus hijos.',

      'Aislamiento multi-tenant verificado: rector ajeno 404 y padre ajeno 403.',

      'AuditLog en cada exportaciÃ³n y backup/ restauraciÃ³n documentada con mysqldump.',

    ],

    arquitectura: [

      'Next.js 16 App Router, React 19, TypeScript y Tailwind 4.',

      'Prisma 6 + MySQL/MariaDB; modelo v2 con UUID, Estudiante = Usuario + perfil y CursoAsignaturaDocente.',

      'SesiÃ³n con centroId y escala de calificaciÃ³n configurable por centro.',

    ],

    calidad: [

      'tsc 0, eslint 0, vitest 3/3 y next build OK.',

      'Smoke test 22/22 por rol y login de 5 roles demo con /panel 200.',

      '6 exportaciones validadas por magic bytes (PK xlsx, %PDF) y UTF-8; restauraciÃ³n probada 85/85 filas.',

    ],

    bitacora: [

      'SesiÃ³n con cookie invÃ¡lida resuelta: el proxy valida el JWE y limpia la cookie.',

      'Backup diario a las 23:00 con retenciÃ³n de 30 dÃ­as y health check HTTP+BD en verde.',

      'AuditorÃ­a npm documentada: 1 vulnerabilidad alta en xlsx sin fix disponible.',

    ],

    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Prisma', 'MySQL', 'Auth.js', 'Zod'],

    repositorio: 'https://github.com/JRafael1012/CursoTracker',

  },

  {

    titulo: 'AutoAlDía',

    destacado: true,

    estado: 'App mÃ³vil Â· Android',

    imagen: 'img/proyectos/autoaldia-inicio.png',

    descripcion:

      'AplicaciÃ³n mÃ³vil en Flutter para administrar uno o varios vehÃ­culos de forma offline-first: perfil, combustible, mantenimiento, gastos, documentos, seguros, impuestos, tuning y avisos. Todo se guarda en SQLite dentro del telÃ©fono: sin servidor, sin nube y sin cuentas.',

    problema:

      'Llevar el control de un vehÃ­culo entre notas, recibos y recordatorios dispersos hace difÃ­cil saber cuÃ¡ndo darle servicio o cuÃ¡nto se ha gastado. La app concentra ese historial en el dispositivo.',

    funcionalidades: [

      'Registro de vehÃ­culos, combustible, mantenimiento y gastos con resÃºmenes',

      'PapelerÃ­a, seguros, impuestos, prÃ©stamos, pagos recurrentes y presupuestos',

      'Notificaciones locales y respaldo/restauraciÃ³n de la base de datos',

      'PIN de bloqueo y modo claro/oscuro en Android',

    ],

    participacion:

      'Proyecto de aprendizaje desarrollado en Dart y Flutter: diseÃ±o de la app, capa de datos, lÃ³gica de negocio, interfaz, pruebas y documentaciÃ³n de decisiones.',

    seguridad: [

      'PIN opcional con hash HMAC-SHA256, sal por usuario y 100 000 iteraciones, calculado en isolate.',

      '5 intentos fallidos bloquean la app con espera creciente; el contador vive en SQLite, no en memoria.',

      'Sin cuentas ni nube: la informaciÃ³n permanece en SQLite local; el README documenta por quÃ© no se aÃ±adiÃ³ cifrado.',

    ],

    arquitectura: [

      'Flutter 3.41 con Riverpod, Drift (SQLite), Material 3 y esquema versionado v12.',

      '26 tablas y 22 DAOs; las cifras viven en docs/arquitectura.md Â§9 y un test las comprueba contra el cÃ³digo.',

      'Offline-first con migraciones versionadas y borrados en cascada dentro de transacciones en los DAOs.',

    ],

    calidad: [

      '221 pruebas en 27 archivos y flutter analyze sin issues, segÃºn el README y docs/arquitectura.md Â§9.',

      'Suite con base de datos real en disco, sin mocks de infraestructura.',

      'Test de ida y vuelta de respaldo/restauraciÃ³n y 14 capturas de diseÃ±o.',

    ],

    bitacora: [

      'Rendimiento por tanque lleno y costo por km calculados con las mismas cargas, sin guardar datos derivados.',

      'Las fotos se copian al almacenamiento permanente y se borran junto a su registro.',

      'Decisiones rechazadas tambiÃ©n documentadas en `plans/`: cifrado, biometrÃ­a y formato de respaldo.',

    ],

    stack: ['Dart', 'Flutter', 'Riverpod', 'Drift', 'SQLite', 'Material 3', 'Android'],

    repositorio: 'https://github.com/JRafael1012/AutoAlDia',

  },

  {

    titulo: 'FinovaTech',

    destacado: true,

    estado: 'Proyecto final Â· SENA',

    imagen: 'img/proyectos/finovatech.jpeg',

    descripcion:

      'Sistema de finanzas personales para estudiantes de bachillerato: registra ingresos y gastos, controla el presupuesto mensual, genera alertas y permite agendar sesiones. AplicaciÃ³n web con HTML/CSS/JS, Flask y MySQL, desarrollada por RDV Systems.',

    problema:

      'Sin un registro central, un estudiante no puede saber cuÃ¡nto le entra, cuÃ¡nto le sale ni cuÃ¡ndo se pasa del presupuesto. FinovaTech reÃºne movimientos, presupuesto y notificaciones en un solo lugar.',

    funcionalidades: [

      'Registro de ingresos y gastos con filtros y paginaciÃ³n en MySQL',

      'Presupuesto mensual, notificaciones y supervisiÃ³n de padres',

      'Agendamiento de sesiones con validaciÃ³n de fecha, hora y categorÃ­a',

      'Reportes con exportaciÃ³n CSV, PDF y grÃ¡fico PNG',

    ],

    participacion:

      'ParticipÃ© en el proyecto final de la formaciÃ³n SENA: modelo de datos, lÃ³gica de negocio, interfaz, seguridad y suite de pruebas.',

    seguridad: [

      'ContraseÃ±as cifradas con werkzeug.security y CSRF por sesiÃ³n validado con hmac.compare_digest.',

      'SQL parametrizado con %s, nombres de tabla en lista blanca y filtros por propietario en la base de datos.',

      'Cookies HttpOnly + SameSite=Lax, rotaciÃ³n de sesiÃ³n y cabeceras CSP, X-Frame-Options y nosniff.',

      'Bloqueo anti fuerza bruta y bitÃ¡cora de accesos visible solo para administradores.',

    ],

    arquitectura: [

      'MySQL con 11 tablas, triggers, procedimientos y una vista; modelo documentado en docs/MODELO_DATOS.md.',

      'Flask con fÃ¡brica create_app y blueprints por dominio: panel, registros, notificaciones, perfil, supervisiÃ³n, bitÃ¡cora y recuperaciÃ³n.',

      'Reportes generados con sp_generar_reporte y descarga de CSV, PDF y grÃ¡fico PNG desde /reportes.',

    ],

    calidad: [

      'Suite Ãºnica de 29 pruebas en tests/test_finovatech.py: flujo general y CP-01 a CP-06 de la actividad SENA.',

      'Casos lÃ­mite: montos no numÃ©ricos, NaN o inf; fechas mal formadas; textos fuera de longitud; validaciÃ³n del agendamiento.',

      'Coherencia del presupuesto en /panel, alta persistida en /lista y rechazo de POST sin token CSRF.',

    ],

    bitacora: [

      'RF-15: filtros q/tipo y paginaciÃ³n de 10 en 10 resueltos en MySQL.',

      'NormalizaciÃ³n de correo y usuario con strip/lower al registrar y autenticar.',

      'SeparaciÃ³n entre blueprints, modelos y plantillas; el cierre de sesiÃ³n es POST con CSRF, nunca GET.',

    ],

    stack: ['Python', 'Flask', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'Git'],

    distincion:

      'Graduado con Honores Â· Mejor Proyecto Final de PromociÃ³n (Ficha 3154526) y Representante Institucional en la Muestra de Proyectos de ArticulaciÃ³n SENA 2026 (CENIGRAF)',

    repositorio: 'https://github.com/RDVSYSTEMS/FinovaTech-',

  },

  {

    titulo: 'RDV SYSTEMS â€” Web corporativa',

    imagen: 'img/proyectos/rdvsystems.png',

    estado: 'Sitio corporativo Â· GitHub Pages',

    descripcion:

      'Sitio de presentaciÃ³n para RDV SYSTEMS con servicios de presencia digital, software a la medida y soporte TI, precios estimados, portafolio, testimonios y contacto por WhatsApp.',

    problema:

      'Un negocio tÃ©cnico necesita explicar con claridad quÃ© ofrece, cuÃ¡nto cuesta y cÃ³mo contactarlo. La web convierte esa informaciÃ³n en una landing completa y adaptable a mÃ³vil.',

    funcionalidades: [

      'Hero con propuesta de valor, CTA de cotizaciÃ³n y cifras del negocio',

      'Secciones de servicios, precios estimados, para quiÃ©n, nosotros y proceso',

      'Portafolio con FinovaTech, Tungig Store y CursoTracker',

      'Formulario de contacto que abre WhatsApp con honeypot anti-spam y chat flotante',

    ],

    participacion:

      'DesarrollÃ© la web completa en HTML, CSS y JavaScript, con SEO bÃ¡sico, PWA manifest, menÃº mÃ³vil, animaciones y despliegue en GitHub Pages.',

    seguridad: [

      'Formulario con honeypot anti-spam: los bots se ignoran sin mostrar error.',

      'Enlaces externos de WhatsApp usan rel="noopener" y apertura en pestaÃ±a nueva.',

      'Incluye robots.txt y site.webmanifest para indexaciÃ³n e instalaciÃ³n como app.',

    ],

    arquitectura: [

      'HTML semÃ¡ntico con secciones ancladas y CSS minificado en css/style.min.css; la fuente legible estÃ¡ en style.css.',

      'JavaScript vanilla con IntersectionObserver, menÃº accesible con aria-expanded y contadores animados.',

      'Despliegue estÃ¡tico en GitHub Pages mediante workflow de GitHub Actions.',

    ],

    calidad: [

      'Sitio publicado verificado: HTTP 200 en https://rdvsystems1012-oss.github.io/rdvsystems/.',

      'Favicon en varios tamaÃ±os, site.webmanifest y meta tags SEO/Open Graph.',

      'Las animaciones reveal, contadores y tilt 3D incluyen respeto a prefers-reduced-motion en los contadores.',

    ],

    bitacora: [

      'El formulario arma el mensaje con nombre, negocio y texto antes de abrir WhatsApp.',

      'El menÃº mÃ³vil actualiza aria-expanded y aria-label al abrir y cerrar.',

      'El footer muestra el aÃ±o dinÃ¡mico y mantiene copyright y redes en una misma lÃ­nea.',

    ],

    stack: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Pages', 'GitHub Actions', 'SEO', 'PWA'],

    demo: 'https://rdvsystems1012-oss.github.io/rdvsystems/',

    demoEtiqueta: 'Ver sitio',

    repositorio: 'https://github.com/rdvsystems1012-oss/rdvsystems',

  },

  {

    titulo: 'GYM Control',

    imagen: 'img/proyectos/gym.png',

    estado: 'Web Â· v2.0',

    descripcion:

      'AplicaciÃ³n web en Python (Flask) y MySQL para administrar un gimnasio: registro de clientes, inicio de sesiÃ³n por correo, tres roles con permisos y gestiÃ³n de reservas de entrenamientos con aprobaciÃ³n del administrador.',

    problema:

      'Coordinar entrenadores, horarios y solicitudes por mensajes o hojas sueltas duplica reservas y deja estados poco claros. El sistema centraliza la solicitud, la aprobaciÃ³n y el seguimiento de cada sesiÃ³n.',

    funcionalidades: [

      'Registro de clientes y login por correo con roles de administrador, entrenador y cliente',

      'Reserva directa (Modalidad A) o asignada por el gimnasio (Modalidad B)',

      'AprobaciÃ³n o rechazo con motivo y asignaciÃ³n de entrenador por el administrador',

      'Agenda del entrenador, disponibilidad semanal y sesiones completadas o canceladas',

    ],

    participacion:

      'DesarrollÃ© la aplicaciÃ³n Flask, las reglas de negocio de reservas, el esquema MySQL, las validaciones por rol y la documentaciÃ³n tÃ©cnica del sistema.',

    seguridad: [

      'ContraseÃ±as cifradas con hash de Werkzeug y sesiones protegidas.',

      'Validaciones en backend y permisos por rol en cada flujo: administrador, entrenador y cliente.',

      'Solo el administrador crea entrenadores; quien se registra desde /registro queda como cliente.',

    ],

    arquitectura: [

      'Flask con mÃ³dulos separados para usuarios, disponibilidad y reservas, ademÃ¡s de configuraciÃ³n y seguridad propias.',

      'MySQL administrado en XAMPP con el esquema completo en database/schema.sql.',

      'Estados de reserva: Pendiente â†’ Aprobada/Rechazada â†’ Completada/Cancelada.',

    ],

    calidad: [

      'Prueba de humo de los 3 roles: login, reserva directa, bloqueo de horarios duplicados, rechazo, aprobaciÃ³n, asignaciÃ³n, completar y cancelar.',

      'Script scripts/verificar.py para diagnosticar conexiÃ³n y reglas del sistema.',

      'DocumentaciÃ³n completa funciÃ³n por funciÃ³n en docs/DOCUMENTACION_COMPLETA.md.',

    ],

    bitacora: [

      'El horario queda bloqueado mientras la solicitud estÃ¡ pendiente y se libera al rechazar o cancelar.',

      'En Modalidad B se separa la elecciÃ³n de horario de la asignaciÃ³n de entrenador.',

      'Interfaz con Jinja2 y guÃ­a de ejecuciÃ³n en Windows con XAMPP y Flask.',

    ],

    stack: ['Python', 'Flask', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'Git'],

    repositorio: 'https://github.com/JRafael1012/GymControl',

  },

  {

    titulo: 'Nexfin Jr',

    estado: 'Bot de Telegram Â· Prototipo',

    descripcion:

      'Bot de Telegram en Python que consulta Yahoo Finance y envÃ­a reportes de mercado global, S&P 500 y Colombia con grÃ¡ficos y una recomendaciÃ³n basada en reglas.',

    problema:

      'Seguir divisas, criptomonedas, acciones y materias primas en varias fuentes es lento. Nexfin Jr reÃºne esos datos en un solo reporte periÃ³dico con una lectura rÃ¡pida del mercado.',

    funcionalidades: [

      'Comando /start con presentaciÃ³n del asistente financiero',

      'Reporte cada 30 minutos con USD/COP, EUR/USD, BTC/USD, ETH/USD, oro y petrÃ³leo',

      'Listado del S&P 500 desde Wikipedia con fallback y lista base de la BVC',

      'GrÃ¡fico de barras de variaciones y recomendaciÃ³n segÃºn promedios global, S&P 500 y Colombia',

    ],

    participacion:

      'ImplementÃ© el bot en Python con python-telegram-bot, yfinance, pandas y matplotlib, incluyendo el cÃ¡lculo de variaciones, el grÃ¡fico y el envÃ­o automÃ¡tico al chat.',

    seguridad: [

      'Token de Telegram y chat ID se leen desde variables de entorno; no se publican credenciales.',

      'Las consultas de mercado tienen manejo de excepciones para omitir tickers sin datos sin detener el reporte.',

      'El fallback del S&P 500 mantiene el reporte operativo si Wikipedia no responde.',

    ],

    arquitectura: [

      'Python con python-telegram-bot para el bot, yfinance para cotizaciones, pandas para tablas y matplotlib para grÃ¡ficos.',

      'El listado del S&P 500 se obtiene con pandas.read_html desde Wikipedia y cae a 5 sÃ­mbolos si falla.',

      'El grÃ¡fico se genera en memoria con BytesIO y se envÃ­a como foto al mismo chat.',

    ],

    calidad: [

      'Sintaxis verificada con py_compile en los dos mÃ³dulos publicados.',

      'Cada ticker se salta si no tiene dos dÃ­as de historia, evitando promedios con datos incompletos.',

      'Documento por fases: base del bot, anÃ¡lisis de noticias, consejero adaptativo e interfaz; las fases IA/web quedan planeadas, no implementadas.',

    ],

    bitacora: [

      'La recomendaciÃ³n compara promedios con un umbral de Â±0,5% para indicar oportunidad, cautela o estabilidad.',

      'HORA_ENVIO aparece desactivada en la configuraciÃ³n; el envÃ­o real se controla con el bucle de 30 minutos.',

      'El documento de fases prevÃ© marca y versiÃ³n 2.0 en la nube como expansiÃ³n futura.',

    ],

    stack: ['Python', 'Telegram', 'python-telegram-bot', 'yfinance', 'pandas', 'matplotlib'],

    repositorio: 'https://github.com/JRafael1012/Nexfin-JR',

  },

  {

    titulo: 'Reaction Race',

    estado: 'Proyecto en equipo Â· Local',

    imagen: 'img/proyectos/reaction-race.png',

    descripcion:

      'Sistema local de competiciÃ³n de tiempo de reacciÃ³n para dos jugadores, inspirado en las salidas de FÃ³rmula 1. Funciona en el navegador con teclado y estÃ¡ preparado para conectarse a un Arduino UNO por USB/Serial.',

    problema:

      'Probar reflejos entre dos personas exigÃ­a un cronÃ³metro manual y una seÃ±al visual improvisada. El proyecto unifica semÃ¡foro, mediciÃ³n, ganador e historial.',

    funcionalidades: [

      'Secuencia de luces roja, amarilla, verde y blanca con detecciÃ³n de salidas falsas',

      'MediciÃ³n con performance.now(), ganador/perdedor o empate y estadÃ­sticas',

      'Historial persistente en localStorage',

      'Firmware Arduino UNO y puente Web Serial',

    ],

    participacion:

      'Proyecto en equipo con Camilo Orjuela, Daniel Conde y Dilman Celis; trabajamos la interfaz web, la lÃ³gica de carrera y el protocolo Serial.',

    seguridad: [

      'Las teclas A y L solo responden mientras hay una carrera activa.',

      'La web funciona sin Internet ni dependencias externas; el historial queda en el navegador.',

    ],

    arquitectura: [

      'HTML5, CSS3 y JavaScript vanilla sin frameworks; localStorage guarda historial y nombres.',

      'handlePlayerReaction centraliza la reacciÃ³n y handleArduinoMessage queda listo para mensajes Serial.',

      'Firmware en arduino/ReactionRace.ino con pines fijos y eventos como SYSTEM_READY, RACE_START y RACE_FINISHED.',

    ],

    calidad: [

      'Protocolo Serial documentado con tiempos en milisegundos, salidas falsas, ganador y empate.',

      'GuÃ­a de conexiÃ³n y puesta en marcha con Arduino UNO a 115200 baudios.',

    ],

    bitacora: [

      'La secuencia de luces es idÃ©ntica en la web y en Arduino.',

      'Web Serial exige localhost o HTTPS; por eso la guÃ­a incluye python -m http.server 8000 --bind 127.0.0.1.',

    ],

    stack: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage', 'Web Serial', 'Arduino', 'C++'],

    repositorio: 'https://github.com/JRafael1012/-Reaction-Race',

  },

  {

    titulo: 'Buscaminas Web',

    imagen: 'img/proyectos/juego.png',

    estado: 'Web estÃ¡tica Â· Proyecto acadÃ©mico',

    descripcion:

      'ImplementaciÃ³n de Buscaminas en HTML, CSS y JavaScript con tres niveles, primera jugada segura, banderas, temporizador, sonidos y rÃ©cord local por dificultad.',

    problema:

      'Un juego clÃ¡sico sirve para practicar lÃ³gica de tablero, eventos y estado en JavaScript sin frameworks. Esta versiÃ³n aÃ±ade dificultades y feedback visual y sonoro.',

    funcionalidades: [

      'Niveles fÃ¡cil 9x9/10 minas, medio 16x16/40 y difÃ­cil 20x20/99',

      'Clic izquierdo para revelar y clic derecho para colocar banderas',

      'Primera jugada segura, expansiÃ³n de celdas vacÃ­as y contador de minas',

      'Temporizador, modal de victoria o derrota y rÃ©cord por dificultad',

    ],

    participacion:

      'DesarrollÃ© la clase Minesweeper con generaciÃ³n del tablero, cÃ¡lculo de minas vecinas, revelado recursivo y control de eventos del DOM.',

    seguridad: [

      'El juego es completamente local: no hay servidor ni envÃ­o de datos.',

      'El contador de minas se deriva de las banderas colocadas y se actualiza en cada acciÃ³n.',

    ],

    arquitectura: [

      'Clase Minesweeper que encapsula tablero, estado del juego, temporizador y sonidos.',

      'El tablero se renderiza dinÃ¡micamente y se regenera al cambiar dificultad o reiniciar.',

      'Cuatro efectos MP3 locales para clic, bandera, explosiÃ³n y victoria.',

    ],

    calidad: [

      'Sintaxis verificada con node --check en script.js.',

      'La primera jugada se regenera si cae sobre una mina, evitando perder al azar.',

      'Los rÃ©cords se guardan por nivel con las claves record_easy, record_medium y record_hard.',

    ],

    bitacora: [

      'El revelado de celdas vacÃ­as usa recursiÃ³n sobre las ocho celdas vecinas.',

      'El modal distingue derrota y victoria; al ganar se detiene el temporizador y se guarda el rÃ©cord.',

      'La interfaz incluye selector de dificultad, contador de minas y temporizador.',

    ],

    stack: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage', 'Web Audio'],

  },

  {

    titulo: 'Quiz de MecÃ¡nica Automotriz',

    imagen: 'img/proyectos/quiz.png',

    estado: 'Web estÃ¡tica Â· Proyecto acadÃ©mico',

    descripcion:

      'Quiz interactivo de 15 preguntas sobre carros, motos y camiones con navegaciÃ³n entre preguntas, puntaje, mensaje segÃºn el nivel y grÃ¡fico de aciertos y errores.',

    problema:

      'Repasar conceptos de mecÃ¡nica sin retroalimentaciÃ³n inmediata dificulta detectar fallos. El quiz entrega un puntaje final y un resumen visual al terminar.',

    funcionalidades: [

      '15 preguntas de mecÃ¡nica automotriz con opciones seleccionables',

      'Botones Siguiente y Anterior con barra de progreso',

      'Puntaje final con mensaje segÃºn porcentaje y opciÃ³n de reinicio',

      'GrÃ¡fico de aciertos y errores con Chart.js',

    ],

    participacion:

      'ImplementÃ© la interfaz, el banco de preguntas, la navegaciÃ³n, el cÃ¡lculo de puntaje y la vista de estadÃ­sticas en JavaScript puro.',

    seguridad: [

      'Todo el quiz se ejecuta en el navegador; no requiere backend ni envÃ­o de datos.',

      'La selecciÃ³n se valida antes de avanzar: no permite seguir sin elegir una opciÃ³n.',

    ],

    arquitectura: [

      'HTML con contenedor del quiz y secciÃ³n de estadÃ­sticas oculta hasta el final.',

      'preguntas.js separa el banco de preguntas, script.js controla el flujo y estadisticas.js dibuja la grÃ¡fica.',

      'Chart.js se carga por CDN y los resultados se mantienen en memoria durante la sesiÃ³n.',

    ],

    calidad: [

      'Sintaxis verificada con node --check en preguntas.js, script.js y estadisticas.js.',

      'CorregÃ­ una referencia sobrante en estadisticas.js que impedÃ­a cargar la grÃ¡fica.',

      'El reinicio limpia respuestas, resultados y puntaje antes de volver a la primera pregunta.',

    ],

    bitacora: [

      'La carpeta de origen menciona ICFES, pero el contenido real del quiz es mecÃ¡nica automotriz.',

      'Los mensajes van de â€œSigue estudiandoâ€ a â€œMaestro MecÃ¡nicoâ€ segÃºn el porcentaje obtenido.',

      'El grÃ¡fico muestra aciertos y errores en porcentaje con escala de 0 a 100.',

    ],

    stack: ['HTML5', 'CSS3', 'JavaScript', 'Chart.js'],

  },

  {

    titulo: 'Panel de Estudio ICFES',

    imagen: 'img/proyectos/ifec.png',

    estado: 'Web estÃ¡tica Â· Proyecto acadÃ©mico',

    descripcion:

      'Panel de estudio en HTML, CSS y JavaScript para organizar la preparaciÃ³n del ICFES: tareas con progreso, registro de horas por materia y estadÃ­sticas en barras.',

    problema:

      'Preparar un examen sin un lugar Ãºnico para tareas y horas de estudio dificulta medir el avance. Este panel guarda el progreso en el navegador y lo muestra con reloj, calendario y grÃ¡fico.',

    funcionalidades: [

      'Barra lateral con vistas de Tareas, EstadÃ­sticas y Plan ICFES',

      'Alta, finalizaciÃ³n y borrado de tareas con barra de progreso',

      'Registro de horas por materia con localStorage',

      'GrÃ¡fico de barras con Chart.js y reloj/fecha en vivo',

    ],

    participacion:

      'ConstruÃ­ la interfaz y la lÃ³gica en JavaScript puro, incluido el guardado local y la vista de estadÃ­sticas con Chart.js.',

    seguridad: [

      'No envÃ­a datos a servidores: tareas y horas quedan en localStorage del navegador.',

      'Valida que las horas sean mayores a cero antes de guardar una sesiÃ³n de estudio.',

    ],

    arquitectura: [

      'HTML fijo con barra lateral, contenido dinÃ¡mico y widgets de calendario/reloj.',

      'JavaScript organizado por funciones: verTareas, planICFES y verEstadisticas.',

      'Chart.js cargado por CDN para el grÃ¡fico de horas por materia.',

    ],

    calidad: [

      'Sintaxis verificada con node --check en app.js.',

      'Datos persistentes entre recargas mediante localStorage.',

      'Interfaz en espaÃ±ol con las materias del ICFES: MatemÃ¡ticas, Lectura crÃ­tica, Ciencias, Sociales e InglÃ©s.',

    ],

    bitacora: [

      'CorregÃ­ el reloj: sus elementos salieron del contenido reemplazable y ahora se actualizan sin error cada segundo.',

      'El progreso se calcula como tareas finalizadas sobre total y se redondea a enteros.',

    ],

    stack: ['HTML5', 'CSS3', 'JavaScript', 'Chart.js', 'LocalStorage'],

  },

  {

    titulo: 'JRAC Hacker Clock',

    imagen: 'img/proyectos/reloj.png',

    estado: 'AplicaciÃ³n de escritorio Â· Python/Tkinter',

    descripcion:

      'Reloj de escritorio en Tkinter con estÃ©tica Matrix, hora de BogotÃ¡, zonas horarias, clima por wttr.in, alarma configurable y animaciÃ³n en canvas.',

    problema:

      'Un reloj de escritorio sirve para practicar interfaces grÃ¡ficas, hilos y consumo de APIs sin bloquear la interfaz.',

    funcionalidades: [

      'Hora grande en BogotÃ¡ y fecha en vivo',

      'Hora de New York y Tokio con ZoneInfo',

      'Clima de BogotÃ¡ consultado cada 10 minutos en un hilo secundario',

      'Alarma HH:MM:SS configurable, beep multiplataforma y animaciÃ³n Matrix',

    ],

    participacion:

      'ConstruÃ­ la interfaz con Tkinter, el bucle de actualizaciÃ³n con after(), el hilo del clima y la lÃ³gica de alarma.',

    seguridad: [

      'La consulta de clima usa timeout de 5 segundos y muestra mensaje amigable si falla.',

      'Si requests no estÃ¡ instalado, la app indica la dependencia en vez de cerrarse.',

      'Escape cierra la ventana en modo pantalla completa.',

    ],

    arquitectura: [

      'Tkinter con labels, frame de alarma y canvas para la animaciÃ³n.',

      'datetime mÃ¡s ZoneInfo para BogotÃ¡, New York y Tokio.',

      'threading para clima y beep; ventana.after(1000, actualizar) para no bloquear la UI.',

    ],

    calidad: [

      'Sintaxis verificada con py_compile.',

      'El hilo del clima es daemon y se cierra con la ventana.',

      'La alarma usa una bandera para sonar una sola vez por minuto.',

    ],

    bitacora: [

      'La animaciÃ³n Matrix dibuja columnas "01" en verde sobre el canvas.',

      'La hora de alarma se cambia desde un Entry sin reiniciar el programa.',

      'El beep usa winsound en Windows y carÃ¡cter de campana en Mac/Linux.',

    ],

    stack: ['Python', 'Tkinter', 'ZoneInfo', 'Requests', 'Threading'],

  },

  {

    titulo: 'El Enigma del Valle Perdido',

    imagen: 'img/proyectos/cuento.png',

    estado: 'Aventura de texto Â· Python',

    descripcion:

      'Aventura de texto interactiva con tres caminos, acertijos, inventario, energÃ­a, finales alternos, logros y sistema de experiencia.',

    problema:

      'Una narrativa ramificada permite practicar control de flujo, validaciÃ³n de entradas y estado del jugador sin interfaz grÃ¡fica.',

    funcionalidades: [

      'Tres rutas: sendero del sol, rÃ­o y bosque, cada una con su acertijo',

      'Inventario dinÃ¡mico con objetos que se consumen o se combinan',

      'ExploraciÃ³n de zonas, energÃ­a limitada y finales segÃºn decisiones',

      'Logros, experiencia y tres niveles: Novato, Explorador Experto y Leyenda',

    ],

    participacion:

      'ImplementÃ© la historia y sus sistemas en Python: validaciÃ³n sÃ­/no, rutas, inventario, energÃ­a, finales secretos y progresiÃ³n.',

    seguridad: [

      'Valida respuestas sÃ­/no y edad antes de continuar, evitando entradas invÃ¡lidas.',

      'Las opciones de camino se repiten hasta recibir 1, 2 o 3.',

    ],

    arquitectura: [

      'Funciones por camino: camino_sol, camino_rio y camino_bosque devuelven energÃ­a y modifican inventario.',

      'Estado sencillo en variables de inventario, energÃ­a, zonas exploradas y experiencia.',

      'Salida por consola con emojis y mensajes narrativos.',

    ],

    calidad: [

      'Sintaxis verificada con py_compile.',

      'CorregÃ­ la validaciÃ³n de sÃ­/no para aceptar tildes y mayÃºsculas.',

      'CorregÃ­ una barra invertida sobrante en el mensaje final.',

    ],

    bitacora: [

      'La brÃºjula y el agua se consumen y cambian la energÃ­a segÃºn la ruta elegida.',

      'La llave dorada tiene prioridad sobre la antigua para evitar finales duplicados.',

      'La combinaciÃ³n de gema solar y pluma encantada desbloquea el Sendero de los Ecos.',

    ],

    stack: ['Python'],

  },

  {

    titulo: 'Calculadora BÃ¡sica',

    imagen: 'img/proyectos/calculadora.png',

    estado: 'Script de consola Â· Python',

    descripcion:

      'Calculadora de consola en Python con menÃº de suma, resta, multiplicaciÃ³n y divisiÃ³n, validaciÃ³n de entrada y control de divisiÃ³n por cero.',

    problema:

      'Una calculadora por terminal sirve para practicar entrada de datos, condicionales y bucles con mensajes claros de error.',

    funcionalidades: [

      'MenÃº con operaciones 1-4 y opciÃ³n 0 para salir',

      'Lectura de nÃºmeros decimales con reintento si la entrada no es vÃ¡lida',

      'Resultado mostrado junto con la expresiÃ³n formateada',

      'Manejo explÃ­cito de divisiÃ³n por cero',

    ],

    participacion:

      'ImplementÃ© las funciones obtener_numero, calcular y main para separar validaciÃ³n, operaciÃ³n y menÃº.',

    seguridad: [

      'Valida el tipo de dato antes de calcular y repite la pregunta si no es nÃºmero.',

      'La divisiÃ³n por cero se detecta antes de operar y muestra un error controlado.',

    ],

    arquitectura: [

      'Funciones separadas para cÃ¡lculo y validaciÃ³n, reutilizables desde el menÃº.',

      'Bucle principal con continue para opciÃ³n invÃ¡lida y break para salir.',

      'Salida formateada con cajas Unicode y f-strings.',

    ],

    calidad: [

      'Sintaxis verificada con py_compile.',

      'Sin dependencias externas: usa solo la biblioteca estÃ¡ndar.',

      'Flujo completo: elegir operaciÃ³n, ingresar datos, mostrar resultado y repetir.',

    ],

    bitacora: [

      'La validaciÃ³n evita que ValueError interrumpa el programa.',

      'El menÃº distingue operaciÃ³n invÃ¡lida de divisiÃ³n por cero para dar mensajes distintos.',

      'Los nÃºmeros se manejan como float para admitir decimales.',

    ],

    stack: ['Python'],

  },

  {

    titulo: 'Calculadora PHP â€” Taller de funciones',

    imagen: 'img/proyectos/calculadoraphp.png',

    estado: 'Evidencia SENA Â· PHP',

    descripcion:

      'Ejercicio de PHP que separa las operaciones en una biblioteca de funciones y muestra ejemplos de suma, resta, multiplicaciÃ³n y divisiÃ³n.',

    problema:

      'Evidencia del taller â€œUso de funcionesâ€ para practicar parÃ¡metros, valores por defecto, switch y control de divisiÃ³n por cero.',

    funcionalidades: [

      'FunciÃ³n operaciones($num1, $num2, $operacion = "S")',

      'CÃ³digos S, R, M y D para cada operaciÃ³n',

      'Valor por defecto de suma si no se envÃ­a la operaciÃ³n',

      'Mensajes para divisiÃ³n por cero y operaciÃ³n no vÃ¡lida',

    ],

    participacion:

      'DesarrollÃ© la biblioteca de funciones y el script de ejemplos como evidencia del programa Desarrollo Web con PHP del SENA.',

    seguridad: [

      'La divisiÃ³n por cero se controla antes de dividir.',

      'Cualquier operaciÃ³n desconocida devuelve â€œOperaciÃ³n no vÃ¡lidaâ€ en vez de fallar.',

    ],

    arquitectura: [

      'index.php incluye biblioteca.php con require_once y muestra los resultados.',

      'biblioteca.php encapsula la lÃ³gica en una sola funciÃ³n con switch.',

      'Salida HTML simple con saltos de lÃ­nea <br>.',

    ],

    calidad: [

      'LÃ³gica dividida en archivo de biblioteca y script de ejemplos.',

      'Cubre las cuatro operaciones y el caso por defecto con los mismos operandos.',

      'PrÃ¡ctica breve y autocontenida, sin dependencias externas.',

    ],

    bitacora: [

      'El encabezado registra desarrollador, programa de formaciÃ³n y evidencia.',

      'Los ejemplos usan 10 y 5 para las cuatro operaciones mÃ¡s la llamada por defecto.',

      'Es una prÃ¡ctica acadÃ©mica breve, no una aplicaciÃ³n con interfaz.',

    ],

    stack: ['PHP', 'SENA'],

  },

];



/**

 * â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

 *  DATOS CONFIGURABLES â€” CONTACTO

 * â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

 *

 *  Este bloque es el ÃšNICO sitio donde se tocan las coordenadas de contacto.

 *  Todo lo demÃ¡s (las tarjetas, el CTA, el `mailto:`) se construye a partir de

 *  aquÃ­, asÃ­ que no hay URLs repetidas por el cÃ³digo.

 *

 *  Â· Â¿Cambiaste tu nÃºmero de WhatsApp?  â†’ `whatsappNumber`, lÃ­nea de abajo.

 *  Â· Â¿Cambiaste tu LinkedIn?             â†’ `linkedinUrl`, lÃ­nea de abajo.

 *  Â· Â¿Cambiaste tu correo?               â†’ `email`, lÃ­nea de abajo.

 *

 *  â”€â”€ WhatsApp â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

 *  `whatsappNumber` es SOLO el nÃºmero, en formato internacional y SIN `+`,

 *  sin espacios, guiones ni parÃ©ntesis. Ejemplo: `573238176273`.

 *

 *  El nÃºmero no se inventa: es el que ya usaba el Hero en sus redes. Si ya no

 *  es el tuyo, cÃ¡mbialo aquÃ­ y se actualiza la tarjeta de Contacto. La tarjeta

 *  del Hero tiene su propia copia hardcodeada en `Hero.astro`, que no se toca

 *  aquÃ­ porque esa secciÃ³n queda fuera de este trabajo.

 */

export const datosContacto = {

  email: 'rafaelarlant1012@gmail.com',

  githubUrl: 'https://github.com/JRafael1012',

  githubUsername: '@JRafael1012',

  linkedinUrl: 'https://www.linkedin.com/in/rafael-arlant-cortes-b735412b3/',

  whatsappNumber: '573238176273',

  /** Texto que WhatsApp abre ya escrito. Se codifica solo, no a mano. */

  whatsappMessage:

    'Hola Rafael, vi tu portafolio y me gustarÃ­a hablar contigo sobre un proyecto.',

} as const;



/** `true` si hay nÃºmero de WhatsApp con el que construir el enlace. */

export const whatsappConfigurado = datosContacto.whatsappNumber.length > 0;



/**

 * Enlace de WhatsApp con el mensaje ya codificado, o `null` si falta el nÃºmero.

 * Se construye con `encodeURIComponent` porque el mensaje lleva acentos y signos

 * de interrogaciÃ³n, que romperÃ­an la URL si se escribieran a mano.

 */

export const whatsappUrl = whatsappConfigurado

  ? `https://wa.me/${datosContacto.whatsappNumber}?text=${encodeURIComponent(

      datosContacto.whatsappMessage,

    )}`

  : null;



/** Enlace `mailto:` del correo, listo para el CTA. */

export const correoUrl = `mailto:${datosContacto.email}`;



/**

 * El nÃºmero tal como se lee en la tarjeta, que es distinto de como se usa en

 * la URL: aquÃ­ sÃ­ lleva `+` y espacios, porque es para ojos humanos. Un nÃºmero

 * colombiano (57 + 10 dÃ­gitos) sale como `+57 323 817 6273`; cualquier otro

 * formato cae en `+573...` sin inventar agrupamientos.

 */

export const whatsappDisplay = (() => {

  const n = datosContacto.whatsappNumber;

  if (!n) return 'Sin nÃºmero configurado';

  if (/^57\d{10}$/.test(n)) {

    return `+57 ${n.slice(2, 5)} ${n.slice(5, 8)} ${n.slice(8)}`;

  }

  return `+${n}`;

})();



/**

 * PENDIENTE: hay un segundo correo, jonatanarlantcortes14@gmail.com, que

 * puede aÃ±adirse como entrada aparte si se quiere publicarlo tambiÃ©n.

 */

export const contacto: Contacto[] = [

  {

    label: 'Correo',

    valor: datosContacto.email,

    href: correoUrl,

    descripcion: 'La forma mÃ¡s rÃ¡pida de contactarme.',

    icono: 'Mail',

    destacado: true,

  },

  {

    label: 'GitHub',

    valor: datosContacto.githubUsername,

    href: datosContacto.githubUrl,

    descripcion: 'Mis proyectos y cÃ³digo.',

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

 * La secciÃ³n Certificaciones estÃ¡ siempre en la pÃ¡gina: el usuario quiere el

 * hueco reservado y rellenarlo despuÃ©s. Con este array vacÃ­o se muestra un

 * aviso en lugar de tarjetas (src/components/Certificaciones.astro).

 *

 * PENDIENTE: queda sin cargar `certificado-jonatan-rafael-arlant-cortes.pdf`

 * (el PDF es una imagen sin texto); falta el nombre del curso, la instituciÃ³n

 * y el aÃ±o. Los dos de Coursera ya estÃ¡n cargados con los datos leÃ­dos del

 * propio PDF, que es la fuente real.

 */

export interface Certificacion {

  /** Nombre del curso o de la certificaciÃ³n, tal como aparece en el diploma. */

  titulo: string;

  /** QuiÃ©n la emite: instituciÃ³n, plataforma o empresa. */

  institucion: string;

  /** AÃ±o de obtenciÃ³n. Si falta, la tarjeta no pinta el aÃ±o. */

  anio?: string;

  /**

   * DÃ³nde se ve el certificado. Dos formatos y el componente los distingue:

   *   Â· `https://...` â†’ enlace externo, se abre en pestaÃ±a nueva.

   *   Â· `certificados/archivo.pdf` â†’ archivo dentro de `public/`, y la ruta

   *     se antepone con `withBase()` para que no dÃ© 404 en GitHub Pages.

   * Si falta, la tarjeta sale sin botÃ³n.

   */

  url?: string;

}



export const certificaciones: Certificacion[] = [

  {

    titulo: 'ApropiaciÃ³n de los conceptos en ciberseguridad',

    institucion: 'SENA',

    anio: '2026',

    url: 'certificados/apropiacion-conceptos-ciberseguridad.pdf',

  },

  {

    titulo: 'TrÃ¡mites legales para la constituciÃ³n de una empresa',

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

    titulo: 'TransformaciÃ³n de datos en modelos de inteligencia artificial',

    institucion: 'SENA',

    anio: '2025',

    url: 'certificados/transformacion-datos-modelos-ia.pdf',

  },

  {

    titulo: 'AplicaciÃ³n de herramientas del procesador de texto Microsoft Word',

    institucion: 'SENA',

    anio: '2025',

    url: 'certificados/aplicacion-herramientas-microsoft-word.pdf',

  },

  {

    titulo: 'CÃ³mo resolver problemas y tomar decisiones con eficacia',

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

    titulo: 'Procesos de soporte tÃ©cnico para el mantenimiento de equipos de cÃ³mputo',

    institucion: 'SENA',

    anio: '2025',

    url: 'certificados/procesos-soporte-tecnico-mantenimiento-equipos.pdf',

  },

  {

    titulo: 'Controles y seguridad informÃ¡tica',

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

    titulo: 'ElaboraciÃ³n del presupuesto para el manejo de las finanzas personales',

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

    titulo: 'Aspectos bÃ¡sicos: Datos, datos, en todas partes',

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

 * El objetivo principal del portafolio es conseguir empleo o prÃ¡cticas, no

 * clientes, asÃ­ que la secciÃ³n es corta y se presenta como "quÃ© sÃ© hacer", no

 * como un catÃ¡logo de agencia. Las descripciones son las que propuso el

 * usuario en la guÃ­a de portafolio; los iconos son de `lucide-astro`.

 */

export interface Servicio {

  titulo: string;

  descripcion: string;

  /** Icono de `lucide-astro`. Solo existen los seis mapeados en

   *  `Servicios.astro`; no se aÃ±ade uno nuevo sin mapearlo allÃ­. */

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

    descripcion: 'MVC aplicado en FinovaTech y en el sistema vehicular, con lÃ³gica separada de la interfaz.',

    icono: 'Code',

  },

  {

    titulo: 'Bases de datos',

    descripcion: 'Modelado Entidad-RelaciÃ³n y consultas parametrizadas en MySQL para FinovaTech y el sistema vehicular.',

    icono: 'Database',

  },

  {

    titulo: 'AutomatizaciÃ³n',

    descripcion: 'AutomatizaciÃ³n de tareas y procesos.',

    icono: 'Workflow',

  },

  {

    titulo: 'Mantenimiento',

    descripcion: 'DepuraciÃ³n de errores, pruebas funcionales y mejora continua de sistemas.',

    icono: 'Wrench',

  },

  {

    titulo: 'Ciberseguridad',

    descripcion: 'ValidaciÃ³n de formularios y consultas parametrizadas en los proyectos de MySQL; reconocimiento controlado en laboratorio con Kali Linux.',

    icono: 'ShieldCheck',

  },

];



/**

 * Proceso de trabajo (guÃ­a 24). Siete pasos de cÃ³mo se desarrolla una

 * soluciÃ³n. Son descripciones del proceso, no logros: no se inventa nada.

 */

export interface PasoProceso {

  numero: string;

  titulo: string;

  detalle: string;

}



export const proceso: PasoProceso[] = [

  { numero: '01', titulo: 'Entender', detalle: 'Clarificar quÃ© problema resuelve y quÃ© debe hacer.' },

  { numero: '02', titulo: 'Investigar', detalle: 'Reunir lo que ya se sabe y las herramientas a usar.' },

  { numero: '03', titulo: 'DiseÃ±ar', detalle: 'Definir la estructura, los datos y las pantallas antes del cÃ³digo.' },

  { numero: '04', titulo: 'Desarrollar', detalle: 'Construir la soluciÃ³n por partes, con versiones controladas.' },

  { numero: '05', titulo: 'Probar', detalle: 'Verificar que cada funciÃ³n cumple lo que promete.' },

  { numero: '06', titulo: 'Mejorar', detalle: 'Corregir lo que falle y pulir la experiencia.' },

  { numero: '07', titulo: 'Publicar', detalle: 'Dejar la soluciÃ³n en funcionamiento y disponible.' },

];



/**

 * Idiomas (guÃ­a 27). Nivel honesto y con fuente: el B1 lo confirma el usuario

 * "segÃºn el ICFES". Si algÃºn dÃ­a hay un certificado a la mano, se actualiza.

 */

export const idiomas = [

  { idioma: 'EspaÃ±ol', nivel: 'Nativo' },

  { idioma: 'InglÃ©s', nivel: 'B1 Â· ICFES, mejorando' },

] as const;



/**

 * Cifras de la secciÃ³n EstadÃ­sticas (D38).

 *

 * La regla: solo nÃºmeros desprendidos de los datos reales de este archivo, o

 * confirmados por el usuario. Nada de "10+ proyectos" redondeado hacia arriba:

 * si el dato no existe, no se muestra.

 *  Â· proyectos: `proyectos.length` (14) + `robotica.proyectos.length` (1) = 15.

 *  Â· aÃ±osRobotica: los 6 que ya afirma el subtÃ­tulo de `robotica`.

 *  Â· tecnologiasYHerramientas: `stack.length` = 27, incluidas las que la

 *    cinta separa en "Conocimientos bÃ¡sicos".

 *  Â· certificaciones: `certificaciones.length` = 13.

 */

export const estadisticas = {

  proyectos: proyectos.length + robotica.proyectos.length,

  añosRobotica: 6,

  tecnologiasYHerramientas: stack.length,

  certificaciones: certificaciones.length,

} as const;



export const años = String(new Date().getFullYear());



