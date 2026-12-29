# 🚀 Plan de Acción — Portafolio Full-Stack V3

## Visión General

Transformar el proyecto `portafolio_27` (actualmente una plantilla Vite+React en blanco) en un **portafolio full-stack profesional de alta gama**, con un frontend React 19/Vite 8 impecable y un backend FastAPI. La arquitectura se basa en los patrones probados de **TECHNICAL_GUIDE.md** (Amazon Shop) y el sistema de diseño de **TECHNICAL_REFERENCE.md** (REDSAM).

---

## Estado Actual del Proyecto

| Aspecto | Estado |
|---|---|
| Framework | React 19 + Vite 8 ✅ (ya instalado) |
| Gestor de paquetes | pnpm ✅ |
| CSS | index.css genérico de Vite (sin diseño) |
| Componentes | **Cero** — directorios vacíos |
| Context / Hooks | **Cero** |
| Backend | **No existe** |
| Router | **No instalado** |

El proyecto es una pizarra en blanco lista para construir desde cero con el stack correcto.

---

## Decisiones de Diseño Críticas

> [!IMPORTANT]
> El tema visual se basa en el email del owner: `keloiso271714@gmail.com`. Paleta: **Dark Slate/Navy** como base, con un acento de color dominante **cian/teal eléctrico** (`#00D4AA`) para proyectar modernidad futurista y precisión técnica. Tipografía: **Outfit** (display/headings) + **Inter** (body) — exactamente como en el Amazon Shop Technical Guide.

> [!IMPORTANT]
> **3 Temas**: `dark` (predeterminado) → `light` → `navy`. Implementados con CSS Custom Properties + `data-theme` en `<html>`, idéntico al patrón del TECHNICAL_GUIDE.md §3.4 y §5.1.

> [!WARNING]
> **Sin Tailwind en el core del portafolio principal**. Se usará CSS puro con variables de diseño (design tokens) por máxima flexibilidad y control total, tal como especifica el brief. Tailwind solo si el usuario lo solicita explícitamente.

---

## Arquitectura del Sistema

```
portafolio_27/              ← Frontend (React 19 + Vite 8)
  src/
    styles/
      tokens.css            ← Design tokens (3 temas, tipografía, espaciado)
      animations.css        ← Keyframes y clases de animación reutilizables
    components/
      layout/               ← Navbar, Footer
      sections/             ← Hero, About, Skills, Projects, Timeline, Contact
      ui/                   ← Button, SectionHeading, Reveal, Badge, Modal
      admin/                ← AdminLayout, sidebar, paneles CMS
    contexts/
      ThemeContext.jsx      ← CSS data-theme + localStorage
      AuthContext.jsx       ← JWT lifecycle (patrón TECHNICAL_GUIDE §3.2)
    hooks/
      useReveal.js          ← IntersectionObserver → clases CSS
      useCountUp.js         ← requestAnimationFrame contador
      useParallax.js        ← Parallax en scroll
      useTheme.js           ← Shorthand para ThemeContext
      useAuth.js            ← Shorthand para AuthContext
    pages/
      HomePage.jsx          ← Portafolio público (todas las secciones)
      ProjectDetailPage.jsx ← Detalle dinámico con galería + zoom
      LoginPage.jsx         ← Admin login
      NotFound.jsx          ← 404
    services/
      api.js                ← Fetch wrapper → VITE_API_URL
      auth.js               ← login(), logout(), refreshToken()
    data/
      content.js            ← Fuente de verdad del contenido (patrón REDSAM §2.1)
    router/
      AppRouter.jsx         ← BrowserRouter + rutas + AdminRoute guard
    App.jsx                 ← Provider tree (ThemeProvider → AuthProvider → Router)
    main.jsx
    index.css               ← Imports tokens.css + reset + globals

backend/                    ← FastAPI (Python)
  core/
    config.py               ← Pydantic BaseSettings
    database.py             ← SQLAlchemy + SQLite WAL (patrón §2.2)
    security.py             ← bcrypt + JWT (patrón §2.3)
  models/
    user.py                 ← User (id, username, hashed_password, role, is_active)
    project.py              ← Project (id, title, slug, category_id, images JSON...)
    category.py             ← Category (id, name, slug, parent_id)
    message.py              ← ContactMessage
    audit.py                ← LoginAudit
  schemas/
    user.py, project.py, category.py, message.py
  api/
    auth.py                 ← /api/v1/auth/* (login, me, refresh)
    projects.py             ← /api/v1/projects/* (CRUD + filtrado)
    categories.py           ← /api/v1/categories/*
    messages.py             ← /api/v1/messages/*
    skills.py               ← /api/v1/skills/*
  main.py                   ← FastAPI() + CORS + Rate Limiting + routers
  seed.py                   ← Crea admin (61035728 / 271714) + datos demo
  requirements.txt
  .env
```

