/**
 * Contenido de la sección "Sobre mí".
 */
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
      icon: "LayoutDashboard",
      label: "Desarrollo web",
      tags: ["SPA / SSR", "Design system", "Testing", "Deploy"],
    },
    {
      id: "backend",
      icon: "Server",
      label: "APIs & backend",
      tags: ["REST API", "Auth JWT", "PostgreSQL", "Docker"],
    },
    {
      id: "data",
      icon: "BrainCircuit",
      label: "Data & IA",
      tags: ["ETL", "ML models", "Dashboards", "MLOps"],
    },
    {
      id: "automation",
      icon: "Workflow",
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
