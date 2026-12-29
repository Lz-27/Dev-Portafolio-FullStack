/**
 * Datos personales, redes sociales y estadísticas del perfil.
 */
import profileImg from "../img/profile.png";

export const PERSONAL = {
  nombre: "Tu Nombre Completo",
  titulo: "Ingeniero de Sistemas",
  rolCorto: "Full Stack & Data Science",
  subtitulo: "Full Stack Developer & Data Science Specialist",
  eslogan: "Ingeniería de software para problemas que importan.",
  descripcion:
    "Ingeniero de Sistemas especializado en desarrollo Full Stack, ciencia de datos y machine learning. Diseño y construyo productos digitales completos: de la arquitectura y la API a la interfaz que usa el cliente.",
  email: "LuisCastillo27@gmail.com",
  telefono: "+51 939 943 007",
  ubicacion: "Tarapoto, Perú",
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
  email: "mailto:LuisCastillo27@gmail.com",
};

export const STATS = [
  { value: 3,  suffix: "+", label: "Años de experiencia" },
  { value: 15, suffix: "+", label: "Proyectos completados" },
  { value: 10, suffix: "+", label: "Certificaciones" },
  { value: 20, suffix: "+", label: "Tecnologías" },
];
