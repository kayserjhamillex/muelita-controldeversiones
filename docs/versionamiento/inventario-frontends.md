# Inventario de Frontends — Dentaryx

> Documento generado el 2026-06-01 mediante análisis automático del repositorio.
> Contiene el inventario completo de todas las aplicaciones frontend del sistema.

---

## Resumen

| # | Proyecto | Framework | Puerto | Tipo | Rutas |
|---|----------|-----------|--------|------|-------|
| 1 | **dashboard** | Next.js 14 + React 18 | 3201 | SPA (App Router) | 17 |
| 2 | **paginaweb** | Next.js 16 + React 19 | 3202 | SPA (App Router) + API Routes | 14 + 3 API |
| 3 | **front-clinic-imagen-administrador** | Angular 20 | 4200 | SPA (Router) | 100+ |
| 4 | **front-clinic-imagen-odontologo** | Angular 20 | 4201 | SPA (Router) | 40+ |
| 5 | **front-clinic-landingpage** | Angular 20 | 4202 | SPA (Router) | 14 |

---

## Frontend 1: dashboard

| Campo | Valor |
|---|---|
| **Nombre real** | `dashboard-clinica` |
| **Ruta física** | `frontend/dashboard/` |
| **Framework** | Next.js 14.2.35 + React 18.3.1 |
| **Lenguaje** | TypeScript 5.5 |
| **Estilos** | TailwindCSS 3.4 |
| **Puerto configurado** | 3201 |
| **URL local** | `http://localhost:3201` |
| **Comando dev** | `next dev -p 3201` |
| **Comando build** | `next build` |
| **Comando start** | `next start -p 3201` |
| **Tipo** | Single Page Application con App Router (Next.js) |

### Punto de entrada
No hay `main.ts` explícito (Next.js). El entry point es el directorio `src/app/` con layout en `src/app/layout.tsx`.

### Dependencias principales
| Paquete | Versión |
|---|---|
| next | ^14.2.35 |
| react | ^18.3.1 |
| react-dom | ^18.3.1 |
| axios | ^1.7.2 |
| lucide-react | ^0.400.0 |
| clsx | ^2.1.1 |
| tailwind-merge | ^2.4.0 |

### Archivos clave
| Archivo | Propósito |
|---|---|
| `src/app/layout.tsx` | Layout raíz con ThemeProvider |
| `src/app/(dashboard)/layout.tsx` | Dashboard layout con Sidebar + Navbar + useAuth |
| `src/middleware.ts` | Protección de rutas vía cookie JWT |
| `src/hooks/useAuth.ts` | Hook de autenticación |
| `src/hooks/useCrud.ts` | Hook CRUD genérico |
| `src/components/createCrudPage.tsx` | Factory de páginas CRUD |
| `src/components/DataTable.tsx` | Tabla de datos reutilizable |
| `src/components/FormModal.tsx` | Modal de formulario genérico |
| `src/lib/api.ts` | Cliente Axios con interceptor JWT |
| `src/lib/crudConfigs.ts` | Configuraciones CRUD para 10 entidades |
| `src/lib/crudHelpers.ts` | Helpers `c()` y `f()` |

---

## Frontend 2: paginaweb

| Campo | Valor |
|---|---|
| **Nombre real** | `proyecto-dental` |
| **Ruta física** | `frontend/paginaweb/` |
| **Framework** | Next.js 16.2.6 + React 19.2.4 |
| **Lenguaje** | JavaScript (JSX) |
| **Estilos** | TailwindCSS 4 |
| **Puerto configurado** | 3202 |
| **URL local** | `http://localhost:3202` |
| **Comando dev** | `next dev -p 3202` |
| **Comando build** | `next build` |
| **Comando start** | `next start -p 3202` |
| **Tipo** | Single Page Application con App Router + API Routes |

### Punto de entrada
No hay `main.ts` explícito (Next.js). Layout en `src/app/layout.tsx`.

### Dependencias principales
| Paquete | Versión |
|---|---|
| next | ^16.2.6 |
| react | 19.2.4 |
| react-dom | 19.2.4 |
| framer-motion | ^12.38.0 |
| lucide-react | ^1.14.0 |
| nodemailer | ^8.0.7 |
| prop-types | ^15.8.1 |
| date-fns | ^2.30.0 |

### Archivos clave
| Archivo | Propósito |
|---|---|
| `src/lib/cmsApi.js` | Cliente API para backendcrm (10 funciones) |
| `src/lib/bookingStore.js` | Store de reservas en localStorage |
| `src/components/Header.jsx` | Header del sitio |
| `src/components/Footer.jsx` | Footer del sitio |
| `src/components/ChatBot.jsx` | Chatbot inteligente |
| `src/components/BookingModal.jsx` | Modal de reserva |
| `src/components/ReservationPage.jsx` | Página de reserva |
| `src/components/CalendarPremium.jsx` | Calendario premium |
| `src/components/CalendarSimple.jsx` | Calendario simple |
| `src/app/api/contacto/route.ts` | API route para formulario de contacto |
| `src/app/api/chat/route.ts` | API route para chatbot |

---

## Frontend 3: front-clinic-imagen-administrador

