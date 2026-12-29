# Referencia Técnica — REDSAM Landing Page

Este documento es el manual técnico detallado del proyecto REDSAM. Está diseñado para servir como guía integral para otros desarrolladores y asistentes de inteligencia artificial (IA) que necesiten comprender la arquitectura, el comportamiento técnico, las animaciones y la estructura de componentes para escalar, actualizar o tomar este proyecto como referencia.

---

## 1. Stack Tecnológico

- **Framework Core**: React 19.
- **Build Tool**: Vite 8 (Rolldown).
- **Estilos**: Tailwind CSS v4 (Enfoque CSS-first con directiva `@theme`).
- **Gestor de Paquetes**: pnpm.
- **Linter**: oxlint.

---

## 2. Arquitectura de Directorios

El proyecto emplea una arquitectura por capas para separar datos, estilos, lógica de comportamiento y presentación:

```text
src/
├── assets/         # Recursos estáticos locales
├── components/     # Componentes de React
│   ├── layout/     # Estructuras globales (Navbar, Footer)
│   ├── sections/   # Bloques de contenido de la página (Hero, About, etc.)
│   └── ui/         # Primitivas de interfaz reutilizables (Botones, Íconos, etc.)
├── data/           # Única fuente de verdad de contenido
│   └── content.js  # Objeto JSON-like que alimenta toda la web
├── hooks/          # Hooks personalizados de React (lógica y animaciones JS)
├── styles/         # Archivos CSS base
│   └── tokens.css  # Definición global del diseño, paleta y animaciones CSS
├── App.jsx         # Orquestador principal de secciones
├── index.css       # Punto de entrada de CSS (importa tokens.css)
└── main.jsx        # Punto de montaje de la SPA de React
```

### 2.1 Principio de Desacoplamiento de Datos

El proyecto implementa un patrón estricto de separación entre la interfaz y el contenido. Toda la información de la landing page (textos, coordenadas, enlaces, listas de actividades, estadísticas y correos) reside en `src/data/content.js`. Los componentes de React únicamente consumen e iteran sobre estos datos.

---

## 3. Sistema de Diseño (Tokens y Colores)

Implementado íntegramente en `src/styles/tokens.css` utilizando las capacidades `@theme` de Tailwind CSS v4. El diseño alterna dinámicamente entre contextos "Día" y "Noche" mediante atributos en el DOM (`data-theme`).

### 3.1 Paleta de Colores

**Superficies de Noche (Inmersivas):**

- `--color-night-950`: `#0a1226` (Fondo principal nocturno)
- `--color-night-900`: `#101b38` (Superficies elevadas nocturnas)
- `--color-night-800` a `--color-night-100`: Matices de profundidad

**Superficies de Día (Editoriales):**

- `--color-paper`: `#f6f8fd` (Fondo principal diurno)
- `--color-surface`: `#ffffff` (Tarjetas y contenedores diurnos)
- `--color-line`: `#e3e8f2` (Bordes y separadores)

**Señal de Marca (Acentos):**

- `--color-signal-cyan`: `#00c0c0`
- `--color-signal-violet`: `#7a3f9f`
- `--color-signal-magenta`: `#e4246c`
- `--color-signal-amber`: `#f0900c`

### 3.2 Tematización Dinámica

En `tokens.css`, el pseudo-selector `:root` o `html[data-theme='...']` reasigna variables lógicas genéricas (ej. `--surface`, `--text`, `--accent`) a los colores específicos de la paleta. Los componentes de React utilizan clases utilitarias agnósticas generadas en base a estas variables lógicas:

- `bg-page` (usa `--surface`)
- `bg-surface-soft` (usa `--surface-soft`)
- `text-fg` (usa `--text`)
- `text-accent` (usa `--accent`)

El proyecto cuenta con tres temas principales: **Índigo**, **Negro** (modo ultra-oscuro) y **Claro**. El usuario puede alternar manualmente entre estos temas a través de un control (toggle) situado en el `Navbar.jsx`. La preferencia del usuario se guarda localmente en el navegador mediante `localStorage` bajo la clave `redsam-theme`, lo que garantiza la persistencia del tema seleccionado en futuras visitas.

### 3.3 Tipografía

- **Display**: `Sora` (Titulares).
- **Sans**: `Manrope` (Párrafos y lectura larga).
- **Mono**: `Space Mono` (Coordenadas, etiquetas de sistema, y eybrows).

---

## 4. Animaciones y Transiciones (Motion)

El sistema de movimiento de la aplicación combina CSS puro (Keyframes y Transitions) con JavaScript (Hooks de intersección y renderizado).

### 4.1 Animaciones CSS (Keyframes y Transitions)

Definidas en la capa `@utility` de Tailwind en `tokens.css`.

- **Scroll Reveal (`.reveal`, `.reveal-mask`)**:
  - Comportamiento: Elementos que aparecen gradualmente al hacer scroll.
  - Implementación: Translación vertical (`transform: translateY(26px)`) combinada con opacidad de `0` a `1`. Las clases `.is-visible` remueven la transformación aplicando transiciones `ease-out`.
  - La máscara `.reveal-mask` emplea `clip-path: inset(0 0 100% 0)` para desvelar el texto o imagen exponencialmente.
