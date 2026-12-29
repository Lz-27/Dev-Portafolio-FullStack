# 🔬 The Amazon Shop — Technical Developer Guide

> **Audience:** Developers and AI Agents who need to understand the internal mechanics of this project to replicate, extend, or debug it.
> **Last updated:** September 2026

---

## Table of Contents

1. System Architecture Overview
2. Backend Internals (FastAPI)
3. Frontend Internals (React)
4. Routing Architecture
5. Design System and Animation Engine
6. Header Component Deep Dive
7. Data Flow: Frontend to Backend
8. Environment Configuration
9. Replication Guide for New Projects

---

## 1. System Architecture Overview

The system follows a decoupled REST architecture:

FRONTEND (React 19 / Vite 8) -- HTTP/JSON --> BACKEND (FastAPI / Python)
                              <-- Bearer JWT --
                                               |-- SQLAlchemy ORM --> SQLite (WAL mode)

Key design decisions:
- Stateless backend: All session state lives in the JWT. No server sessions.
- No Redux: Context API + useReducer is sufficient for this scale.
- Decoupled: Frontend can run with mock data; backend serves any HTTP client.
- CSS Variables for theming: Zero JS runtime overhead; pure native browser feature.

Middleware execution order on the backend (last registered = first to process):
  Request -> Rate Limiter (slowapi) -> CORS -> Route Handler -> Response

---

## 2. Backend Internals (FastAPI)

### 2.1 Application Bootstrap

File: backend/main.py

Base.metadata.create_all(bind=engine) is called BEFORE FastAPI instantiation.
This ensures all ORM tables exist in SQLite on cold start -- no migration tool needed for dev.