---

## Plan de Ejecución por Fases

### FASE 0 — Configuración del Entorno (Dependencias)
Instalar las dependencias que faltan en el frontend y crear la estructura del backend.

**Frontend — Nuevas dependencias:**
- `react-router-dom` v7 → Routing
- `lucide-react` → Iconos SVG limpios
- `swiper` → Galería/carrusel de imágenes en Project Detail

**Backend — Stack Python:**
- `fastapi`, `uvicorn[standard]`
- `sqlalchemy`, `pydantic[email]`
- `python-jose[cryptography]`, `passlib[bcrypt]`
- `slowapi` (rate limiting), `python-multipart`
- `python-dotenv`

---

### FASE 1 — Design System (CSS Tokens)

#### [NEW] `src/styles/tokens.css`
El sistema de diseño completo con 3 temas:

```css
:root, [data-theme="dark"] {
  color-scheme: dark;
  --brand-primary: #00D4AA;        /* Cian eléctrico */
  --brand-secondary: #7C3AED;      /* Violeta profundo */
  --bg-base: #080C14;
  --bg-surface: #0D1220;
  --bg-card: #131929;
  /* ...40+ tokens */
}
[data-theme="light"] { color-scheme: light; --bg-base: #F0F4FF; ... }
[data-theme="navy"]  { color-scheme: dark;  --bg-base: #050A18; ... }
```

Tipografía: Google Fonts `Outfit` (display) + `Inter` (body).
Transiciones: fast/normal/slow/spring (idéntico a §5.2 del TECHNICAL_GUIDE).

#### [NEW] `src/styles/animations.css`
- `.reveal` / `.reveal-mask` → Scroll reveal via IntersectionObserver
- `.marquee-track` → Ticker infinito de tecnologías
- `.btn-shine` → Barrido diagonal hover
- `.node-pulse` → Anillos concéntricos (sección skills)
- `.hero-cursor-glow` → Brillo magnético que sigue el mouse

---

### FASE 2 — Contextos y Hooks

#### [NEW] `src/contexts/ThemeContext.jsx`
Patrón exacto del TECHNICAL_GUIDE §3.4:
- `themes = ["dark", "light", "navy"]`
- `document.documentElement.setAttribute("data-theme", theme)`
- `localStorage.setItem("portfolio-theme", theme)`
- `cycleTheme()` con módulo sobre array

#### [NEW] `src/contexts/AuthContext.jsx`
Patrón del TECHNICAL_GUIDE §3.2:
- `localStorage` keys: `pf_access_token`, `pf_refresh_token`, `pf_user`
- Validación JWT client-side en mount (decode base64, check `exp`)
- `persist()`, `login()`, `logout()`, `clearError()`

#### [NEW] Custom Hooks
- `useReveal.js` → IntersectionObserver + clase `is-visible`
- `useCountUp.js` → `requestAnimationFrame` con easing
- `useParallax.js` → `scrollY * multiplier`
- `useScrolled.js` → Header scroll behavior (passive listener)

---

### FASE 3 — Componentes de Layout

#### [NEW] `src/components/layout/Navbar.jsx`
- Transparente → glassmorphism en scroll >20px (patrón §6.1)
- Logo + nombre del developer a la izquierda
- Links: About, Skills, Projects, Timeline, Contact
- A la derecha: GitHub, LinkedIn, Descargar CV (botón accent)
- **Theme Switcher flotante/integrado**: íconos ☀️ 🌙 🌊 (ciclo entre 3 temas)
- Mobile: hamburger → drawer con `translateX` (patrón §6.4)
- `useEffect([location])` → cierra drawer en cambio de ruta

#### [NEW] `src/components/layout/Footer.jsx`
- Logo + slogan + links de sección
- Links redes sociales con íconos
- Copyright dinámico (year)
- Diseño 3 columnas en desktop, apilado en mobile

---

### FASE 4 — Secciones del Portafolio (HomePage)

#### [NEW] Hero Section
- Fondo: gradiente radial oscuro con partículas SVG (constelación)
- **Cursor glow**: `mousemove` → `radial-gradient` que sigue al puntero
- **Parallax**: 2 capas de profundidad en scroll
- Título animado con efecto `clip-path` reveal
- Subtítulo con typer effect (puro CSS/JS)
- CTAs: "Ver Proyectos" (accent) + "Contactarme" (ghost)
- Scroll indicator animado

#### [NEW] About Section
- Foto de perfil con efecto glassmorphism frame
- Stats animados con `useCountUp`: años exp, proyectos, tecnologías
- Párrafo personal + lista de fortalezas
- Badges de áreas de especialización

#### [NEW] Skills Section
- Categorías: Frontend, Backend, Data Science/ML, Databases, Tools
- Cada skill: ícono + nombre + barra de progreso animada al reveal
- Animación: `node-pulse` en íconos al hover
- Marquee ticker de tecnologías en la parte inferior

