# Relación Frontend-Backend — Dentaryx

> Documento generado el 2026-06-01.
> Identifica las conexiones entre cada frontend y los servicios backend que consume.

---

## Resumen de conexiones

| Frontend | Backend Principal | Proxy | Backend Secundario | API Base |
|---|---|---|---|---|
| **dashboard** | backendcrm | backendunificado | servicesend | `http://localhost:3001/api` |
| **paginaweb** | backendcrm | — | servicesend | `http://localhost:3001/api/v1` |
| **administrador** | backendunificado | — | servicesend, uploadfile | `http://localhost:3001` |
| **odontologo** | backendunificado | — | servicesend, uploadfile | `http://localhost:3001` (dev) |
| **landingpage** | backendunificado | — | — | `http://localhost:3001` (dev) |

---

## Frontend 1: dashboard

### Variables de entorno
**Archivo:** `frontend/dashboard/.env.local`
```
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_UNIFICADO_URL=http://localhost:3000
NEXT_PUBLIC_SERVICESEND_URL=http://localhost:3081
```

### Cliente HTTP
**Archivo:** `src/lib/api.ts`
```typescript
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL, // → http://localhost:3001/api
});
// Interceptor: agrega Bearer token desde localStorage
// Interceptor: redirige a /login si 401
```

### Endpoints consumidos

| Endpoint | Método | Servicio Backend | Propósito |
|---|---|---|---|
| `/admin/login` | POST | backendcrm → unificado | Autenticación |
| `/admin/forgot-password` | POST | backendcrm | Recuperación |
| `/admin/verify-code` | POST | backendcrm | Verificar código |
| `/admin/reset-password` | POST | backendcrm | Reset password |
| `/admin/me` | GET | backendcrm | Perfil usuario |
| `/admin/upload` | POST | backendcrm | Subir imágenes |
| `/admin/sedes` | GET/POST/PUT/DELETE | backendcrm | CRUD Sedes CMS |
| `/admin/servicios` | GET/POST/PUT/DELETE | backendcrm | CRUD Servicios CMS |
| `/admin/especialidades` | GET/POST/PUT/DELETE | backendcrm | CRUD Especialidades CMS |
| `/admin/especialistas` | GET/POST/PUT/DELETE | backendcrm | CRUD Especialistas CMS |
| `/admin/campanias` | GET/POST/PUT/DELETE | backendcrm | CRUD Campañas CMS |
| `/admin/testimonios` | GET/POST/PUT/DELETE | backendcrm | CRUD Testimonios CMS |
| `/admin/convenios` | GET/POST/PUT/DELETE | backendcrm | CRUD Convenios CMS |
| `/admin/faq-chatbot` | GET/POST/PUT/DELETE | backendcrm | CRUD FAQ CMS |
| `/admin/seo` | GET/POST/PUT/DELETE | backendcrm | CRUD SEO CMS |
| `/admin/configuracion` | GET/POST/PUT/DELETE | backendcrm | CRUD Configuración CMS |
| `/admin/leads` | GET/PUT/DELETE | backendcrm | Gestión Leads |
| `/admin/lead-seguimientos` | POST/DELETE | backendcrm | Seguimientos Leads |
| `/admin/unificado/usuarios` | GET | backendcrm → unificado | Listar usuarios |
| `/admin/unificado/usuarios/:id` | GET | backendcrm → unificado | Usuario por ID |
| `/admin/unificado/sedes` | GET | backendcrm → unificado | Sedes unificado |
| `/admin/unificado/incidencias` | GET | backendcrm → unificado | Incidencias |
| `/admin/unificado/encuestas` | GET | backendcrm → unificado | Encuestas (3 tipos) |
| `/admin/unificado/agendamientos` | GET | backendcrm → unificado | Agendamientos |

### Cadena de autenticación
```
dashboard → backendcrm → backendunificado (login)
dashboard → backendcrm (JWT propio con tokenUnificado embebido)
dashboard → backendcrm → backendunificado (proxy con tokenUnificado)
```

---

## Frontend 2: paginaweb

### Variables de entorno
**Archivo:** `frontend/paginaweb/.env.local`
```
NEXT_PUBLIC_CRM_API_URL=http://localhost:3001/api/v1
NEXT_PUBLIC_UNIFICADO_URL=http://localhost:3000
NEXT_PUBLIC_SERVICESEND_URL=http://localhost:3081
```

