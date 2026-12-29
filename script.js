/**
 * ===========================================
 * PORTAFOLIO PROFESIONAL - JAVASCRIPT
 * ===========================================
 * 
 * @author: Tu Nombre
 * @version: 2.0
 * @description: Sistema interactivo con gestión de temas, animaciones y datos dinámicos
 * 
 * Módulos:
 * - Theme Manager: Gestión de tema oscuro/claro
 * - Skills Manager: Renderizado de habilidades técnicas y blandas
 * - Certifications Manager: Gestión de certificaciones
 * - Projects Manager: Gestión de proyectos
 * - Navigation Manager: Navegación y scroll suave
 * - Animations Manager: Animaciones y efectos visuales
 * - Form Manager: Gestión de formulario de contacto
 */

'use strict';

// ===========================================
// CONFIGURACIÓN Y DATOS INICIALES
// ===========================================

/**
 * Configuración de habilidades técnicas con iconos de devicon
 * @see https://devicon.dev para más iconos
 */
const SKILLS_DATA = {
    languages: [
        { name: 'Python', icon: 'devicon-python-plain colored' },
        { name: 'Java', icon: 'devicon-java-plain colored' },
        { name: 'JavaScript', icon: 'devicon-javascript-plain colored' },
        { name: 'TypeScript', icon: 'devicon-typescript-plain colored' },
        { name: 'C#', icon: 'devicon-csharp-plain colored' },
        { name: 'C++', icon: 'devicon-cplusplus-plain colored' },
        { name: 'PHP', icon: 'devicon-php-plain colored' },
        { name: 'HTML5', icon: 'devicon-html5-plain colored' },
        { name: 'CSS3', icon: 'devicon-css3-plain colored' }
    ],
    frameworks: [
        { name: 'React', icon: 'devicon-react-original colored' },
        { name: 'Spring Boot', icon: 'devicon-spring-original colored' },
        { name: 'Node.js', icon: 'devicon-nodejs-plain colored' },
        { name: 'NestJS', icon: 'devicon-nestjs-original colored' },
        { name: 'Astro', icon: 'devicon-astro-plain colored' },
        { name: 'Tailwind CSS', icon: 'devicon-tailwindcss-original colored' },
        { name: 'Unity', icon: 'devicon-unity-plain colored' },
        { name: 'SASS', icon: 'devicon-sass-original colored' }
    ],
    dataScience: [
        { name: 'TensorFlow', icon: 'devicon-tensorflow-original colored' },
        { name: 'PyTorch', icon: 'devicon-pytorch-original colored' },
        { name: 'Pandas', icon: 'devicon-pandas-plain colored' },
        { name: 'NumPy', icon: 'devicon-numpy-plain colored'},
        { name: 'Scikit-learn', icon: 'devicon-scikitlearn-plain colored' },
        { name: 'Keras', icon: 'devicon-keras-plain colored' }
    ],
    tools: [
        { name: 'MySQL', icon: 'devicon-mysql-plain colored' },
        { name: 'PostGreSQL', icon: 'devicon-postgresql-plain colored' },
        { name: 'SQLite', icon: 'devicon-sqlite-plain colored' },
        { name: 'Git', icon: 'devicon-git-plain colored' },
        { name: 'GitHub', icon: 'devicon-github-original' },
        { name: 'Docker', icon: 'devicon-docker-plain colored' },
        { name: 'VSCode', icon: 'devicon-vscode-plain colored' },
        { name: 'Intellij', icon: 'devicon-intellij-plain colored'},
        { name: 'Linux', icon: 'devicon-linux-plain colored' },
        { name: 'Windows', icon: 'devicon-windows11-original colored' },
        { name: 'Bash', icon: 'devicon-bash-plain colored'}
    ]
};

/**
 * Habilidades blandas
 */
