/**
 * Categorías y listado de certificaciones.
 */
export const CERT_CATEGORIES = [
  { id: "all",   label: "Todas" },
  { id: "data",  label: "Data & IA" },
  { id: "cloud", label: "Cloud" },
  { id: "dev",   label: "Desarrollo" },
];

export const CERTIFICATIONS = [
  {
    id: 1,
    titulo: "Oracle Cloud Infrastructure Certified AI Foundations Associate.png",
    emisor: "Oracle",
    fecha: "2026",
    categoria: "Cloud e IA",
    categoriaLabel: "Cloud",
    imagen: "/certificados/Oracle Cloud Infrastructure Certified AI Foundations Associate.png",
    credencial: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=79D3DB418B061C3CB4E932806754070DF672E8D026342A80129EFFF8EBC7B08B",
    descripcion:
      "Fundamentos de servicios cloud de AWS: computación, almacenamiento, redes, seguridad y arquitectura de soluciones.",
    habilidades: ["AWS", "Cloud Computing", "S3", "EC2", "IAM"],
  },
  {
    id: 2,
    titulo: "Ciberseguridad: Ethical Hacking (C|EH)",
    emisor: "Universidad Nacional de Ingeniería (UNI)",
    fecha: "2026",
    categoria: "cloud",
    categoriaLabel: "Cloud",
    imagen: "/certificados/Ciberseguridad: Ethical Hacking (C|EH)",
    credencial: "https://training.linuxfoundation.org",
    descripcion:
      "Containerización de aplicaciones con Docker y orquestación de servicios con Kubernetes en entornos de producción.",
    habilidades: ["Docker", "Kubernetes", "CI/CD", "DevOps"],
  },
  {
    id: 3,
    titulo: "Claude Academy AI Fluency Framework and foundations",
    emisor: "Anthorpic/Claude Academy",
    fecha: "2026",
    categoria: "dev",
    categoriaLabel: "Desarrollo",
    imagen: "/certificados/Claude Academy AI Fluency Framework and foundations.png",
    credencial: "https://academy.claude.com/verify/1d53b74725fae2ba92cbee6fe4d25265",
    descripcion:
      "Especialización completa en Python abarcando desde fundamentos hasta bases de datos, web scraping y APIs.",
    habilidades: ["Python", "SQL", "Web Scraping", "APIs"],
  },
  {
    id: 4,
    titulo: "Python aplicado a Ciberseguridad y Machine Learning",
    emisor: "Universidad Nacional de San Martín (UNSM)",
    fecha: "2026",
    categoria: "Ciberseguridad y Machine Learning",
    categoriaLabel: "Ciberseguridad y Machine Learning",
    imagen: "/certificados/Python aplicado a Ciberseguridad y Machine Learning.png",
    credencial: "https://www.coursera.org/professional-certificates/meta-front-end-developer",
    descripcion:
      "Dominio del ecosistema React: hooks, context, routing, state management y optimización de rendimiento.",
    habilidades: ["React", "JavaScript", "Redux", "REST APIs"],
  },
  {
    id: 5,
    titulo: "Redes y Protocolos: Fundamentos de la Web",
    emisor: "Alura",
    fecha: "2026",
    categoria: "data",
    categoriaLabel: "Data & IA",
    imagen: "/certificados/Redes y Protocolos Fundamentos de la Web.png",
    credencial: "https://cursos.alura.com.br/certificate/4a380ba3-bbbb-445e-9566-9f311a4f1cd0?lang=es",
    descripcion:
      "Construcción y entrenamiento de modelos de deep learning para visión computacional, NLP y series temporales.",
    habilidades: ["TensorFlow", "Deep Learning", "NLP", "Computer Vision"],
  },
  {
    id: 6,
    titulo: "FrontEnd Web Developer",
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
];
