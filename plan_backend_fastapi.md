# 🚀 Plan de Acción — Backend FastAPI · Portafolio V2

> **Contexto del proyecto analizado:**
> - Frontend: React 19 + Vite (portafolio_27)
> - El formulario de contacto en `Contact.jsx` ya apunta a `POST http://localhost:8000/api/v1/messages/`
> - Data del portafolio: proyectos, certificaciones, habilidades, timeline, contacto
> - El frontend consume variable de entorno `VITE_API_URL`

---

## 📐 Arquitectura Elegida

```
portafolio_27/
└── backend/                    ← Raíz del proyecto FastAPI
    ├── main.py                 ← Entry point (crea la app, registra routers, CORS)
    ├── .env                    ← Variables de entorno (no versionar)
    ├── .env.example            ← Plantilla pública
    ├── requirements.txt        ← Dependencias Python
    │
    ├── app/
    │   ├── __init__.py
    │   │
    │   ├── core/               ← Configuración global del sistema
    │   │   ├── __init__.py
    │   │   ├── config.py       ← Settings via Pydantic BaseSettings
    │   │   ├── security.py     ← JWT: crear/verificar tokens
    │   │   └── dependencies.py ← get_current_user, rate_limiter, etc.
    │   │
    │   ├── api/
    │   │   ├── __init__.py
    │   │   └── v1/
    │   │       ├── __init__.py
    │   │       ├── router.py   ← Router principal que agrupa todos los sub-routers
    │   │       │
    │   │       └── endpoints/
    │   │           ├── __init__.py
    │   │           ├── messages.py     ← POST /messages/ (formulario contacto)
    │   │           ├── projects.py     ← GET/POST/PUT/DELETE /projects/
    │   │           ├── certifications.py ← GET/POST/PUT/DELETE /certifications/
    │   │           └── auth.py         ← POST /auth/login, /auth/token/refresh
    │   │
    │   ├── models/             ← SQLAlchemy ORM models (tablas de BD)
    │   │   ├── __init__.py
    │   │   ├── message.py
    │   │   ├── project.py
    │   │   ├── certification.py
    │   │   └── user.py
    │   │
    │   ├── schemas/            ← Pydantic schemas (validación request/response)
    │   │   ├── __init__.py
    │   │   ├── message.py
    │   │   ├── project.py
    │   │   ├── certification.py
    │   │   └── auth.py
    │   │
    │   ├── crud/               ← Funciones de acceso a base de datos
    │   │   ├── __init__.py
    │   │   ├── base.py         ← CRUDBase genérico
    │   │   ├── crud_message.py
    │   │   ├── crud_project.py
    │   │   └── crud_certification.py
    │   │
    │   ├── db/                 ← Configuración de base de datos
    │   │   ├── __init__.py
    │   │   ├── database.py     ← Engine, SessionLocal, Base
    │   │   └── init_db.py      ← Seed data inicial
    │   │
    │   └── utils/              ← Helpers reutilizables
    │       ├── __init__.py
    │       ├── email.py        ← Envío de email con smtplib / aiosmtplib
    │       └── pagination.py   ← Paginación genérica
    │
    └── tests/                  ← Pruebas (futuro)
        └── __init__.py
```

---

## 🔌 Endpoints del API (v1)

### Base URL: `http://localhost:8000/api/v1`

| Método | Endpoint | Auth? | Descripción |
|--------|----------|-------|-------------|
| POST | `/auth/login` | No | Login → retorna JWT access+refresh token |
| POST | `/auth/token/refresh` | Refresh token | Renueva access token |
| **POST** | **`/messages/`** | No | **Envío formulario de contacto** |
| GET | `/messages/` | JWT Admin | Listar todos los mensajes recibidos |
| GET | `/messages/{id}` | JWT Admin | Detalle de un mensaje |
| PUT | `/messages/{id}/read` | JWT Admin | Marcar mensaje como leído |
| DELETE | `/messages/{id}` | JWT Admin | Eliminar mensaje |
| GET | `/projects/` | No | Listar proyectos (con filtros por categoría) |
| GET | `/projects/{id}` | No | Detalle de un proyecto |
| POST | `/projects/` | JWT Admin | Crear proyecto |
| PUT | `/projects/{id}` | JWT Admin | Actualizar proyecto |
| DELETE | `/projects/{id}` | JWT Admin | Eliminar proyecto |
| GET | `/certifications/` | No | Listar certificaciones |
| GET | `/certifications/{id}` | No | Detalle de certificación |
| POST | `/certifications/` | JWT Admin | Crear certificación |
| PUT | `/certifications/{id}` | JWT Admin | Actualizar certificación |
| DELETE | `/certifications/{id}` | JWT Admin | Eliminar certificación |
| GET | `/health` | No | Health check del servidor |

---

## 🔒 Seguridad — OAuth2 + JWT

```
[Frontend / Postman]
        │
        ▼
POST /auth/login {username, password}
        │
        ▼
[FastAPI] verifica credenciales en BD
        │
        ▼
Retorna:  { access_token (15min), refresh_token (7d), token_type: "bearer" }
        │
        ▼
Frontend guarda tokens (localStorage / httpOnly cookie)
        │
        ▼
Peticiones protegidas → Header: Authorization: Bearer <access_token>
        │
        ▼
Dependency get_current_user() valida JWT → extrae user_id → retorna User
```