const SOFT_SKILLS_DATA = [
    'Procedimientos de Prueba',
    'Conocimiento de Depuración',
    'Estructuras de Datos y Algoritmos',
    'Resolución de Problemas',
    'Comunicación',
    'Aprendizaje Continuo',
    'Gestión del Tiempo y Organización',
    'Adaptabilidad',
    'Creatividad e Innovación',
    'Trabajo en Equipo',
    'Liderazgo',
    'Inteligencia Emocional'
];

/**
 * Datos de certificaciones (sin botones de edición en vista pública)
 */
let certificationsData = [
    {
        id: 1,
        name: 'Pytohn Nivel Ingenieria',
        platform: 'Platzi',
        image: 'https://udemy-certificate.s3.amazonaws.com/image/UC-4ac4319b-e113-4d9e-a307-6430779504f0.jpg?v=1761972964000',
        description: 'Certificación en desarrollo frontend moderno con React, JavaScript y mejores prácticas de UI/UX.',
        date: 'Febrero 2024',
        credential: 'CERT-FE-2024-001'
    },
    {
        id: 2,
        name: 'HTML & CSS Definitivo',
        platform: 'Platzi',
        image: 'https://via.placeholder.com/600x400/1a1f35/32d74b?text=HTML+CSS',
        description: 'Dominio completo de HTML5 y CSS3, incluyendo flexbox, grid, animaciones y responsive design.',
        date: 'Enero 2024',
        credential: 'CERT-HTML-2024-002'
    },
    {
        id: 3,
        name: 'Git & GitHub Profesional',
        platform: 'Platzi',
        image: 'https://via.placeholder.com/600x400/1a1f35/bf5af2?text=Git+GitHub',
        description: 'Control de versiones profesional, workflows colaborativos y mejores prácticas de Git.',
        date: 'Diciembre 2023',
        credential: 'CERT-GIT-2023-003'
    },
    {
        id: 4,
        name: 'JavaScript Avanzado',
        platform: 'Platzi',
        image: 'https://via.placeholder.com/600x400/1a1f35/ff9f0a?text=JavaScript',
        description: 'JavaScript moderno (ES6+), programación asíncrona, patrones de diseño y optimización.',
        date: 'Noviembre 2023',
        credential: 'CERT-JS-2023-004'
    },
    {
        id: 5,
        name: 'Responsive Design',
        platform: 'Platzi',
        image: 'https://via.placeholder.com/600x400/1a1f35/0a84ff?text=Responsive+Design',
        description: 'Diseño web adaptativo, mobile-first, media queries y frameworks CSS modernos.',
        date: 'Octubre 2023',
        credential: 'CERT-RD-2023-005'
    },
    {
        id: 6,
        name: 'Webpack y Module Bundlers',
        platform: 'Platzi',
        image: 'https://udemy-certificate.s3.amazonaws.com/image/UC-5894ff35-2eea-44c2-9a21-2fcbc6033fc9.jpg?v=1758493075000',
        description: 'Configuración avanzada de Webpack, optimización de builds y herramientas de desarrollo.',
        date: 'Septiembre 2023',
        credential: 'CERT-WP-2023-006'
    }
];

/**
 * Datos de proyectos (sin botones de edición en vista pública)
 */