### Cliente HTTP
**Archivo:** `src/lib/cmsApi.js`
```javascript
const API_BASE = process.env.NEXT_PUBLIC_CRM_API_URL; // → http://localhost:3001/api/v1
// Usa fetch() nativo con { next: { revalidate: 60 } }
```

### API Routes (server-side)
**Archivo:** `src/app/api/contacto/route.ts`
```typescript
// Envía email via Nodemailer directamente (sin backend)
```

### Endpoints consumidos

| Endpoint | Función API | Propósito |
|---|---|---|
| `GET /configuracion` | `getConfiguracion()` | Obtener configuración del sitio |
| `GET /sedes?limit=100` | `getLocations()` | Listar sedes activas |
| `GET /servicios?limit=100` | `getServices()` | Listar servicios activos |
| `GET /especialistas?limit=100` | `getSpecialists()` | Listar especialistas |
| `GET /especialidades?limit=100` | `getSpecialties()` | Listar especialidades |
| `GET /campanias?limit=100` | `getCampaigns()` | Listar campañas activas |
| `GET /testimonios?limit=100` | `getTestimonials()` | Listar testimonios |
| `GET /faq-chatbot` | `getFaqs()` | Obtener FAQ para chatbot |
| `GET /convenios?limit=100` | `getConvenios()` | Listar convenios |
| `GET /seo/:ruta` | `getSeo()` | Obtener SEO por ruta |
| `POST /leads` | Formularios | Crear lead (encuestas, incidencias) |

---

## Frontend 3: administrador (Angular 20)