#### [NEW] Projects Section
- **Filtros**: Todos | Web Frontend | Full-Stack | Data/IA | Desktop | Backend
- Grid de tarjetas: imagen, título, descripción, tech stack badges
- Hover: `translateY(-8px)` + shadow brand + overlay con links
- Animación escalonada al reveal (delay incremental)
- Lazy loading de imágenes

#### [NEW] Timeline Section (Experiencia/Educación)
- Línea vertical central con nodos pulsantes
- Alternado izquierda/derecha en desktop, lineal en mobile
- Ítems: empresa/institución, rol, período, descripción

#### [NEW] Contact Section
- Formulario: nombre, email, asunto, mensaje
- Validación client-side en tiempo real
- Estado de envío: idle → loading → success/error
- Conectado al endpoint `POST /api/v1/messages/`
- Info de contacto lateral: email, LinkedIn, GitHub, Telegram

---

### FASE 5 — Project Detail Page

#### [NEW] `src/pages/ProjectDetailPage.jsx`
- Ruta: `/projects/:slug`
- Galería de imágenes con Swiper (carrusel) + zoom modal nativo
- Header del proyecto: título, categoría, tech stack badges
- Descripción del problema resuelto + arquitectura aplicada
- Secciones: Desafíos, Solución, Impacto
- Links: GitHub + Demo en vivo
- "Proyectos relacionados" (misma categoría, shuffled)
- SEO: `<title>`, meta description, Open Graph

---

### FASE 6 — Routing y Guard

#### [NEW] `src/router/AppRouter.jsx`
```
/                     → HomePage (lazy)
/projects/:slug       → ProjectDetailPage (lazy)
/login                → LoginPage (lazy)
/admin                → AdminRoute guard → AdminLayout (lazy)
  /admin/             → AdminDashboard
  /admin/projects     → AdminProjects
  /admin/projects/new → ProjectForm
  /admin/projects/:id → ProjectForm
  /admin/categories   → AdminCategories
  /admin/messages     → AdminMessages
  /admin/users        → AdminUsers
*                     → NotFound
```

#### [NEW] `src/components/admin/AdminRoute.jsx`
Patrón §9.5 del TECHNICAL_GUIDE:
```jsx
if (isLoading) return <Spinner />;
if (!user || user.role !== 'admin') return <Navigate to="/" replace />;
return <Outlet />;
```

---

### FASE 7 — Panel de Administración (CMS)

#### [NEW] `src/components/admin/AdminLayout.jsx`
- Sidebar persistente con navegación
- Header con info del usuario + logout
- `<Outlet />` para sub-páginas

#### [NEW] Páginas admin:
- **AdminDashboard**: KPIs (proyectos, mensajes nuevos, visitas)
- **AdminProjects**: Tabla con sort, buscar, paginación; botones Edit/Delete
- **ProjectForm**: Formulario completo (nuevo/editar) con upload de imágenes
- **AdminCategories**: CRUD de categorías con subcategorías
- **AdminMessages**: Tabla de mensajes de contacto (marcar leído, eliminar)
- **AdminUsers**: Gestión de usuarios

---

### FASE 8 — Backend FastAPI

#### Estructura de directorios completa:

```
backend/
├── core/
│   ├── config.py         ← BaseSettings: SECRET_KEY, DATABASE_URL, JWT, CORS, Rate Limits
│   ├── database.py       ← SQLAlchemy + SQLite WAL mode + get_db()
│   └── security.py       ← bcrypt + JWT create/decode + dependencies
├── models/
│   ├── user.py           ← User(id, username, hashed_password, role, is_active, created_at)
│   ├── project.py        ← Project(id, title, slug, description, category_id, images JSON,
│   │                            tech_stack JSON, github_url, demo_url, is_featured, order)
│   ├── category.py       ← Category(id, name, slug, parent_id, icon, order)
│   ├── message.py        ← ContactMessage(id, name, email, subject, body, is_read, created_at)
│   └── audit.py          ← LoginAudit(id, user_id, ip, user_agent, success, created_at)
├── schemas/
│   ├── user.py, project.py, category.py, message.py
├── api/
│   ├── auth.py           ← POST /login, GET /me, POST /refresh
│   ├── projects.py       ← GET / (filtrado+paginación), GET /:slug, POST, PUT, DELETE
│   ├── categories.py     ← CRUD
│   ├── messages.py       ← POST (público), GET (admin), DELETE (admin)
│   └── skills.py         ← GET (público) — datos de habilidades
├── main.py               ← App, CORS, Rate Limiting (slowapi), routers
├── seed.py               ← Admin default + proyectos demo
├── requirements.txt
└── .env
```