**Librerías de seguridad:**
- `python-jose[cryptography]` → creación y verificación JWT
- `passlib[bcrypt]` → hashing de contraseñas
- `fastapi.security.OAuth2PasswordBearer` → esquema OAuth2

---

## 📦 Dependencias (requirements.txt)

```text
fastapi>=0.115.0
uvicorn[standard]>=0.32.0
pydantic>=2.9.0
pydantic-settings>=2.6.0
sqlalchemy>=2.0.36
alembic>=1.14.0
python-jose[cryptography]>=3.3.0
passlib[bcrypt]>=1.7.4
python-multipart>=0.0.12
aiosmtplib>=3.0.0
python-dotenv>=1.0.1
slowapi>=0.1.9
```

---

## 🗄️ Base de Datos — SQLite (desarrollo) → PostgreSQL (producción)

SQLite en desarrollo permite empezar sin configuración adicional.
La capa SQLAlchemy permite migrar a PostgreSQL solo cambiando `DATABASE_URL` en `.env`.

**Tablas:**
- `users` → id, username, email, hashed_password, is_admin, created_at
- `messages` → id, name, email, subject, message, is_read, ip_address, created_at
- `projects` → id, slug, titulo, descripcion, detalles, categoria, tecnologias(JSON), github, demo, destacado, imagen, created_at, updated_at
- `certifications` → id, titulo, emisor, fecha, categoria, imagen, credencial, descripcion, habilidades(JSON), created_at, updated_at

---

## 🛡️ Buenas Prácticas Aplicadas

| Práctica | Implementación |
|----------|----------------|
| **Tipado estricto** | Todos los parámetros y retornos tipados con Python type hints |
| **Pydantic BaseModel** | Schemas separados: `Create`, `Update`, `Response`, `InDB` |
| **CRUDBase genérico** | Clase base con `get`, `get_multi`, `create`, `update`, `remove` |
| **Manejo de errores** | `HTTPException` con status codes semánticos + handler global |
| **Rate limiting** | `slowapi` → max 5 requests/min en `/messages/` |
| **CORS** | Solo permite origen del frontend en producción |
| **Variables de entorno** | Pydantic `BaseSettings` carga `.env` automáticamente |
| **Separación de concerns** | endpoint → crud → model (nunca saltarse capas) |
| **Paginación** | `skip` / `limit` query params en todos los listados |
| **Soft deletes** | Campo `is_active` en lugar de borrar registros (proyectos/certs) |
| **Async** | Endpoints `async def` + `aiosmtplib` para emails no bloqueantes |

---

## 📋 Pasos de Ejecución

### Fase 1 — Scaffolding y configuración base
1. Crear estructura de carpetas `backend/`
2. Crear `requirements.txt`
3. Crear `app/core/config.py` con Pydantic `BaseSettings`
4. Crear `app/db/database.py` (SQLAlchemy engine + session)
5. Crear `main.py` con FastAPI, CORS, y routers registrados

### Fase 2 — Modelos y schemas
6. Crear `app/models/` → 4 modelos SQLAlchemy
7. Crear `app/schemas/` → schemas Pydantic por recurso
8. Crear `app/db/init_db.py` → seed del admin user + datos iniciales

### Fase 3 — CRUD layer
9. Crear `app/crud/base.py` → CRUDBase genérico
10. Crear CRUD específico para cada modelo

### Fase 4 — Auth + Security
11. Crear `app/core/security.py` → hash passwords, crear/verificar JWT
12. Crear `app/core/dependencies.py` → `get_db`, `get_current_user`, `get_current_admin`
13. Crear `app/api/v1/endpoints/auth.py`

### Fase 5 — Endpoints
14. `app/api/v1/endpoints/messages.py`
15. `app/api/v1/endpoints/projects.py`
16. `app/api/v1/endpoints/certifications.py`
17. `app/api/v1/router.py` → agrega todos los sub-routers
18. `app/utils/email.py` → servicio de notificación por email

### Fase 6 — Integración Frontend
19. Crear `.env` en `portafolio_27/` con `VITE_API_URL=http://localhost:8000/api/v1`
20. Contact.jsx ya apunta al endpoint correcto ✅

### Fase 7 — Levantamiento y pruebas
21. Instalar dependencias: `pip install -r requirements.txt`
22. Levantar servidor: `uvicorn main:app --reload --port 8000`
23. Verificar Swagger docs en `http://localhost:8000/docs`
24. Pruebas manuales con Postman (colección documentada)

---

## ✅ Checklist de Implementación
 
- [x] Fase 1: Scaffolding y config base (`requirements.txt`, `config.py`, `database.py`, `main.py`)
- [x] Fase 2: Modelos SQLAlchemy + Schemas Pydantic (`models/`, `schemas/`, `init_db.py` seed)
- [x] Fase 3: CRUD layer (`CRUDBase`, `crud_message`, `crud_project`, `crud_certification`, `crud_user`)
- [x] Fase 4: Auth OAuth2 + JWT (`security.py`, `dependencies.py`, `endpoints/auth.py`)
- [x] Fase 5: Endpoints REST (`messages.py`, `projects.py`, `certifications.py`, `router.py`, `utils/email.py`)
- [x] Fase 6: Integración con frontend (`.env` con `VITE_API_URL`, manejo de respuestas y errores en `Contact.jsx`)
- [x] Fase 7: Levantamiento + pruebas verificadas (servidor uvicorn activo en `:8000`, `/health`, `/projects/`, `/messages/`, `/auth/login/json` verificados exitosamente)