let projectsData = [
    {
        id: 1,
        title: 'Sistema de Predicción de Ventas con ML',
        description: 'Modelo de Machine Learning para predecir ventas usando algoritmos de regresión avanzados',
        details: 'Desarrollé un sistema completo de predicción de ventas utilizando Python, TensorFlow y Scikit-learn. El modelo alcanzó una precisión del 92% en las predicciones mediante técnicas de ensemble learning. Incluye dashboard interactivo desarrollado en React con visualizaciones en tiempo real usando D3.js y Recharts. Sistema de alertas automáticas y reportería avanzada.',
        image: 'https://via.placeholder.com/800x600/1a1f35/00f5ff?text=ML+Prediction+System',
        demo: 'https://example.com/ml-sales-demo',
        github: 'https://github.com/usuario/ml-sales-prediction',
        technologies: ['Python', 'TensorFlow', 'Scikit-learn', 'Pandas', 'React', 'D3.js']
    },
    {
        id: 2,
        title: 'E-commerce Full Stack Escalable',
        description: 'Plataforma de comercio electrónico con arquitectura de microservicios y panel de administración',
        details: 'Aplicación web completa con arquitectura MERN Stack y microservicios. Implementa autenticación JWT con refresh tokens, pasarela de pagos Stripe, sistema de inventario en tiempo real con WebSockets, panel de analytics avanzado para vendedores, sistema de recomendaciones basado en IA, y notificaciones push. Totalmente Dockerizado para facilitar el deployment en Kubernetes.',
        image: 'https://via.placeholder.com/800x600/1a1f35/32d74b?text=E-commerce+Platform',
        demo: 'https://example.com/ecommerce-demo',
        github: 'https://github.com/usuario/ecommerce-platform',
        technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Docker', 'Kubernetes', 'Redis']
    },
    {
        id: 3,
        title: 'Chatbot Inteligente con NLP',
        description: 'Asistente virtual con procesamiento de lenguaje natural y aprendizaje continuo',
        details: 'Chatbot avanzado implementado con arquitectura transformer usando BERT y GPT. Utiliza modelos de NLP para entender contexto, intenciones y generar respuestas coherentes y contextuales. Integrado con múltiples plataformas (web, WhatsApp, Telegram, Slack). Incluye panel de administración para entrenar el modelo, analítica de conversaciones y capacidad de aprendizaje continuo mediante feedback del usuario.',
        image: 'https://via.placeholder.com/800x600/1a1f35/bf5af2?text=AI+Chatbot',
        demo: 'https://example.com/chatbot-demo',
        github: 'https://github.com/usuario/ai-chatbot',
        technologies: ['Python', 'PyTorch', 'Transformers', 'FastAPI', 'Vue.js', 'PostgreSQL']
    },
    {
        id: 4,
        title: 'Dashboard Analítico en Tiempo Real',
        description: 'Sistema de visualización de datos en tiempo real con múltiples fuentes de información',
        details: 'Dashboard empresarial que integra múltiples fuentes de datos (APIs, bases de datos, servicios cloud) para proporcionar visualizaciones en tiempo real. Implementado con Next.js y TypeScript, utiliza WebSockets para actualizaciones en vivo. Incluye sistema de alertas configurables, exportación de reportes en múltiples formatos (PDF, Excel, CSV), y personalización de dashboards por usuario con drag-and-drop.',
        image: 'https://via.placeholder.com/800x600/1a1f35/ff9f0a?text=Analytics+Dashboard',
        demo: 'https://example.com/dashboard-demo',
        github: 'https://github.com/usuario/analytics-dashboard',
        technologies: ['Next.js', 'TypeScript', 'Chart.js', 'Socket.io', 'PostgreSQL', 'Redis']
    },
    {
        id: 5,
        title: 'Sistema de Gestión de Inventario IoT',
        description: 'Plataforma IoT para monitoreo y gestión inteligente de inventario en tiempo real',
        details: 'Sistema completo de gestión de inventario que integra sensores IoT, RFID y códigos QR para tracking en tiempo real. Backend desarrollado en Spring Boot con arquitectura hexagonal, frontend en Angular con Material Design. Incluye predicción de stock mediante ML, alertas automáticas de reabastecimiento, optimización de rutas de almacenamiento y generación de reportes avanzados. Integración con sistemas ERP populares.',
        image: 'https://via.placeholder.com/800x600/1a1f35/0a84ff?text=IoT+Inventory',
        demo: 'https://example.com/iot-inventory-demo',
        github: 'https://github.com/usuario/iot-inventory',
        technologies: ['Spring Boot', 'Angular', 'MySQL', 'MQTT', 'TensorFlow', 'Docker']
    },
    {
        id: 6,
        title: 'Plataforma de Aprendizaje Adaptativo',
        description: 'Sistema educativo con IA que personaliza el contenido según el progreso del estudiante',
        details: 'Plataforma e-learning que utiliza algoritmos de ML para adaptar el contenido educativo al ritmo y estilo de aprendizaje de cada estudiante. Implementa gamificación, seguimiento de progreso detallado, sistema de recomendaciones de contenido, evaluaciones adaptativas y generación automática de rutas de aprendizaje personalizadas. Incluye videoconferencia integrada, pizarra colaborativa y sistema de mensajería en tiempo real.',
        image: 'https://via.placeholder.com/800x600/1a1f35/8b5cf6?text=Learning+Platform',
        demo: 'https://example.com/learning-platform-demo',
        github: 'https://github.com/usuario/adaptive-learning',
        technologies: ['React', 'Node.js', 'MongoDB', 'TensorFlow', 'WebRTC', 'Socket.io']
    }
];