#### Endpoints clave:
| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| POST | `/api/v1/auth/login` | No | Login → JWT |
| GET | `/api/v1/auth/me` | Bearer | Perfil actual |
| GET | `/api/v1/projects/` | No | Lista con filtros |
| GET | `/api/v1/projects/{slug}` | No | Detalle |
| POST | `/api/v1/projects/` | Admin | Crear |
| PUT | `/api/v1/projects/{id}` | Admin | Actualizar |
| DELETE | `/api/v1/projects/{id}` | Admin | Soft delete |
| POST | `/api/v1/messages/` | No (rate limited) | Contacto |
| GET | `/api/v1/messages/` | Admin | Ver mensajes |

#### Seguridad:
- Rate limit auth: `10/minute`
- Rate limit contact: `5/minute`
- Rate limit global: `100/minute`
- CORS: solo `localhost:5173` en dev
- JWT: HS256, access 60min, refresh 30 días
- Passwords: bcrypt vía passlib

---

### FASE 9 — Seed y Datos Demo

#### `backend/seed.py`
- Crea usuario admin: `username=61035728, password=271714, role=admin`
- Crea 4 categorías principales con subcategorías
- Inserta 8-10 proyectos demo con datos reales del developer
- Datos de skills con niveles de porcentaje

---

## Categorías de Proyectos

```
Desarrollo Web
├── Frontend (React, Landing Pages)
└── Full-Stack (React + FastAPI/Node)

Ciencia de Datos / IA
├── Análisis de Datos (Pandas, NumPy)
└── Visión Computacional (OpenCV)

Aplicaciones de Escritorio
└── Interfaces GUI (PyQt6)

Backend & Arquitectura
└── APIs, Microservicios, Bases de Datos
```

---

## Design System — Paleta de Colores

| Token | Dark | Light | Navy |
|---|---|---|---|
| `--bg-base` | `#080C14` | `#F0F4FF` | `#050A18` |
| `--bg-surface` | `#0D1220` | `#FFFFFF` | `#0A1028` |
| `--bg-card` | `#131929` | `#F8FAFF` | `#0E1530` |
| `--brand-primary` | `#00D4AA` | `#00A88A` | `#00D4AA` |
| `--brand-secondary` | `#7C3AED` | `#6D28D9` | `#8B5CF6` |
| `--text-primary` | `#F1F5F9` | `#0F172A` | `#E2E8F0` |
| `--text-secondary` | `#94A3B8` | `#475569` | `#8898BB` |

Tipografía: **Outfit** (headings) + **Inter** (body) — Google Fonts.

---

## SEO y Accesibilidad

- `<html lang="es">`, meta description única por página
- `<h1>` único por página, jerarquía semántica
- `aria-label` en todos los íconos interactivos
- `@media (prefers-reduced-motion: reduce)` → desactiva animaciones
- `color-scheme` nativo por tema (scrollbars adaptativos)
- Open Graph + Twitter Card meta tags

---

## Variables de Entorno

**`backend/.env`:**
```env
SECRET_KEY=<256-bit-random>
DATABASE_URL=sqlite:///./portfolio.db
ALLOWED_ORIGINS=http://localhost:5173
RATE_LIMIT_DEFAULT=100/minute
RATE_LIMIT_AUTH=10/minute
RATE_LIMIT_CONTACT=5/minute
```

**`portafolio_27/.env`:**
```env
VITE_API_URL=http://localhost:8000/api/v1
```

---

## Plan de Verificación

### Automated
- `pnpm run dev` → Frontend sin errores en consola
- `uvicorn backend.main:app --reload` → Backend inicia correctamente
- `python backend/seed.py` → Admin y datos creados
- `GET /api/v1/projects/` → JSON correcto
- `POST /api/v1/auth/login` con admin creds → JWT retornado

### Manual (Postman)
- Login admin + acceder a `/admin` con token
- Crear proyecto via API + verificar en frontend
- Enviar mensaje de contacto + verificar en panel admin
- Cambiar tema → persistencia en localStorage
- Responsive: Desktop, Tablet (768px), Mobile (375px)

---

## Orden de Ejecución

```
[ ] Fase 0: Instalar dependencias (pnpm + pip)
[ ] Fase 1: Design System (tokens.css + animations.css)
[ ] Fase 2: Contextos + Hooks
[ ] Fase 3: Layout components (Navbar + Footer)
[ ] Fase 4: Secciones Hero, About, Skills, Projects, Timeline, Contact
[ ] Fase 5: ProjectDetailPage
[ ] Fase 6: Router + AdminRoute guard
[ ] Fase 7: Panel Admin (Layout + páginas)
[ ] Fase 8: Backend FastAPI completo
[ ] Fase 9: Seed + datos demo
[ ] Verificación + polish final
```

**Duración estimada:** Plan de desarrollo completo en múltiples sesiones. Cada fase es independiente y entregable por separado.