| Campo | Valor |
|---|---|
| **Nombre real** | `front-clinic-imagen-administrador` |
| **Ruta física** | `frontend/front-clinic-imagen-administrador/` |
| **Framework** | Angular 20.2.4 |
| **Lenguaje** | TypeScript ~5.9 |
| **Estilos** | ngx-toastr 19 |
| **Puerto** | 4200 (por defecto Angular CLI) |
| **URL local** | `http://localhost:4200` |
| **Comando dev** | `ng serve` |
| **Comando build** | `ng build` |
| **Tipo** | SPA con Angular Router |

### Punto de entrada
`src/main.ts` — bootstrap de `AppComponent`

### Dependencias principales
| Paquete | Versión |
|---|---|
| @angular/core | ^20.2.4 |
| @angular/forms | ^20.2.4 |
| @angular/router | ^20.2.4 |
| @fullcalendar/angular | ^6.1.17 |
| ngx-toastr | ^19.0.0 |
| socket.io-client | ^4.8.1 |
| xlsx | ^0.18.5 |
| jspdf | ^4.2.1 |
| html2canvas | ^1.4.1 |
| ng2-charts | ^7.0.0 |

### Servicios (90)
Acción, Agendamiento, Almacén, Auth, Autenticación, Catálogo, Categoría, Cliente, Consultorio, Cobertura, Diente, Diagnóstico, Documento, Egreso, Empresa, Encuesta, Evaluación, Factura, Facturación, Familiar, Generador, Global, Hallazgo, Historial, IAFA, Incidencia, Ingreso, Insumo, Inventario, Kardex, Movimiento, Odontograma, Orden, Paciente, Pago, Patrimonio, Presupuesto, Proveedor, Radiografía, Receta, Reporte, Sede, Suministro, Tarifario, Tratamiento, Ubicación, Upload, Usuario, WhatsApp

### Modelos (26)
Acción, Agendamiento, Auditoría, Campaña, Cliente, Consultorio, Cobertura, Economía, Empresa, Encuesta, Global, Historia Clínica, IAFA, Incidencia, Inventario, Laboratorio, Paciente, Patrimonio, Radiografía, Reporte, RRHH, Sede, Ubicación, Usuario

---

## Frontend 4: front-clinic-imagen-odontologo

| Campo | Valor |
|---|---|
| **Nombre real** | `front-clinic-imagen-odontologo` |
| **Ruta física** | `frontend/front-clinic-imagen-odontologo/` |
| **Framework** | Angular 20.2.4 |
| **Lenguaje** | TypeScript ~5.9 |
| **Puerto** | 4201 |
| **URL local** | `http://localhost:4201` |
| **Comando dev** | `ng serve` |
| **Comando build** | `ng build` |
| **Tipo** | SPA con Angular Router |

### Punto de entrada
`src/main.ts` — bootstrap de `AppComponent`

### Dependencias principales
| Paquete | Versión |
|---|---|
| @angular/core | ^20.2.4 |
| @angular/router | ^20.2.4 |
| @angular/forms | ^20.2.4 |
| @fullcalendar/angular | ^6.1.17 |
| @fullcalendar/luxon3 | ^6.1.19 |
| luxon | ^3.7.2 |
| ngx-toastr | ^19.0.0 |
| socket.io-client | ^4.8.1 |
| xlsx | ^0.18.5 |
| jspdf | ^4.2.1 |
| html2canvas | ^1.4.1 |

### Servicios (84)
Mismos que administrador, más: authpaciente, ubicacionpersona, cronologiahc, itemplandetrabajo, tratamientohc, sendgmail, sendwhatsap

---

## Frontend 5: front-clinic-landingpage

| Campo | Valor |
|---|---|
| **Nombre real** | `front-clinic-landingpage` |
| **Ruta física** | `frontend/front-clinic-landingpage/` |
| **Framework** | Angular 20.2.4 |
| **Lenguaje** | TypeScript ~5.9 |
| **Puerto** | 4202 |
| **URL local** | `http://localhost:4202` |
| **Comando dev** | `ng serve` |
| **Comando build** | `ng build` |
| **Tipo** | SPA con Angular Router |

### Punto de entrada
`src/main.ts` — bootstrap de `AppComponent`

### Dependencias principales
| Paquete | Versión |
|---|---|
| @angular/core | ^20.2.4 |
| @angular/router | ^20.2.4 |
| @angular/forms | ^20.2.4 |
| ngx-toastr | ^19.0.0 |
| rxjs | ~7.8.0 |

### Servicios (67)
Mismos que administrador, menos: Charts, calendario, notificaciones.

---

## Resumen ejecutivo

| Indicador | Valor |
|---|---|
| **Total frontends** | 5 |
| **Next.js + React** | 2 (dashboard, paginaweb) |
| **Angular** | 3 (administrador, odontologo, landingpage) |
| **Versiones React** | 18.3 (dashboard), 19.2 (paginaweb) |
| **Versiones Angular** | 20.2 (los 3) |
| **Total rutas** | ~185+ |
| **Total componentes** | ~200+ |
| **Total servicios** | ~241 (90+84+67) |
| **Análisis** | Completo |