Routers registered with shared prefix:
  API_PREFIX = "/api/v1"
  auth_router     -> /api/v1/auth/*
  products_router -> /api/v1/products/*
  settings_router -> /api/v1/settings/*

### 2.2 Database Layer: SQLAlchemy + SQLite WAL

File: backend/core/database.py

SQLite is configured with WAL (Write-Ahead Logging) via a SQLAlchemy event listener
on every new connection. This allows concurrent reads while one writer is active.

  cursor.execute("PRAGMA journal_mode=WAL")
  cursor.execute("PRAGMA foreign_keys=ON")

Session dependency (generator pattern -- FastAPI preferred):
  def get_db():
      db = SessionLocal()
      try:
          yield db   # FastAPI injects into route handlers
      finally:
          db.close() # Always closes, even on exceptions

Migration to PostgreSQL: Change DATABASE_URL in .env to PostgreSQL DSN.
Remove connect_args and the pragma listener. SQLAlchemy abstracts everything else.

### 2.3 Authentication and JWT Flow

Files: backend/core/security.py, backend/api/auth.py

AUTH FLOW:
  CLIENT                              SERVER
  POST /api/v1/auth/login
  { username, password }         ->   1. Query User by username
                                       2. verify_password(plain, hashed_bcrypt)
                                          bcrypt OR pbkdf2 fallback for seed data
                                       3. create_access_token({sub: user.id, type: access})
                                          expires: +ACCESS_TOKEN_EXPIRE_MINUTES (default 60)
                                       4. create_refresh_token({sub: user.id, type: refresh})
                                          expires: +REFRESH_TOKEN_EXPIRE_DAYS (default 30)
  <- 200 { access_token, refresh_token, user }

  GET /api/v1/auth/me
  Authorization: Bearer <token>  ->   1. OAuth2PasswordBearer extracts token
                                       2. decode_token() -> payload
                                       3. payload["type"] must be "access"
                                       4. payload["sub"] = user_id
                                       5. Query User by ID, check is_active
  <- 200 { user data }

JWT Token payload structure (HS256 / HMAC-SHA256):
  Access:  { "sub": "42", "exp": 1728000000, "type": "access" }
  Refresh: { "sub": "42", "exp": 1730592000, "type": "refresh" }
  The "type" field prevents using a refresh token as an access token.

Password hashing supports two algorithms (backward compatibility):
  1. bcrypt (production) -- passlib context, format $...
  2. pbkdf2:sha256 -- legacy format from seed scripts, detected by prefix check.

### 2.4 Route Protection: Dependency Injection Pattern

Two chained FastAPI dependencies:

  def get_current_user(token=Depends(oauth2_scheme), db=Depends(get_db)):
      payload = decode_token(token)
      if payload["type"] != "access": raise HTTP 401
      user = db.query(User).filter(User.id == int(payload["sub"])).first()
      if not user or not user.is_active: raise HTTP 401
      return user

  def get_current_admin(current_user=Depends(get_current_user)):
      if current_user.role != "admin": raise HTTP 403
      return current_user

Usage: add _admin=Depends(get_current_admin) to any route handler.

### 2.5 Product Filtering Engine

File: backend/api/products.py -- GET /products/

Builds a SQLAlchemy query dynamically. Each filter applied only if parameter is not None.

JSON field search (SQLite-compatible -- no native JSON operators in old SQLite):
  query = query.filter(cast(Product.sizes, String).ilike('%"EU39"%'))
  Sizes stored as ["EU38","EU39"] -- quotes in search prevent false matches like EU390.

Full-text search across name + brand name + description via outerjoin:
  query = query.outerjoin(Brand).filter(
      Product.name.ilike(term) | Brand.name.ilike(term) | Product.description.ilike(term)
  )

Sort modes: relevance (featured+newest), price_asc, price_desc, newest, rating
Pagination: offset = (page-1)*per_page, limit = per_page

### 2.6 Settings System: Dynamic Key-Value Store

Files: backend/api/settings.py, backend/models/setting.py

Setting model: key=String PK, value=JSON column (supports strings, dicts, lists).

PUT /{key} uses upsert pattern:
  setting = db.query(Setting).filter(Setting.key == key).first()
  if not setting: create new Setting; else: update value
  db.commit()

Known keys: carousel_slides (JSON array), category_images (JSON dict), whatsapp_number (string).

Backup/restore: restore calls engine.dispose() to close all connections (critical on Windows
due to file locking), replaces .db atomically with os.replace(), removes WAL/SHM sidecars.

---

## 3. Frontend Internals (React)

### 3.1 Provider Tree: Order and Isolation

File: src/App.jsx

Provider nesting (intentional order):
  BrowserRouter
    ThemeProvider      -- 1st: no dependencies, applies to entire app
      AuthProvider     -- 2nd: independent of cart
        CartProvider   -- 3rd: no auth dependency (cart is public, pre-login)
          WishlistProvider -- 4th: no auth dependency
            App UI

Isolation: a change in CartContext does NOT re-render components consuming only
ThemeContext or AuthContext -- each context has its own React subtree.

### 3.2 AuthContext: JWT Lifecycle Management

File: src/contexts/AuthContext.jsx

localStorage keys:
  tas_access_token  -- JWT access token string
  tas_refresh_token -- JWT refresh token string
  tas_user          -- JSON serialized user object

State initialized from localStorage via lazy init (SSR-safe try/catch):
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("tas_user")) ?? null; }
    catch { return null; }
  });

On-mount token validation (runs ONCE, NO API call -- local JWT decode):
  const parts = token.split(".");
  const payload = JSON.parse(atob(parts[1]));  // Decode base64 middle segment
  if (payload.exp * 1000 < Date.now()) { clear(); }  // Expired -> wipe

persist() helper -- atomically updates localStorage AND React state in one call.
Called by both login() and register() after successful API response.

Context value exposed:
  { user, accessToken, isAuthenticated, isLoading, error, login, register, logout, clearError }

Note: accessToken exposed so admin pages can attach it manually to fetch() calls.
No Axios instance exists -- admin pages use native fetch() with token from useAuth().

### 3.3 CartContext: useReducer Pattern

File: src/contexts/CartContext.jsx

Uses useReducer (not useState) for predictable, testable state transitions.
Action types: ADD_ITEM, REMOVE_ITEM, UPDATE_QTY, CLEAR_CART

Cart item identity via composite key (supports size+color variants):
  cartKey = ${id}--
  "42-EU42-Rojo" and "42-EU42-Negro" are TWO different cart entries.

ADD reducer:
  If cartKey exists -> increment quantity (capped at 10)
  If cartKey absent -> append new item with quantity=1

Derived values (computed from state, NOT stored):
  totalItems = items.reduce((sum, i) => sum + i.quantity, 0)
  totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0)

IMPORTANT: Cart is NOT persisted to localStorage. Refreshing the page clears the cart.

### 3.4 ThemeContext: CSS Variable Injection

File: src/contexts/ThemeContext.jsx

Themes: ["dark", "light", "navy"] -- stored in localStorage key "tas-theme".

On every theme change:
  document.documentElement.setAttribute("data-theme", theme)
  localStorage.setItem("tas-theme", theme)

CSS selects token set by attribute:
  :root, [data-theme="dark"]  { color-scheme: dark;  --bg-base: #0a0a0a; }
  [data-theme="light"]        { color-scheme: light; --bg-base: #f8f8f8; }
  [data-theme="navy"]         { color-scheme: dark;  --bg-base: #0b0f1e; }

color-scheme: dark/light causes native browser controls (scrollbars, selects,
date pickers) to adopt the matching OS color scheme -- zero custom styling needed.

cycleTheme(): rotates dark->light->navy->dark using modulo on THEMES array index.

### 3.5 WishlistContext: localStorage Sync

File: src/contexts/WishlistContext.jsx

Stores only product IDs (integers), NOT full product objects.
State: [42, 17, 103] -- array of product IDs

Auto-sync pattern:
  useEffect(() => { localStorage.setItem("tas-wishlist", JSON.stringify(items)); }, [items]);

toggle(productId): removes if present, adds if absent.
Exposed: { items, toggle, isWishlisted, count, clear }

### 3.6 API Service Layer: Data Normalization

File: src/services/api.js

Backend uses Python snake_case. normalizeProduct() creates camelCase aliases:
  originalPrice = original_price
  categoryId = category_id
  isNew = is_new, isFeatured = is_featured
  freeShipping = free_shipping, reviewCount = review_count
  All JSON arrays: images||[], colors||[], sizes||[], features||[]  (null guards)

All exported functions are pure async wrappers around fetch().
VITE_API_URL embedded at build time -- visible in bundle, do NOT put secrets here.

---

## 4. Routing Architecture

React Router v7 with BrowserRouter (HTML5 History API -- no hash URLs).

Route map:
  /                               HomePage
  /categoria/:slug                CategoryPage  (category slug)
  /marca/:slug                    CategoryPage  (brand slug)
  /ofertas                        CategoryPage  (on_sale=true)
  /novedades                      CategoryPage  (is_new=true)
  /buscar                         CategoryPage  (?q= query param)
  /producto/:slug                 ProductDetailPage
  /carrito                        CartPage
  /wishlist                       WishlistPage
  /login, /registro               LoginPage
  /libro-reclamaciones            ComplaintsBookPage
  /ayuda                          HelpCenterPage
  /ayuda/:cat                     HelpArticlePage (defaults to first article)
  /ayuda/:cat/:article            HelpArticlePage
  /devoluciones                   ReturnsPage
  /tallas                         SizeGuidePage
  /como-comprar                   HowToBuyPage
  /admin                          AdminRoute (guard) + AdminDashboard (layout)
    /admin (index)                  AdminHome
    /admin/productos                AdminProducts
    /admin/productos/nuevo          ProductFormPage
    /admin/productos/editar/:id     ProductFormPage
    /admin/marcas                   AdminBrands
    /admin/usuarios                 AdminUsers
    /admin/configuracion            AdminSettings
  *                               NotFound (404)

### AdminRoute: HOC Guard Pattern

File: src/components/AdminRoute/AdminRoute.jsx

  if (isLoading) return <Spinner />         -- Prevents flash of unauthorized redirect
  if (!user || user.role !== "admin")
    return <Navigate to="/" replace />      -- replace: no back button to /admin
  return <Outlet />

Guard redirects to "/" (not "/login") -- does not reveal the admin panel exists.

### Nested Admin Layout

/admin -> AdminRoute -> AdminDashboard (persistent sidebar) -> <Outlet>
The Outlet fills with AdminHome, AdminProducts, etc. on each navigation.
AdminDashboard sidebar is NEVER remounted on sub-navigation.

---

## 5. Design System and Animation Engine

### 5.1 CSS Token Architecture (3-Theme System)

File: src/styles/variables.css

Token groups defined per theme (same names, different values):
  Brand:         --brand-primary (#E8192C crimson), --brand-primary-hover, --brand-primary-muted
                 --brand-accent, --brand-gold
  Backgrounds:   --bg-base, --bg-surface, --bg-elevated, --bg-card, --bg-card-hover
                 --bg-input, --bg-header, --bg-header-scrolled, --bg-overlay, --bg-footer
  Text:          --text-primary, --text-secondary, --text-muted, --text-inverse, --text-on-brand
  Borders:       --border-subtle, --border-default, --border-strong, --border-brand
  Glassmorphism: --glass-bg, --glass-border, --glass-blur (blur(20px))
  Shadows:       --shadow-sm, --shadow-md, --shadow-lg, --shadow-xl
                 --shadow-brand (0 0 24px rgba(232,25,44,0.35))
                 --shadow-card, --shadow-card-hover
  Size selector: --size-bg, --size-border, --size-bg-active, --size-bg-disabled
  Skeleton:      --skeleton-base, --skeleton-highlight (for loading shimmer)

Theme-INDEPENDENT tokens (always on :root):
  Typography: --font-display (Outfit), --font-body (Inter)
              --text-xs (0.75rem) through --text-7xl (4.5rem)
              --fw-light (300) through --fw-black (900)
  Spacing:    --space-1 (0.25rem) through --space-32 (8rem)
  Radii:      --radius-sm (4px) through --radius-full (9999px)
  Z-index:    --z-announcement (100), --z-header (200), --z-dropdown (300)
              --z-modal (400), --z-toast (500)
  Layout:     --container-max (1440px), --header-height (84px)
              --announcement-height (36px), --header-total (120px)

### 5.2 Transition Variables and Their Purpose

  --transition-fast:   150ms cubic-bezier(0.4, 0, 0.2, 1)   -- Hover feedback, icon color
  --transition-normal: 250ms cubic-bezier(0.4, 0, 0.2, 1)   -- Most UI transitions
  --transition-slow:   400ms cubic-bezier(0.4, 0, 0.2, 1)   -- Body theme change, page elements
  --transition-spring: 350ms cubic-bezier(0.34, 1.56, 0.64, 1) -- Bouncy spring (overshoot)

--transition-spring overshoot: the cubic-bezier control points push the value briefly past
1.0, creating a physical spring bounce feel. Used for size selector activation, badge pop-in.

Body applies transition-slow to background-color and color -- the entire page smoothly
transitions between themes over 400ms without any JS animation code.

### 5.3 Button Micro-Animations

All .btn elements share ::after overlay for hover brightening:
  .btn::after { opacity: 0; background: rgba(255,255,255,0.08); transition: opacity 150ms; }
  .btn:hover::after { opacity: 1; }

Primary button lift + glow on hover:
  transform: translateY(-1px)        -- 1px upward lift
  box-shadow: var(--shadow-brand)    -- 0 0 24px rgba(232,25,44,0.35)
Combined effect: button appears to float with a crimson aura. No JS needed.

### 5.4 Announcement Bar: CSS Ticker Animation

Messages array is duplicated: [...MESSAGES, ...MESSAGES]
Keyframe: translateX(0) -> translateX(-50%)
When the first half scrolls out, the second half is positioned identically -> seamless loop.

---

## 6. Header Component Deep Dive

File: src/components/Header/Header.jsx (603 lines)

### 6.1 Scroll Behavior

Uses passive scroll listener (passive: true -> browser optimizes, no jank):
  window.addEventListener("scroll", handleScroll, { passive: true })

Logic:
  scrollY > 20  -> setScrolled(true)  -- applies glassmorphism CSS class
  scrollY > 80 AND scrolling down -> hide announcement bar
  scrollY < 10  -> show announcement bar

Header top position adapts: top = announcementVisible ? var(--announcement-height) : "0"
A spacer div below the header matches this height to prevent content jump.

### 6.2 Search Autocomplete: Race Condition Prevention

useEffect on [searchQuery]:
  1. Create let active = true (cleanup flag)
  2. If query.length > 1: fetchProducts({ search: query, per_page: 6 })
     .then(res => { if (active) setResults(res.items) })
  3. Cleanup: return () => { active = false }

Why active flag: User types fast -> multiple fetch calls in-flight. If an earlier
slow response arrives after a faster recent one, the stale data is discarded.
The cleanup function sets active=false for any in-flight request from the previous render.

Outside click: document mousedown listener + searchRef.current.contains(e.target) check.

### 6.3 Mega Menu: CSS-only Hover

Mega menus stay in the DOM always (SEO + accessibility). Hidden by default via CSS:
  .megaMenu { opacity: 0; visibility: hidden; transform: translateY(-8px); transition: ... }
  .navItem:hover .megaMenu { opacity: 1; visibility: visible; transform: translateY(0); }

visibility: hidden (not display:none) -- preserves layout dimensions AND allows transitions.

### 6.4 Mobile Drawer Pattern

Sliding panel controlled by CSS transform:
  Default: transform: translateX(-100%)   -- Off-screen left
  Open:    transform: translateX(0)       -- Slides in from left

Closes automatically on route change:
  useEffect(() => { setMobileOpen(false); }, [location]);

---

## 7. Data Flow: Frontend to Backend

### Cart Action (no API call)
User clicks Add to Cart -> CartContext.addItem() -> cartReducer generates cartKey
-> state updates -> Header badge re-renders via useCart() hook
Cart is MEMORY-ONLY. No API involved.

### Product Detail Page
Navigate to /producto/:slug
-> ProductDetailPage mounts
-> useEffect: fetchProductBySlug(slug)
-> GET /api/v1/products/slug/{slug}
-> normalizeProduct(response) -> camelCase + null guards
-> setProduct(normalized) -> render gallery, sizes, colors

### Admin CRUD
Admin submits form:
-> fetch(API_BASE + "/products/" + id, {
     method: "PUT",
     headers: { Authorization: "Bearer " + accessToken },  // from useAuth()
     body: JSON.stringify(formData)
   })
-> Backend: OAuth2PasswordBearer extracts token from Authorization header
-> decode_token() -> get_current_user() -> get_current_admin() (role check)
-> SQL UPDATE executed
-> 200 ProductResponse JSON

---

## 8. Environment Configuration

File: backend/core/config.py -- Pydantic BaseSettings

Required variables (no defaults):
  SECRET_KEY  -- 256-bit random secret for JWT signing

Variables with defaults:
  DATABASE_URL = "sqlite:///./theamazonshop.db"
  ALGORITHM = "HS256"
  ACCESS_TOKEN_EXPIRE_MINUTES = 60
  REFRESH_TOKEN_EXPIRE_DAYS = 30
  ALLOWED_ORIGINS = "http://localhost:5173"  -- comma-separated, parsed to list via @property
  RATE_LIMIT_DEFAULT = "100/minute"
  RATE_LIMIT_AUTH = "10/minute"

Backend .env:
  SECRET_KEY=your-256-bit-secret
  DEBUG=False
  DATABASE_URL=sqlite:///./theamazonshop.db
  ALLOWED_ORIGINS=http://localhost:5173,https://yourdomain.com

Frontend .env (The_Amazon_Shop/.env):
  VITE_API_URL=http://localhost:8000/api/v1
  (Embedded at Vite build time -- visible in bundle, never put secrets here)

---

## 9. Replication Guide for New Projects

### 9.1 Backend File Structure

backend/
  core/
    config.py    -- Pydantic BaseSettings (SECRET_KEY, DB, JWT, CORS, rate limits)
    database.py  -- engine + SessionLocal + Base + get_db() + WAL pragma
    security.py  -- hash_password, verify_password, create_tokens, get_current_user, get_current_admin
  models/        -- One file per domain entity, extend Base
  schemas/       -- One Pydantic file per domain (Create/Update/Response variants)
  api/           -- One APIRouter file per domain
  main.py        -- FastAPI() + CORS + limiter + include_router() + Base.metadata.create_all()

Critical patterns:
  1. Base.metadata.create_all(bind=engine) at startup -> auto-creates tables
  2. get_db() as generator dependency -> session per request, always closed
  3. Depends(get_current_admin) on protected routes -> dependency chain
  4. Column(JSON) for flexible variant data (sizes, colors, images as lists)
  5. Soft delete: is_active=False instead of DELETE

### 9.2 Frontend Context Architecture

Provider order (top to bottom):
  ThemeProvider -> AuthProvider -> CartProvider -> WishlistProvider -> App

  AuthContext:     useState + localStorage lazy init + on-mount JWT client-side expiry check
  CartContext:     useReducer with typed actions + composite cartKey for variants
  ThemeContext:    useState + useEffect sets document.documentElement[data-theme]
  WishlistContext: useState + useEffect syncs array of IDs to localStorage

### 9.3 CSS Design System Minimum

  /* Themed tokens */
  :root, [data-theme="dark"] { color-scheme: dark; --brand-primary: ...; --bg-base: ...; }
  [data-theme="light"]       { color-scheme: light; /* same token names */ }

  /* Theme-independent on :root */
  :root {
    --font-display: "Outfit", sans-serif; --font-body: "Inter", sans-serif;
    --transition-fast: 150ms cubic-bezier(0.4,0,0.2,1);
    --transition-spring: 350ms cubic-bezier(0.34,1.56,0.64,1);
    --z-header: 200; --z-dropdown: 300; --z-modal: 400;
  }

  /* Global */
  body { font-family: var(--font-body); background: var(--bg-base); color: var(--text-primary);
         transition: background-color var(--transition-slow), color var(--transition-slow); }