- **Marquee (`.marquee-track`)**: Bucle infinito lineal de traducción en el eje X para el carrusel de texto.
- **Node Pulse (`.node-pulse`)**: Anillos concéntricos expandiéndose y desvaneciéndose (escala de 0.4 a 1.4, opacidad reduciéndose).
- **Señal Dash Flow (`.signal-dash`)**: Animación de flujo continuo para bordes o líneas punteadas que conectan nodos. Usa `stroke-dasharray` y `stroke-dashoffset`.
- **Botones con Brillo (`.btn-shine`)**: Efecto de barrido diagonal (hover) creado con un pseudo-elemento (`::after`) con fondo degradado semi-transparente que traslada su posición un `-130%` a `130%` con `skewX`.
- **Subrayado de Navegación (`.nav-link::after`)**: Línea inferior que hace scaleX(0) a scaleX(1) partiendo del origen izquierdo (hover y focus).
- **Cursor Glow (`.hero-cursor-glow`)**: Brillo ambiental interactivo en el Hero que sigue la posición del ratón en la pantalla para generar inmersión y efecto de profundidad magnética.

### 4.2 Lógica JS para Animaciones (Custom Hooks)

1. **`useReveal.js`**
   - **Propósito**: Activar las animaciones CSS descritas anteriormente cuando el elemento entra en el viewport.
   - **Implementación**: Utiliza `IntersectionObserver` de la Web API. Cuando `entry.isIntersecting` es `true`, añade la clase `is-visible` al elemento del DOM referenciado, gatillando las transiciones CSS.

2. **`useCountUp.js`**
   - **Propósito**: Animar incrementos numéricos en la sección de Estadísticas desde 0 hasta el valor deseado.
   - **Implementación**: Utiliza `requestAnimationFrame` para un conteo fluido que respeta las tasas de refresco del monitor, con interpolación y una duración configurable (por defecto 2 segundos). Gatillado mediante `IntersectionObserver`.

3. **`useParallax.js`**
   - **Propósito**: Generar profundidad de campo (Parallax) de múltiples capas durante el scroll en la sección Hero.
   - **Implementación**: Escucha el evento `scroll` del window y expone un valor proporcional al desplazamiento (`scrollY * multiplicador`). Esto se ata a objetos con transformaciones en el DOM.

### 4.3 Accesibilidad de Movimiento

Todo el sistema está encapsulado en el media query de CSS `@media (prefers-reduced-motion: reduce)`. Cuando se activa a nivel del sistema operativo del usuario, el layout se muestra plano, desactivando revelados, parallax, loops de carrusel, brillos y barridos.

---

## 5. Estructura de Interfaz y Componentes

### 5.1 Primitivas UI (`src/components/ui/`)

Componentes puros y agnósticos con APIs cerradas:

- `Button.jsx`: Botones primarios y secundarios, integran las clases `btn-shine`.
- `SectionHeading.jsx`: Encabezados estandarizados (Kicker monoespaciado + Título Display).
- `Reveal.jsx`: Wrapper React para inyectar automáticamente lógica `useReveal` a componentes hijos.
- `Icon.jsx`: Paquete de iconos SVG embebidos sin dependencias externas.

### 5.2 Estructuras Globales (`src/components/layout/`)

- `Navbar.jsx`: Barra de navegación fija e inteligente que cambia de transparente a sólida según el scroll. Incluye el control (toggle) para la tematización manual y un menú de pantalla completa para dispositivos móviles.
- `Footer.jsx`: Pie de página que agrupa navegación secundaria, legal y redes sociales.

### 5.3 Secciones (`src/components/sections/`)

Implementan la lógica de negocio y ensamblan primitivas UI:

- `Hero.jsx`: Integración de `useParallax`, `useReveal`, animaciones SVG (Constelación viva) y cursor interactivo (`.hero-cursor-glow`) sobre fondo `--surface-night-950`.
- `About.jsx`: Presentación bajo tema diurno (`data-theme="light"`).
- `Pillars.jsx` / `Activities.jsx` / `Gallery.jsx`: Componentes iterativos que rinden el arreglo proveniente de `content.js`.
- `Contact.jsx`: Formulario controlado. Actualmente sin backend asociado, incluye simulación de envío (`setTimeout`).

---

## 6. Guía de Escalado

1. **Agregar nuevos estilos/colores**: Modificar `tokens.css` dentro de `@theme`. Si el color necesita responder a temas claro/oscuro, añadir su variable genérica a los selectores `html[data-theme='...']`.
2. **Modificar contenido textual**: Dirigirse exclusivamente a `src/data/content.js`. No tocar los componentes React a menos que haya cambios de arquitectura estructural.
3. **Añadir nuevas secciones**:
   - Crear el nuevo componente en `src/components/sections/`.
   - Definir en el HTML principal del componente un `id` único y opcionalmente el atributo `data-theme` si requiere un color de fondo forzado.
   - Orquestarlo en `src/App.jsx`.
   - Agregar el objeto de contenido asociado a `src/data/content.js`.
4. **Optimización de Producción**: Vite / Rolldown maneja automáticamente el tree-shaking y la compresión CSS/JS. Las imágenes se sirven en alta fidelidad y deberían optimizarse previamente en carpetas locales.
