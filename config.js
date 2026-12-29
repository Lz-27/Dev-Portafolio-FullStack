/**
 * ============================================
 * ARCHIVO DE CONFIGURACIÓN DEL PORTAFOLIO
 * ============================================
 * 
 * Este archivo centraliza toda la configuración del portafolio
 * para facilitar la migración futura a frameworks como React/Vue
 * y la implementación de un backend con Node.js/Express
 * 
 * @version 2.0
 * @author Tu Nombre
 */

// ============================================
// INFORMACIÓN PERSONAL
// ============================================
const CONFIG = {
    personal: {
        nombre: "Tu Nombre Completo",
        titulo: "Ingeniero de Sistemas",
        subtitulo: "Full Stack Developer | Data Science & ML Specialist",
        descripcion: "Ingeniero de Sistemas especializado en desarrollo Full Stack, Ciencia de Datos y Machine Learning. Creando experiencias digitales innovadoras y modelos predictivos de alto impacto.",
        email: "keloiso271714@gmail.com",
        telefono: "+51939943007",
        ubicacion: "Tu Ciudad, Tu País",
        foto: "ruta/a/tu/foto.jpg", // Actualizar con la URL de tu foto
        cv: "https://drive.google.com/file/d/TU_ID_AQUI/view" // Actualizar con tu CV
    },

    // ============================================
    // REDES SOCIALES Y CONTACTO
    // ============================================
    social: {
        linkedin: "https://linkedin.com/in/tu-perfil",
        github: "https://github.com/tu-usuario",
        instagram: "https://instagram.com/tu-usuario",
        telegram: "https://t.me/tu-usuario",
        email: "mailto:keloiso271714@gmail.com",
        whatsapp: "https://wa.me/51939943007"
    },

    // ============================================
    // ESTADÍSTICAS DEL HERO
    // ============================================
    stats: {
        experiencia: "3+",
        proyectos: "15+",
        certificaciones: "10+",
        tecnologias: "20+"
    },

    // ============================================
    // HABILIDADES TÉCNICAS
    // ============================================
    skills: {
        languages: [
            { name: 'Python', icon: 'devicon-python-plain colored', nivel: 90 },
            { name: 'JavaScript', icon: 'devicon-javascript-plain colored', nivel: 85 },
            { name: 'TypeScript', icon: 'devicon-typescript-plain colored', nivel: 80 },
            { name: 'SQL', icon: 'devicon-mysql-plain colored', nivel: 85 },
            { name: 'Java', icon: 'devicon-java-plain colored', nivel: 75 }
        ],
        frameworks: [
            { name: 'React', icon: 'devicon-react-original colored', nivel: 85 },
            { name: 'Node.js', icon: 'devicon-nodejs-plain colored', nivel: 80 },
            { name: 'Django', icon: 'devicon-django-plain colored', nivel: 75 },
            { name: 'FastAPI', icon: 'devicon-fastapi-plain colored', nivel: 80 },
            { name: 'Express', icon: 'devicon-express-original', nivel: 75 }
        ],
        dataScience: [
            { name: 'TensorFlow', icon: 'devicon-tensorflow-original colored', nivel: 85 },
            { name: 'PyTorch', icon: 'devicon-pytorch-original colored', nivel: 80 },
            { name: 'Pandas', icon: 'devicon-pandas-original colored', nivel: 90 },
            { name: 'NumPy', icon: 'devicon-numpy-original colored', nivel: 90 },
            { name: 'Scikit-Learn', icon: 'devicon-scikitlearn-plain colored', nivel: 85 }
        ],
        tools: [
            { name: 'Git', icon: 'devicon-git-plain colored', nivel: 85 },
            { name: 'Docker', icon: 'devicon-docker-plain colored', nivel: 80 },
            { name: 'PostgreSQL', icon: 'devicon-postgresql-plain colored', nivel: 85 },
            { name: 'MongoDB', icon: 'devicon-mongodb-plain colored', nivel: 75 },
            { name: 'AWS', icon: 'devicon-amazonwebservices-plain-wordmark colored', nivel: 70 }
        ]
    },

    // ============================================
    // HABILIDADES BLANDAS
    // ============================================
    softSkills: [
        'Trabajo en Equipo',
        'Comunicación Efectiva',
        'Pensamiento Analítico',
        'Resolución de Problemas',
        'Gestión del Tiempo',
        'Aprendizaje Continuo',
        'Liderazgo',
        'Adaptabilidad'
    ],

    // ============================================
    // CERTIFICACIONES
    // ============================================
    certificaciones: [
        {
            id: 1,
            nombre: 'Professional Data Scientist',
            plataforma: 'DataCamp',
            imagen: 'url-de-la-imagen',
            descripcion: 'Certificación completa en ciencia de datos, machine learning y análisis estadístico.',
            fecha: 'Enero 2024',
            credencial: 'DC-123456789'
        },
        {
            id: 2,
            nombre: 'AWS Certified Solutions Architect',
            plataforma: 'Amazon Web Services',
            imagen: 'url-de-la-imagen',
            descripcion: 'Arquitectura de soluciones en la nube con AWS.',
            fecha: 'Marzo 2024',
            credencial: 'AWS-987654321'
        }
        // Agregar más certificaciones aquí
    ],

    // ============================================
    // PROYECTOS
    // ============================================
    proyectos: [
        {
            id: 1,
            titulo: 'Sistema de Predicción de Ventas',
            descripcion: 'Modelo de ML para predecir ventas utilizando análisis de series temporales',
            detalles: 'Desarrollo completo de un sistema de predicción de ventas usando Python, TensorFlow y FastAPI. El modelo alcanza una precisión del 94% en predicciones a 30 días.',
            imagen: 'url-imagen-800x600',
            demo: 'https://demo.com',
            github: 'https://github.com/usuario/proyecto',
            tecnologias: ['Python', 'TensorFlow', 'FastAPI', 'React', 'PostgreSQL']
        },
        {
            id: 2,
            titulo: 'Dashboard de Análisis en Tiempo Real',
            descripcion: 'Aplicación web para visualización de datos en tiempo real',
            detalles: 'Dashboard interactivo construido con React y D3.js que procesa y visualiza datos en tiempo real desde múltiples fuentes usando WebSockets.',
            imagen: 'url-imagen-800x600',
            demo: 'https://demo.com',
            github: 'https://github.com/usuario/proyecto',
            tecnologias: ['React', 'Node.js', 'D3.js', 'WebSockets', 'MongoDB']
        }
        // Agregar más proyectos aquí
    ],

    // ============================================
    // CONFIGURACIÓN DEL SITIO
    // ============================================
    site: {
        titulo: 'Portafolio - Ingeniero de Sistemas',
        descripcion: 'Portafolio profesional de Ingeniero de Sistemas especializado en Full Stack Development, Data Science & Machine Learning',
        autor: 'Tu Nombre',
        url: 'https://tu-dominio.com',
        idioma: 'es',
        tema: 'dark', // 'dark' o 'light'
        
        // SEO y Meta Tags
        keywords: [
            'full stack developer',
            'data science',
            'machine learning',
            'ingeniero de sistemas',
            'python',
            'react',
            'node.js'
        ],
        
        // Google Analytics (opcional)
        googleAnalytics: 'G-XXXXXXXXXX',
        
        // Configuración de API para el backend futuro
        api: {
            baseURL: 'http://localhost:3000/api', // Desarrollo
            // baseURL: 'https://api.tu-dominio.com', // Producción
            endpoints: {
                contacto: '/contacto',
                proyectos: '/proyectos',
                certificaciones: '/certificaciones',
                analytics: '/analytics'
            }
        }
    },

    // ============================================
    // TEXTOS Y CONTENIDO
    // ============================================
    textos: {
        hero: {
            tag: 'Full Stack Developer | Data Science & ML Specialist',
            titulo: 'Transformando Datos en Soluciones Inteligentes',
            descripcion: 'Ingeniero de Sistemas especializado en desarrollo Full Stack, Ciencia de Datos y Machine Learning. Creando experiencias digitales innovadoras y modelos predictivos de alto impacto.'
        },
        about: {
            titulo: 'Sobre Mí',
            descripcion: 'Soy un profesional apasionado por la tecnología y la innovación, con experiencia en desarrollo full stack y ciencia de datos. Mi enfoque es crear soluciones eficientes que resuelvan problemas reales.',
            highlights: [
                '3+ años de experiencia',
                '15+ proyectos completados',
                'Especialista en ML/AI'
            ]
        },
        contacto: {
            titulo: '¿Hablamos?',
            descripcion: 'Estoy disponible para proyectos freelance, consultoría y oportunidades laborales. No dudes en contactarme.'
        }
    }
};

