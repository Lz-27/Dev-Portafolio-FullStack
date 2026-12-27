/**
 * ============================================
 * PORTAFOLIO — FUENTE ÚNICA DE VERDAD
 * ============================================
 * Todos los textos, datos y configuración del portafolio
 * residen aquí. Los componentes SOLO consumen este archivo.
 */

import profileImg from "./img/profile.png";

export const PERSONAL = {
  nombre: "Tu Nombre Completo",
  titulo: "Ingeniero de Sistemas",
  rolCorto: "Full Stack & Data Science",
  subtitulo: "Full Stack Developer & Data Science Specialist",
  eslogan: "Ingeniería de software para problemas que importan.",
  descripcion:
    "Ingeniero de Sistemas especializado en desarrollo Full Stack, ciencia de datos y machine learning. Diseño y construyo productos digitales completos: de la arquitectura y la API a la interfaz que usa el cliente.",
  email: "keloiso271714@gmail.com",
  telefono: "+51 939 943 007",
  ubicacion: "Lima, Perú",
  zonaHoraria: "America/Lima",
  disponibilidad: "Disponible para nuevos proyectos",
  respuesta: "Respuesta en menos de 24 h",
  cv: "https://drive.google.com/file/d/TU_ID_AQUI/view",
  foto: profileImg,
};

export const SOCIAL = {
  github: "https://github.com/Lz-27",
  linkedin: "https://www.linkedin.com/in/luis-adrian-castillo-alvarez-b9b38a30a/",
  whatsapp: "https://wa.me/51939943007",
  telegram: "https://t.me/tu-usuario",
  instagram: "https://instagram.com/tu-usuario",
  email: "mailto:keloiso271714@gmail.com",
};

export const NAV_LINKS = [
  { href: "#home",     label: "Inicio" },
  { href: "#about",    label: "Sobre mí" },
  { href: "#services", label: "Servicios" },
  { href: "#skills",   label: "Stack" },
  { href: "#projects", label: "Proyectos" },
  { href: "#timeline", label: "Experiencia" },
  { href: "#contact",  label: "Contacto" },
];

export const STATS = [
  { value: 3,  suffix: "+", label: "Años de experiencia" },
  { value: 15, suffix: "+", label: "Proyectos completados" },
  { value: 10, suffix: "+", label: "Certificaciones" },
  { value: 20, suffix: "+", label: "Tecnologías" },
];

// ─── SKILLS ───────────────────────────────────────────────────────────────────

export const CORE_SKILLS = [
  { name: "Python",     abbr: "PY",  color: "#3776AB", note: "Datos & backend" },
  { name: "React",      abbr: "RX",  color: "#61DAFB", note: "Interfaces" },
  { name: "FastAPI",    abbr: "FA",  color: "#009688", note: "APIs" },
  { name: "TensorFlow", abbr: "TF",  color: "#FF6F00", note: "Machine learning" },
];