// ===========================================
// THEME MANAGER - Gestión de Temas
// ===========================================

const ThemeManager = {
    /**
     * Tema actual del sistema
     */
    currentTheme: 'dark',
    
    /**
     * Inicializa el gestor de temas
     */
    init() {
        this.loadTheme();
        this.setupToggleButton();
        this.detectSystemTheme();
    },
    
    /**
     * Carga el tema guardado en localStorage
     */
    loadTheme() {
        const savedTheme = localStorage.getItem('portfolio-theme');
        if (savedTheme) {
            this.currentTheme = savedTheme;
        } else {
            // Detectar preferencia del sistema
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            this.currentTheme = prefersDark ? 'dark' : 'light';
        }
        this.applyTheme();
    },
    
    /**
     * Aplica el tema al documento
     */
    applyTheme() {
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        localStorage.setItem('portfolio-theme', this.currentTheme);
    },
    
    /**
     * Cambia entre tema oscuro y claro
     */
    toggleTheme() {
        this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.applyTheme();
        
        // Añadir animación suave al cambiar
        document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 300);
    },
    
    /**
     * Configura el botón de cambio de tema
     */
    setupToggleButton() {
        const toggleButton = document.getElementById('theme-toggle');
        if (toggleButton) {
            toggleButton.addEventListener('click', () => this.toggleTheme());
        }
    },
    
    /**
     * Detecta cambios en la preferencia de tema del sistema
     */
    detectSystemTheme() {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        mediaQuery.addEventListener('change', (e) => {
            if (!localStorage.getItem('portfolio-theme')) {
                this.currentTheme = e.matches ? 'dark' : 'light';
                this.applyTheme();
            }
        });
    }
};

// ===========================================
// SKILLS MANAGER - Gestión de Habilidades
// ===========================================

const SkillsManager = {
    /**
     * Inicializa el gestor de habilidades
     */
    init() {
        this.renderAllSkills();
    },
    
    /**
     * Renderiza todas las categorías de habilidades
     */
    renderAllSkills() {
        this.renderSkills('languages-grid', SKILLS_DATA.languages);
        this.renderSkills('frameworks-grid', SKILLS_DATA.frameworks);
        this.renderSkills('datascience-grid', SKILLS_DATA.dataScience);
        this.renderSkills('tools-grid', SKILLS_DATA.tools);
        this.renderSoftSkills();
    },
    
    /**
     * Renderiza habilidades técnicas con iconos de devicon
     * @param {string} gridId - ID del contenedor
     * @param {Array} skills - Array de habilidades
     */
    renderSkills(gridId, skills) {
        const grid = document.getElementById(gridId);
        if (!grid) return;
        
        const html = skills.map(skill => `
            <div class="skill-item" data-skill="${skill.name}">
                <div class="skill-icon">
                    <i class="${skill.icon}"></i>
                </div>
                <div class="skill-name">${skill.name}</div>
            </div>
        `).join('');
        
        grid.innerHTML = html;
    },
    
    /**
     * Renderiza habilidades blandas
     */
    renderSoftSkills() {
        const grid = document.getElementById('soft-skills-grid');
        if (!grid) return;
        
        const html = SOFT_SKILLS_DATA.map(skill => `
            <div class="soft-skill-item">
                <div class="skill-name">${skill}</div>
            </div>
        `).join('');
        
        grid.innerHTML = html;
    }
};