// ============================================
// FUNCIONES AUXILIARES PARA MIGRACIÓN
// ============================================

/**
 * Obtiene la configuración de redes sociales
 * @returns {Object} Objeto con las URLs de redes sociales
 */
function getSocialLinks() {
    return CONFIG.social;
}

/**
 * Obtiene los datos de proyectos
 * @returns {Array} Array de proyectos
 */
function getProyectos() {
    return CONFIG.proyectos;
}

/**
 * Obtiene las certificaciones
 * @returns {Array} Array de certificaciones
 */
function getCertificaciones() {
    return CONFIG.certificaciones;
}

/**
 * Obtiene las habilidades técnicas organizadas por categoría
 * @returns {Object} Objeto con habilidades categorizadas
 */
function getSkills() {
    return CONFIG.skills;
}

/**
 * Valida el formulario de contacto
 * @param {Object} formData - Datos del formulario
 * @returns {Object} Resultado de validación
 */
function validateContactForm(formData) {
    const errors = {};
    
    if (!formData.name || formData.name.trim().length < 2) {
        errors.name = 'El nombre debe tener al menos 2 caracteres';
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email || !emailRegex.test(formData.email)) {
        errors.email = 'Email inválido';
    }
    
    if (!formData.message || formData.message.trim().length < 10) {
        errors.message = 'El mensaje debe tener al menos 10 caracteres';
    }
    
    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
}

// ============================================
// EXPORTAR CONFIGURACIÓN
// ============================================

// Para uso en navegador (ES5)
if (typeof window !== 'undefined') {
    window.CONFIG = CONFIG;
    window.getSocialLinks = getSocialLinks;
    window.getProyectos = getProyectos;
    window.getCertificaciones = getCertificaciones;
    window.getSkills = getSkills;
    window.validateContactForm = validateContactForm;
}

// Para uso con módulos ES6 (React/Vue futuro)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        CONFIG,
        getSocialLinks,
        getProyectos,
        getCertificaciones,
        getSkills,
        validateContactForm
    };
}

// Para uso con ES6 imports (futuro)
export {
    CONFIG,
    getSocialLinks,
    getProyectos,
    getCertificaciones,
    getSkills,
    validateContactForm
};

export default CONFIG;