### Variables de entorno
**Archivo:** `src/environments/environment.ts`
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3001',          // backendunificado
  apiUrlCorreo: 'http://localhost:3081',     // servicesend
  apiUrlWhatsapp: 'http://localhost:3081',   // servicesend
};
```

### Cliente HTTP
Usa `HttpClientModule` de Angular con servicios específicos por entidad (~90 servicios).

### Servicios y endpoints consumidos

| Servicio | Endpoints en backendunificado | Propósito |
|---|---|---|
| `usuario.service.ts` | `/pilar/usuario/*` | CRUD Usuarios |
| `paciente.service.ts` | `/pilar/paciente/*` | CRUD Pacientes |
| `agendamiento.service.ts` | `/agenda/agendamiento/*` | CRUD Citas |
| `auth.service.ts` | `/pilar/auth/*` | Login y autenticación |
| `diagnostico.service.ts` | `/historiaclinica/diagnostico/*` | CRUD Diagnósticos |
| `procedimiento.service.ts` | `/historiaclinica/procedimiento/*` | CRUD Procedimientos |
| `factura.service.ts` | `/economia/factura/*` | CRUD Facturas |
| `ingreso.service.ts` | `/economia/ingreso/*` | CRUD Ingresos |
| `egreso.service.ts` | `/economia/egreso/*` | CRUD Egresos |
| `inventario.service.ts` | `/inventario/inventario/*` | CRUD Inventario |
| `incidencia.service.ts` | `/incidencia/incidencia/*` | CRUD Incidencias |
| `sede.service.ts` | `/pilares/sede/*` | CRUD Sedes |
| `empresa.service.ts` | `/pilares/empresa/*` | CRUD Empresas |
| `odontogramaclinico.service.ts` | `/odontograma/odontogramaclinico/*` | CRUD Odontograma |
| `encuesta.service.ts` | `/encuesta/simple/*` | CRUD Encuestas |
| `reporte.service.ts` | `/reporte/*` | Reportes |
| `sendgmail.service.ts` | servicesend | Envío de correos |
| `sendwhatsap.service.ts` | servicesend | Envío WhatsApp |
| `uploadfile.service.ts` | uploadfile | Subida de archivos |

### Conexiones a servicios externos
| Servicio | URL | Propósito |
|---|---|---|
| **Socket.IO** | backendunificado | Tiempo real (agenda) |
| **servicesend** | `http://localhost:3081` | Email + WhatsApp |
| **uploadfile** | `http://localhost:3082` | Archivos |
| **Google Maps** | iframe embebido | Mapas |

---

## Frontend 4: odontólogo (Angular 20)

### Variables de entorno
No se encontraron archivos de entorno dedicados. Usa los mismos valores que administrador (hardcodeados o heredados).

### Cliente HTTP
Usa `HttpClientModule` con ~84 servicios.

### Endpoints consumidos
Mismos endpoints que administrador, con énfasis en:
- `/pilar/paciente/*` — Pacientes
- `/agenda/agendamiento/*` — Agenda del odontólogo
- `/historiaclinica/*` — Historia clínica, diagnósticos, procedimientos
- `/odontograma/*` — Odontograma clínico/económico
- `/laboratorio/*`, `/radiografia/*` — Órdenes y resultados
- `/paciente/print/*` — Impresión de documentos
- `/pilar/auth/*` — Autenticación

---

## Frontend 5: landingpage (Angular 20)

### Variables de entorno
No se encontraron archivos de entorno dedicados.

### Cliente HTTP
Usa `HttpClientModule` con ~67 servicios.

### Endpoints consumidos
- `/encuesta/simple/*` — Encuestas simples
- `/encuesta/compleja/*` — Encuestas complejas
- `/encuesta/kids/*` — Encuestas para niños
- `/incidencia/incidencia/*` — Incidencias (quejas, reclamos, sugerencias)
- `/agenda/agendamiento/:id` — Ticket de cita
- `/campania/*` — Consulta de campañas
- `/pilar/paciente/:id/receta` — Visualización de recetas

---

## Diagrama de relaciones

```
                    ┌─────────────────────────────────────────────────┐
                    │                 PÁGINA WEB                      │
                    │         (Next.js 16 - Puerto 3202)              │
                    │         GET /api/v1/* (público)                 │
                    └──────────────────────┬──────────────────────────┘
                                           │
                                           ▼
                    ┌─────────────────────────────────────────────────┐
                    │                 DASHBOARD                       │
                    │         (Next.js 14 - Puerto 3201)              │
                    │         GET/POST/PUT/DELETE /api/admin/*        │
                    └──────────────────────┬──────────────────────────┘
                                           │
                    ┌──────────────────────┴──────────────────────────┐
                    │                 BACKEND CRM                     │
                    │           (Express 4 - Puerto 3001)             │
                    │    CRUD CMS + Proxy a unificado + Auth          │
                    └──────┬───────────────────────┬──────────────────┘
                           │                       │
                           ▼                       ▼
              ┌────────────────────────┐   ┌────────────────────────┐
              │   BACKEND UNIFICADO    │   │      SERVICESEND       │
              │  (Express 4 - 3000)    │   │  (Express 4 - 3081)    │
              │   122 tablas + API     │   │   Email + WhatsApp     │
              │   128 grupos rutas     │   │                        │
              └────────────────────────┘   └────────────────────────┘
                           │
              ┌────────────┼────────────┐
              ▼            ▼            ▼
    ┌──────────────┐ ┌──────────┐ ┌──────────┐
    │ ADMINISTRA-  │ │ ODONTÓ-  │ │ LANDING- │
    │ DOR (Angular)│ │ LOGO     │ │ PAGE     │
    │ 4200         │ │ 4201     │ │ 4202     │
    └──────────────┘ └──────────┘ └──────────┘
```

---

## Resumen de conexiones

| Backend | Consumido por frontends | Tipo de conexión |
|---|---|---|
| **backendunificado** (3000) | administrador, odontólogo, landingpage, dashboard (vía proxy) | HTTP REST directo + proxy |
| **backendcrm** (3001) | dashboard, paginaweb | HTTP REST + fetch |
| **servicesend** (3081) | dashboard (vía backendcrm), administrador, odontólogo | HTTP REST |
| **uploadfile** (3082) | administrador, odontólogo | HTTP REST |
| **webhook** (3083) | — (solo Meta API) | — |
| **servicio-ml** (5000) | — (solo backendunificado) | — |

| Frontend | Backends que consume | Tipo |
|---|---|---|
| **dashboard** | backendcrm (directo), backendunificado (proxy), servicesend (proxy) | Axios + JWT |
| **paginaweb** | backendcrm (directo) | fetch nativo |
| **administrador** | backendunificado (directo), servicesend, uploadfile | HttpClient Angular |
| **odontologo** | backendunificado (directo), servicesend, uploadfile | HttpClient Angular |
| **landingpage** | backendunificado (directo) | HttpClient Angular |