// ===========================================
// CERTIFICATIONS MANAGER - Gestión de Certificaciones
// ===========================================

const CertificationsManager = {
    /**
     * Inicializa el gestor de certificaciones
     */
    init() {
        this.renderCertifications();
        this.setupModal();
    },
    
    /**
     * Renderiza todas las certificaciones (sin botones de edición)
     */
    renderCertifications() {
        const grid = document.getElementById('certifications-grid');
        if (!grid) return;
        
        const html = certificationsData.map(cert => `
            <div class="certification-card" data-id="${cert.id}" onclick="CertificationsManager.openModal(${cert.id})">
                <div class="certification-image-wrapper">
                    <img src="${cert.image}" 
                         alt="${cert.name}" 
                         class="certification-image"
                         loading="lazy">
                </div>
                <div class="certification-content">
                    <h4 class="certification-name">${cert.name}</h4>
                    <p class="certification-platform">${cert.platform}</p>
                    <p class="certification-date">${cert.date || ''}</p>
                </div>
            </div>
        `).join('');
        
        grid.innerHTML = html;
    },
    
    /**
     * Configura el modal de certificaciones
     */
    setupModal() {
        const modal = document.getElementById('certification-modal');
        const closeBtn = modal?.querySelector('.modal-close');
        
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.closeModal());
        }
        
        // Cerrar al hacer clic fuera del modal
        modal?.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal();
            }
        });
        
        // Cerrar con tecla ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal?.classList.contains('active')) {
                this.closeModal();
            }
        });
    },
    
    /**
     * Abre el modal con los detalles de la certificación
     * @param {number} certId - ID de la certificación
     */
    openModal(certId) {
        const cert = certificationsData.find(c => c.id === certId);
        if (!cert) return;
        
        const modal = document.getElementById('certification-modal');
        const modalImage = document.getElementById('modal-cert-image');
        const modalTitle = document.getElementById('modal-title');
        const modalPlatform = document.getElementById('modal-platform');
        const modalDescription = document.getElementById('modal-description');
        const modalDate = document.getElementById('modal-date');
        const modalCredential = document.getElementById('modal-credential');
        
        if (modalImage) modalImage.src = cert.image;
        if (modalImage) modalImage.alt = cert.name;
        if (modalTitle) modalTitle.textContent = cert.name;
        if (modalPlatform) modalPlatform.textContent = cert.platform;
        if (modalDescription) modalDescription.textContent = cert.description || 'Certificación profesional verificada.';
        if (modalDate) modalDate.textContent = `📅 ${cert.date || 'Fecha no especificada'}`;
        if (modalCredential) modalCredential.textContent = `🔖 ${cert.credential || 'Credencial no disponible'}`;
        
        modal?.classList.add('active');
        document.body.style.overflow = 'hidden';
    },
    
    /**
     * Cierra el modal
     */
    closeModal() {
        const modal = document.getElementById('certification-modal');
        modal?.classList.remove('active');
        document.body.style.overflow = '';
    }
};

// ===========================================
// PROJECTS MANAGER - Gestión de Proyectos
// ===========================================