export const SKILLS_CATEGORIES = [
  {
    id: "languages",
    label: "Lenguajes",
    icon: "Code2",
    skills: [
      { name: "Python",     abbr: "PY",  color: "#3776AB" },
      { name: "JavaScript", abbr: "JS",  color: "#F7DF1E" },
      { name: "TypeScript", abbr: "TS",  color: "#3178C6" },
      { name: "SQL",        abbr: "SQL", color: "#336791" },
      { name: "Java",       abbr: "JV",  color: "#ED8B00" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    icon: "Monitor",
    skills: [
      { name: "React",           abbr: "RX",  color: "#61DAFB" },
      { name: "Next.js",         abbr: "NX",  color: "#E5E7EB" },
      { name: "CSS / Tailwind",  abbr: "CSS", color: "#38BDF8" },
      { name: "HTML5",           abbr: "H5",  color: "#E34F26" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    icon: "Server",
    skills: [
      { name: "FastAPI", abbr: "FA", color: "#009688" },
      { name: "Node.js", abbr: "ND", color: "#339933" },
      { name: "Django",  abbr: "DJ", color: "#44B78B" },
      { name: "Express", abbr: "EX", color: "#E5E7EB" },
    ],
  },
  {
    id: "data",
    label: "Data & ML",
    icon: "BrainCircuit",
    skills: [
      { name: "TensorFlow",    abbr: "TF", color: "#FF6F00" },
      { name: "PyTorch",       abbr: "PT", color: "#EE4C2C" },
      { name: "Pandas",        abbr: "PD", color: "#A78BFA" },
      { name: "Scikit-Learn",  abbr: "SK", color: "#F7931E" },
      { name: "OpenCV",        abbr: "CV", color: "#5C3EE8" },
    ],
  },
  {
    id: "tools",
    label: "Bases & herramientas",
    icon: "Wrench",
    skills: [
      { name: "PostgreSQL", abbr: "PG",  color: "#336791" },
      { name: "MongoDB",    abbr: "MG",  color: "#47A248" },
      { name: "Docker",     abbr: "DK",  color: "#2496ED" },
      { name: "Git",        abbr: "GIT", color: "#F05032" },
      { name: "AWS",        abbr: "AWS", color: "#FF9900" },
    ],
  },
];

// Marquee de tecnologías
export const TECH_TICKER = [
  "Python", "React", "FastAPI", "TensorFlow", "Node.js",
  "PostgreSQL", "Docker", "TypeScript", "PyTorch", "Django",
  "MongoDB", "AWS", "Git", "OpenCV", "Pandas", "NumPy",
  "Scikit-Learn", "Next.js", "GraphQL", "Redis",
];

// ─── SERVICES ─────────────────────────────────────────────────────────────────

export const SERVICES = [
  {
    id: "web",
    icon: "LayoutDashboard",
    title: "Desarrollo web full-stack",
    description:
      "Aplicaciones web completas con React, TypeScript y APIs robustas. Interfaces rápidas, accesibles y preparadas para crecer.",
    deliverables: ["SPA / SSR", "Design system", "Testing", "Deploy"],
    ideal: "MVPs, productos y paneles",
  },
  {
    id: "backend",
    icon: "Server",
    title: "APIs & arquitectura backend",
    description:
      "APIs REST y servicios backend con FastAPI, Node.js y PostgreSQL. Modelado de datos, autenticación y despliegue containerizado.",
    deliverables: ["REST API", "Auth JWT", "PostgreSQL", "Docker"],
    ideal: "Sistemas y microservicios",
  },
  {
    id: "data",
    icon: "BrainCircuit",
    title: "Data science & machine learning",
    description:
      "Modelos predictivos, pipelines de datos y dashboards que convierten información dispersa en decisiones concretas.",
    deliverables: ["ETL", "ML models", "Dashboards", "MLOps"],
    ideal: "Equipos con datos",
  },
  {
    id: "automation",
    icon: "Workflow",
    title: "Automatización & consultoría",
    description:
      "Automatizaciones, integraciones y auditoría técnica para eliminar trabajo manual y ordenar el stack.",
    deliverables: ["Automation", "Integrations", "Audit", "Roadmap"],
    ideal: "Operaciones y procesos",
  },
];

// ─── PROCESS ──────────────────────────────────────────────────────────────────

export const PROCESS = [
  {
    title: "Descubrimiento",
    description:
      "Entiendo el problema, el contexto y las restricciones. Definimos alcance, prioridades y criterios de éxito antes de tocar código.",
    icon: "Search",
  },
  {
    title: "Arquitectura",
    description:
      "Diseño el modelo de datos, la API y la interfaz. Un plan técnico claro evita retrabajo y decisiones caras después.",
    icon: "PenTool",
  },
  {
    title: "Desarrollo",
    description:
      "Construyo por hitos con demos funcionales. Código revisado, documentado y testeado en cada entrega.",
    icon: "Code2",
  },
  {
    title: "Entrega & soporte",
    description:
      "Despliegue, documentación y acompañamiento. La solución queda en tus manos, no en una caja negra.",
    icon: "Rocket",
  },
];

export const COMMITMENTS = [
  "Comunicación directa, sin intermediarios",
  "Entregas por hitos con demos funcionales",
  "Código documentado y listo para crecer",
];

export const ENGAGEMENTS = [
  {
    icon: "Package",
    title: "Proyecto cerrado",
    text: "Alcance, hitos y entregables definidos desde el inicio.",
  },
  {
    icon: "RefreshCw",
    title: "Retainer mensual",
    text: "Evolución y soporte continuo para un producto vivo.",
  },
  {
    icon: "Compass",
    title: "Consultoría",
    text: "Auditoría técnica y decisiones de arquitectura puntuales.",
  },
];

// ─── CERTIFICATIONS ───────────────────────────────────────────────────────────

export const CERT_CATEGORIES = [
  { id: "all",   label: "Todas" },
  { id: "data",  label: "Data & IA" },
  { id: "cloud", label: "Cloud" },
  { id: "dev",   label: "Desarrollo" },
];

export const CERTIFICATIONS = [
  {
    id: 1,
    titulo: "Universidad Desarrollo Web",
    emisor: "Udemy",
    fecha: "2026",
    categoria: "dev",
    categoriaLabel: "Desarrollo",
    imagen: "/certificados/Universidad Desarrollo Web (30h).jpg",
    credencial: "https://www.udemy.com/",
    descripcion:
      "Formación integral de desarrollo web front-end: estructura, estilos, interactividad y buenas prácticas de interfaz.",
    habilidades: ["HTML", "CSS", "JavaScript", "Frontend"],
  },
  {
    id: 2,
    titulo: "AWS Cloud Practitioner",
    emisor: "Amazon Web Services",
    fecha: "2023",
    categoria: "cloud",
    categoriaLabel: "Cloud",
    imagen: null,
    credencial: "https://aws.amazon.com/certification/",
    descripcion:
      "Fundamentos de servicios cloud de AWS: computación, almacenamiento, redes, seguridad y arquitectura de soluciones.",
    habilidades: ["AWS", "Cloud Computing", "S3", "EC2", "IAM"],
  },
  {
    id: 3,
    titulo: "TensorFlow Developer Certificate",
    emisor: "Google",
    fecha: "2023",
    categoria: "data",
    categoriaLabel: "Data & IA",
    imagen: null,
    credencial: "https://www.tensorflow.org/certificate",
    descripcion:
      "Construcción y entrenamiento de modelos de deep learning para visión computacional, NLP y series temporales.",
    habilidades: ["TensorFlow", "Deep Learning", "NLP", "Computer Vision"],
  },
  {
    id: 4,
    titulo: "React Developer Certification",
    emisor: "Meta",
    fecha: "2022",
    categoria: "dev",
    categoriaLabel: "Desarrollo",
    imagen: null,
    credencial: "https://www.coursera.org/professional-certificates/meta-front-end-developer",
    descripcion:
      "Dominio del ecosistema React: hooks, context, routing, state management y optimización de rendimiento.",
    habilidades: ["React", "JavaScript", "Redux", "REST APIs"],
  },
  {
    id: 5,
    titulo: "Python for Everybody Specialization",
    emisor: "University of Michigan",
    fecha: "2021",
    categoria: "dev",
    categoriaLabel: "Desarrollo",
    imagen: null,
    credencial: "https://www.coursera.org/specializations/python",
    descripcion:
      "Especialización completa en Python abarcando desde fundamentos hasta bases de datos, web scraping y APIs.",
    habilidades: ["Python", "SQL", "Web Scraping", "APIs"],
  },
  {
    id: 6,
    titulo: "Docker & Kubernetes Essentials",
    emisor: "Linux Foundation",
    fecha: "2023",
    categoria: "cloud",
    categoriaLabel: "Cloud",
    imagen: null,
    credencial: "https://training.linuxfoundation.org",
    descripcion:
      "Containerización de aplicaciones con Docker y orquestación de servicios con Kubernetes en entornos de producción.",
    habilidades: ["Docker", "Kubernetes", "CI/CD", "DevOps"],
  },
];

// ─── PROJECTS ─────────────────────────────────────────────────────────────────

export const PROJECT_CATEGORIES = [
  { id: "all",       label: "Todos" },
  { id: "frontend",  label: "Frontend" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "data",      label: "Data / IA" },
  { id: "desktop",   label: "Desktop" },
  { id: "backend",   label: "Backend" },
];

export const PROJECTS = [
  {
    id: 1,
    slug: "sistema-prediccion-ventas",
    titulo: "Sistema de Predicción de Ventas",
    descripcion: "Modelo ML para predecir ventas con series temporales y análisis de tendencias.",
    detalles:
      "Desarrollo completo de un sistema de predicción de ventas usando Python, TensorFlow y FastAPI. El modelo alcanza 94% de precisión en predicciones a 30 días utilizando LSTM y técnicas de feature engineering avanzadas.",
    categoria: "data",
    categoriaLabel: "Data / IA",
    imagen: null,
    imagenes: [],
    tecnologias: ["Python", "TensorFlow", "FastAPI", "React", "PostgreSQL"],
    github: "https://github.com/tu-usuario/proyecto",
    demo: "https://demo.com",
    destacado: true,
  },
  {
    id: 2,
    slug: "dashboard-analisis-realtime",
    titulo: "Dashboard de Análisis en Tiempo Real",
    descripcion: "Visualización interactiva de métricas y datos con WebSockets y D3.js.",
    detalles:
      "Dashboard interactivo construido con React y D3.js que procesa datos en tiempo real desde múltiples fuentes vía WebSockets. Maneja hasta 10,000 eventos/segundo con latencia sub-100ms.",
    categoria: "fullstack",
    categoriaLabel: "Full-Stack",
    imagen: null,
    imagenes: [],
    tecnologias: ["React", "Node.js", "D3.js", "WebSockets", "MongoDB"],
    github: "https://github.com/tu-usuario/proyecto",
    demo: "https://demo.com",
    destacado: true,
  },
  {
    id: 3,
    slug: "plataforma-ecommerce",
    titulo: "Plataforma E-Commerce",
    descripcion: "Tienda online completa con gestión de inventario, pagos y panel admin.",
    detalles:
      "Sistema e-commerce full-stack con React en el frontend y FastAPI+SQLAlchemy en el backend. Incluye autenticación JWT, gestión de pedidos, integración con pasarelas de pago y panel administrativo CMS.",
    categoria: "fullstack",
    categoriaLabel: "Full-Stack",
    imagen: null,
    imagenes: [],
    tecnologias: ["React", "FastAPI", "SQLAlchemy", "PostgreSQL", "JWT"],
    github: "https://github.com/tu-usuario/proyecto",
    demo: "https://demo.com",
    destacado: true,
  },
  {
    id: 4,
    slug: "vision-computacional-defectos",
    titulo: "Detección de Defectos con Visión Computacional",
    descripcion: "Sistema automatizado de control de calidad usando OpenCV y CNN.",
    detalles:
      "Pipeline de procesamiento de imágenes que detecta defectos en líneas de manufactura con 97% de precisión. Usa CNNs personalizadas y OpenCV para segmentación y clasificación en tiempo real.",
    categoria: "data",
    categoriaLabel: "Data / IA",
    imagen: null,
    imagenes: [],
    tecnologias: ["Python", "OpenCV", "PyTorch", "FastAPI", "Docker"],
    github: "https://github.com/tu-usuario/proyecto",
    demo: null,
    destacado: false,
  },
  {
    id: 5,
    slug: "gestor-inventario-pyqt6",
    titulo: "Gestor de Inventario Desktop",
    descripcion: "Aplicación de escritorio para control de stock con reportes y alertas.",
    detalles:
      "Aplicación de escritorio desarrollada con PyQt6 y SQLite. Incluye generación de reportes en PDF, sistema de alertas por bajo stock, dashboard visual con gráficos y exportación a Excel.",
    categoria: "desktop",
    categoriaLabel: "Desktop",
    imagen: null,
    imagenes: [],
    tecnologias: ["Python", "PyQt6", "SQLite", "Matplotlib", "ReportLab"],
    github: "https://github.com/tu-usuario/proyecto",
    demo: null,
    destacado: false,
  },
  {
    id: 6,
    slug: "api-microservicios",
    titulo: "Arquitectura de Microservicios",
    descripcion: "API gateway con servicios independientes orquestados con Docker Compose.",
    detalles:
      "Arquitectura de microservicios con FastAPI donde cada dominio (usuarios, pedidos, notificaciones) es un servicio independiente. Comunicación vía REST y mensajería con Redis. Orquestado con Docker Compose.",
    categoria: "backend",
    categoriaLabel: "Backend",
    imagen: null,
    imagenes: [],
    tecnologias: ["FastAPI", "Docker", "Redis", "PostgreSQL", "JWT"],
    github: "https://github.com/tu-usuario/proyecto",
    demo: null,
    destacado: false,
  },
];

// ─── TIMELINE ─────────────────────────────────────────────────────────────────

export const TIMELINE = [
  {
    id: 1,
    tipo: "trabajo",
    titulo: "Full Stack Developer",
    empresa: "Tu Empresa Actual",
    periodo: "2024 — Presente",
    descripcion:
      "Desarrollo de aplicaciones web con React y FastAPI. Implementación de pipelines de datos y modelos ML en producción.",
    tecnologias: ["React", "FastAPI", "Python", "PostgreSQL"],
  },
  {
    id: 2,
    tipo: "trabajo",
    titulo: "Data Analyst",
    empresa: "Empresa Anterior",
    periodo: "2022 — 2024",
    descripcion:
      "Análisis de datos de negocio, creación de dashboards y modelos predictivos para optimizar decisiones estratégicas.",
    tecnologias: ["Python", "Pandas", "Power BI", "SQL"],
  },
  {
    id: 3,
    tipo: "educacion",
    titulo: "Ingeniería de Sistemas",
    empresa: "Universidad Nacional",
    periodo: "2018 — 2023",
    descripcion:
      "Graduado con honores. Especialización en Ciencia de Datos e Inteligencia Artificial. Tesis sobre predicción de series temporales con Deep Learning.",
    tecnologias: ["Algorithms", "Machine Learning", "Software Engineering"],
  },
  {
    id: 4,
    tipo: "educacion",
    titulo: "Certificación Data Science",
    empresa: "DataCamp",
    periodo: "2022",
    descripcion:
      "Professional Data Scientist Certificate. Cubre estadística, machine learning, deep learning y visualización de datos.",
    tecnologias: ["Python", "ML", "Statistics", "Deep Learning"],
  },
];

// ─── ABOUT ────────────────────────────────────────────────────────────────────

export const ABOUT = {
  titulo: "Sobre mí",
  quote: "La tecnología importa cuando resuelve algo que importa.",
  parrafos: [
    "Soy Ingeniero de Sistemas y trabajo en la intersección entre el software, los datos y las personas. Me gusta convertir problemas ambiguos en sistemas claros: una API bien pensada, una interfaz que no estorba y un modelo que ayuda a decidir.",
    "Trabajo con principios de arquitectura limpia, código mantenible y diseño centrado en el usuario. Cada decisión técnica tiene que sostenerse sola: menos complejidad accidental, más resultados que se puedan medir.",
  ],
  principios: [
    {
      title: "Claridad primero",
      text: "Entiendo el problema antes de elegir la tecnología.",
    },
    {
      title: "Código mantenible",
      text: "Arquitecturas simples, documentadas y fáciles de evolucionar.",
    },
    {
      title: "Impacto medible",
      text: "Cada decisión técnica busca un resultado de negocio.",
    },
  ],
  fortalezas: [
    { icon: "Code2",        label: "Clean Architecture" },
    { icon: "BrainCircuit", label: "Machine Learning" },
    { icon: "Layers",       label: "Full Stack" },
    { icon: "Zap",          label: "Performance" },
  ],
  servicios: [
    {
      id: "web",
      label: "Desarrollo web",
      tags: ["SPA / SSR", "Design system", "Testing", "Deploy"],
    },
    {
      id: "backend",
      label: "APIs & backend",
      tags: ["REST API", "Auth JWT", "PostgreSQL", "Docker"],
    },
    {
      id: "data",
      label: "Data & IA",
      tags: ["ETL", "ML models", "Dashboards", "MLOps"],
    },
    {
      id: "automation",
      label: "Automatización",
      tags: ["Automation", "Integrations", "Audit", "Roadmap"],
    },
  ],
  softSkills: [
    "Pensamiento analítico",
    "Resolución de problemas",
    "Trabajo en equipo",
    "Comunicación efectiva",
    "Liderazgo técnico",
    "Aprendizaje continuo",
  ],
};

// ─── CONTACT ──────────────────────────────────────────────────────────────────

export const CONTACT = {
  titulo: "¿Hablamos?",
  kicker: "Contacto",
  descripcion:
    "Cuéntame qué necesitas construir. Respondo en menos de 24 horas con una primera lectura del problema y los siguientes pasos.",
  tiposProyecto: [
    "Desarrollo web",
    "API / Backend",
    "Data & IA",
    "Automatización",
    "Consultoría",
    "Otro",
  ],
  links: [
    { label: "Email",    icon: "Mail",          href: "mailto:keloiso271714@gmail.com", value: "keloiso271714@gmail.com" },
    { label: "LinkedIn", icon: "Linkedin",      href: "https://linkedin.com/in/tu-perfil", value: "linkedin.com/in/tu-perfil" },
    { label: "GitHub",   icon: "Github",        href: "https://github.com/tu-usuario", value: "github.com/tu-usuario" },
    { label: "WhatsApp", icon: "MessageCircle", href: "https://wa.me/51939943007", value: "+51 939 943 007" },
    { label: "Telegram", icon: "Send",          href: "https://t.me/tu-usuario", value: "@tu-usuario" },
  ],
};

// ─── SITE META ────────────────────────────────────────────────────────────────

export const SITE = {
  titulo: "Ingeniero de Sistemas — Full Stack, Data & IA",
  descripcion:
    "Portafolio de un ingeniero de sistemas especializado en desarrollo Full Stack, ciencia de datos y machine learning. Servicios de desarrollo web, APIs y soluciones de IA.",
  url: "https://tu-dominio.com",
  idioma: "es",
  temaDefault: "dark",
};