### 9.4 API Service Layer Pattern

  const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:8000/api/v1";

  function normalize(item) {
    return { ...item, camelAlias: item.snake_field, arr: item.arr || [] };
  }

  export async function fetchItems(params = {}) {
    const query = new URLSearchParams(
      Object.fromEntries(Object.entries(params).filter(([,v]) => v != null))
    );
    const res = await fetch(${API_BASE}/items?);
    if (!res.ok) throw new Error("fetch error");
    const data = await res.json();
    data.items = data.items.map(normalize);
    return data;
  }

### 9.5 AdminRoute Guard Pattern

  export default function ProtectedRoute() {
    const { user, isLoading } = useAuth();
    if (isLoading) return <Spinner />;
    if (!user || user.role !== "admin") return <Navigate to="/" replace />;
    return <Outlet />;
  }

  Route tree:
  <Route path="/admin" element={<ProtectedRoute />}>
    <Route element={<AdminLayout />}>
      <Route index element={<Dashboard />} />
      <Route path="items" element={<ItemsPage />} />
    </Route>
  </Route>

### 9.6 Header Scroll + Search Pattern

  // Scroll: passive listener, direction detection via lastScroll comparison
  useEffect(() => {
    let lastScroll = 0;
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      if (window.scrollY > 80 && lastScroll < window.scrollY) hideAnnouncement();
      else if (window.scrollY < 10) showAnnouncement();
      lastScroll = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Search: active flag prevents stale responses from overwriting newer ones
  useEffect(() => {
    let active = true;
    if (query.length > 1) {
      fetchItems({ search: query, per_page: 6 })
        .then(res => { if (active) setResults(res.items); });
    } else setResults([]);
    return () => { active = false; };
  }, [query]);

---

End of Technical Guide -- The Amazon Shop