const ProjectsManager = {
    /**
     * Inicializa el gestor de proyectos
     */
    init() {
        this.renderProjects();
    },
    
    /**
     * Renderiza todos los proyectos (sin botones de edición)
     */
    renderProjects() {
        const grid = document.getElementById('projects-grid');
        if (!grid) return;
        
        const html = projectsData.map(project => `
            <div class="project-card" data-id="${project.id}">
                <div class="project-image-wrapper">
                    <img src="${project.image}" 
                         alt="${project.title}" 
                         class="project-image"
                         loading="lazy">
                </div>
                <div class="project-content">
                    <div class="project-header">
                        <h3 class="project-title">${project.title}</h3>
                    </div>
                    <p class="project-description">${project.description}</p>
                    
                    <div class="project-tech">
                        ${project.technologies.map(tech => `
                            <span class="tech-tag">${tech}</span>
                        `).join('')}
                    </div>
                    
                    <button class="toggle-details" onclick="ProjectsManager.toggleDetails(${project.id})">
                        Ver Detalles
                    </button>
                    
                    <div class="project-details" id="details-${project.id}">
                        <p>${project.details}</p>
                    </div>
                    
                    <div class="project-links">
                        ${project.demo ? `
                            <a href="${project.demo}" 
                               class="project-link" 
                               target="_blank" 
                               rel="noopener noreferrer">
                                🌐 Demo
                            </a>
                        ` : ''}
                        ${project.github ? `
                            <a href="${project.github}" 
                               class="project-link" 
                               target="_blank" 
                               rel="noopener noreferrer">
                                💻 GitHub
                            </a>
                        ` : ''}
                    </div>
                </div>
            </div>
        `).join('');
        
        grid.innerHTML = html;
    },
    
    /**
     * Alterna la visualización de detalles del proyecto
     * @param {number} projectId - ID del proyecto
     */
    toggleDetails(projectId) {
        const details = document.getElementById(`details-${projectId}`);
        const button = event.target;
        
        if (!details) return;
        
        const isActive = details.classList.toggle('active');
        button.textContent = isActive ? 'Ocultar Detalles' : 'Ver Detalles';
        
        // Scroll suave hacia el proyecto si se está expandiendo
        if (isActive) {
            setTimeout(() => {
                button.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 300);
        }
    }
};

// ===========================================
// NAVIGATION MANAGER - Gestión de Navegación
// ===========================================

const NavigationManager = {
    /**
     * Inicializa el gestor de navegación
     */
    init() {
        this.setupSmoothScroll();
        this.setupActiveLinks();
        this.setupMobileMenu();
        this.setupNavbarBehavior();
    },
    
    /**
     * Configura el scroll suave para los enlaces de navegación
     */
    setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                
                if (target) {
                    const navHeight = document.querySelector('.navbar')?.offsetHeight || 0;
                    const targetPosition = target.offsetTop - navHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Cerrar menú móvil si está abierto
                    const navMenu = document.querySelector('.nav-menu');
                    navMenu?.classList.remove('active');
                }
            });
        });
    },
    
    /**
     * Resalta el link activo según la sección visible
     */
    setupActiveLinks() {
        const sections = document.querySelectorAll('section[id]');
        
        const observerOptions = {
            root: null,
            rootMargin: '-50% 0px -50% 0px',
            threshold: 0
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    document.querySelectorAll('.nav-link').forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, observerOptions);
        
        sections.forEach(section => observer.observe(section));
    },
    
    /**
     * Configura el menú hamburguesa para móviles
     */
    setupMobileMenu() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        hamburger?.addEventListener('click', () => {
            navMenu?.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
        
        // Cerrar menú al hacer clic en un enlace
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu?.classList.remove('active');
                hamburger?.classList.remove('active');
            });
        });
    },
    
    /**
     * Comportamiento de la navbar al hacer scroll
     */
    setupNavbarBehavior() {
        const navbar = document.querySelector('.navbar');
        let lastScroll = 0;
        
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            // Añadir sombra al hacer scroll
            if (currentScroll > 50) {
                navbar?.classList.add('scrolled');
            } else {
                navbar?.classList.remove('scrolled');
            }
            
            lastScroll = currentScroll;
        });
    }
};

// ===========================================
// ANIMATIONS MANAGER - Gestión de Animaciones
// ===========================================

const AnimationsManager = {
    /**
     * Inicializa el gestor de animaciones
     */
    init() {
        this.animateCounters();
        this.setupScrollAnimations();
    },
    
    /**
     * Anima los contadores numéricos
     */
    animateCounters() {
        const counters = document.querySelectorAll('.stat-number');
        const speed = 200;
        
        const animateCounter = (counter) => {
            const target = parseInt(counter.getAttribute('data-target'));
            const increment = target / speed;
            let count = 0;
            
            const updateCount = () => {
                if (count < target) {
                    count += increment;
                    counter.textContent = Math.ceil(count);
                    requestAnimationFrame(updateCount);
                } else {
                    counter.textContent = target + '+';
                }
            };
            
            updateCount();
        };
        
        // Intersection Observer para animar cuando sea visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.dataset.counted) {
                    animateCounter(entry.target);
                    entry.target.dataset.counted = 'true';
                }
            });
        }, { threshold: 0.5 });
        
        counters.forEach(counter => observer.observe(counter));
    },
    
    /**
     * Configura animaciones al hacer scroll
     */
    setupScrollAnimations() {
        const elements = document.querySelectorAll('.skill-item, .certification-card, .project-card, .soft-skill-item');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 50); // Efecto stagger
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        elements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            observer.observe(element);
        });
    }
};

// ===========================================
// FORM MANAGER - Gestión de Formularios
// ===========================================

const FormManager = {
    /**
     * Inicializa el gestor de formularios
     */
    init() {
        this.setupContactForm();
    },
    
    /**
     * Configura el formulario de contacto
     */
    setupContactForm() {
        const form = document.getElementById('contact-form');
        
        form?.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('name')?.value,
                email: document.getElementById('email')?.value,
                message: document.getElementById('message')?.value
            };
            
            // Validación básica
            if (!this.validateEmail(formData.email)) {
                this.showNotification('Por favor ingresa un email válido', 'error');
                return;
            }
            
            // Simular envío (aquí puedes integrar tu backend)
            try {
                await this.submitForm(formData);
                this.showNotification('¡Mensaje enviado exitosamente! Te contactaré pronto.', 'success');
                form.reset();
            } catch (error) {
                this.showNotification('Error al enviar el mensaje. Intenta nuevamente.', 'error');
            }
        });
    },
    
    /**
     * Valida formato de email
     * @param {string} email - Email a validar
     * @returns {boolean}
     */
    validateEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },
    
    /**
     * Simula el envío del formulario
     * @param {Object} data - Datos del formulario
     * @returns {Promise}
     */
    submitForm(data) {
        return new Promise((resolve) => {
            console.log('Formulario enviado:', data);
            setTimeout(resolve, 1000);
        });
    },
    
    /**
     * Muestra notificación al usuario
     * @param {string} message - Mensaje a mostrar
     * @param {string} type - Tipo de notificación (success, error)
     */
    showNotification(message, type = 'success') {
        // Crear elemento de notificación
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 1rem 1.5rem;
            background: ${type === 'success' ? '#32d74b' : '#ff453a'};
            color: white;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Remover después de 3 segundos
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
};

// ===========================================
// UTILITY FUNCTIONS - Funciones Auxiliares
// ===========================================

/**
 * Debounce function para optimizar eventos
 * @param {Function} func - Función a ejecutar
 * @param {number} wait - Tiempo de espera en ms
 * @returns {Function}
 */
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

/**
 * Lazy loading para imágenes
 */
const setupLazyLoading = () => {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
};

// ===========================================
// INICIALIZACIÓN PRINCIPAL
// ===========================================

/**
 * Inicializa todos los módulos cuando el DOM está listo
 */
const initializeApp = () => {
    console.log('🚀 Inicializando portafolio...');
    
    // Inicializar todos los módulos
    ThemeManager.init();
    SkillsManager.init();
    CertificationsManager.init();
    ProjectsManager.init();
    NavigationManager.init();
    AnimationsManager.init();
    FormManager.init();
    
    // Configurar lazy loading
    setupLazyLoading();
    
    console.log('✅ Portafolio inicializado correctamente');
};

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}

// Exponer funciones necesarias globalmente
window.CertificationsManager = CertificationsManager;
window.ProjectsManager = ProjectsManager;
