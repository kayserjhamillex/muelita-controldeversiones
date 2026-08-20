# Mapa de Rutas de Frontends — Dentaryx

> Documento generado el 2026-06-01.
> Mapa completo de rutas de todas las aplicaciones frontend del sistema.

---

## Frontend 1: dashboard (Next.js 14)

| Ruta | Archivo | Componente/Página | Protección | Módulo |
|---|---|---|---|---|
| `/` | `src/app/(dashboard)/page.tsx` | DashboardHomePage | middleware (cookie JWT) | Dashboard |
| `/login` | `src/app/login/page.tsx` | LoginPage | middleware (redirect si auth) | Autenticación |
| `/sedes` | `src/app/(dashboard)/sedes/page.tsx` | createCrudPage(sedesConfig) | middleware + useAuth | CMS / Sedes |
| `/servicios` | `src/app/(dashboard)/servicios/page.tsx` | createCrudPage(serviciosConfig) | middleware + useAuth | CMS / Servicios |
| `/especialidades` | `src/app/(dashboard)/especialidades/page.tsx` | createCrudPage(especialidadesConfig) | middleware + useAuth | CMS / Especialidades |
| `/especialistas` | `src/app/(dashboard)/especialistas/page.tsx` | createCrudPage(especialistasConfig) | middleware + useAuth | CMS / Especialistas |
| `/campanas` | `src/app/(dashboard)/campanas/page.tsx` | createCrudPage(campanasConfig) | middleware + useAuth | CMS / Campañas |
| `/testimonios` | `src/app/(dashboard)/testimonios/page.tsx` | createCrudPage(testimoniosConfig) | middleware + useAuth | CMS / Testimonios |
| `/convenios` | `src/app/(dashboard)/convenios/page.tsx` | createCrudPage(conveniosConfig) | middleware + useAuth | CMS / Convenios |
| `/faq` | `src/app/(dashboard)/faq/page.tsx` | createCrudPage(faqConfig) | middleware + useAuth | CMS / FAQ Chatbot |
| `/seo` | `src/app/(dashboard)/seo/page.tsx` | createCrudPage(seoConfig) | middleware + useAuth | CMS / SEO |
| `/configuracion` | `src/app/(dashboard)/configuracion/page.tsx` | createCrudPage(configuracionConfig) | middleware + useAuth | CMS / Configuración |
| `/leads` | `src/app/(dashboard)/leads/page.tsx` | LeadsPage | middleware + useAuth | CRM / Leads |
| `/agendamientos` | `src/app/(dashboard)/agendamientos/page.tsx` | AgendamientosPage | middleware + useAuth | Proxy / Agenda |
| `/encuestas` | `src/app/(dashboard)/encuestas/page.tsx` | EncuestasPage | middleware + useAuth | Proxy / Encuestas |
| `/incidencias` | `src/app/(dashboard)/incidencias/page.tsx` | IncidenciasPage | middleware + useAuth | Proxy / Incidencias |

**Middleware:** `src/middleware.ts` — Protege todas las rutas excepto `/login`. Verifica cookie `crm_token`.

---

## Frontend 2: paginaweb (Next.js 16)

### Páginas

| Ruta | Archivo | Componente | Protección | Módulo |
|---|---|---|---|---|
| `/` | `src/app/page.tsx` | HomePage | No | Inicio |
| `/servicios` | `src/app/servicios/page.jsx` | ServiciosPage | No | Servicios |
| `/sedes` | `src/app/sedes/page.jsx` | SedesPage (SSR con force-dynamic) | No | Sedes |
| `/sede/[id]` | `src/app/sede/[id]/page.jsx` | SedeDetail | No | Sede detalle |
| `/especialistas` | `src/app/especialistas/page.jsx` | EspecialistasPage | No | Especialistas |
| `/especialista/[id]` | `src/app/especialista/[id]/page.jsx` | EspecialistaDetail | No | Especialista detalle |
| `/contacto` | `src/app/contacto/page.jsx` | ContactoPage | No | Contacto |
| `/nosotros` | `src/app/nosotros/page.jsx` | NosotrosPage | No | Nosotros |
| `/campanas` | `src/app/campanas/page.jsx` | CampanasPage | No | Campañas |
| `/reservar` | `src/app/reservar/page.jsx` | ReservarPage | No | Reservas |
| `/convenios` | `src/app/convenios/page.jsx` | ConveniosPage | No | Convenios |
| `/encuestas` | `src/app/encuestas/page.jsx` | EncuestasPage (3 tipos) | No | Encuestas |
| `/incidencias` | `src/app/incidencias/page.jsx` | IncidenciasPage (oculta) | No | Incidencias |
| `/politicas-de-privacidad` | `src/app/politicas-de-privacidad/page.jsx` | PoliticasPage (oculta) | No | Legal |

### API Routes

| Ruta | Archivo | Método | Propósito |
|---|---|---|---|
| `/api/contacto` | `src/app/api/contacto/route.ts` | POST | Formulario de contacto (email) |
| `/api/chat` | `src/app/api/chat/route.ts` | POST | Chatbot |
| `/api/hello` | `src/app/api/hello/route.ts` | GET | Health check |

---

## Frontend 3: administrador (Angular 20)

### Autenticación

| Ruta | Componente | Módulo |
|---|---|---|
| `/auth/login` | `LoginComponent` | Autenticación |
| `/auth/recover` | `RecoverComponent` | Autenticación |
| `/auth/password/:id` | `PasswordComponent` | Autenticación |

### Dashboard (100+ rutas bajo `/dashboard/`)

#### Generales
| Ruta | Componente | Módulo |
|---|---|---|
| `/dashboard/home` | `HomeComponent` | Dashboard |
| `/dashboard/no-autorizado` | `NoAutorizadoComponent` | Seguridad |
| `/dashboard/profile/view` | `ProfileViewComponent` | Perfil |
| `/dashboard/profile/edit` | `ProfileEditComponent` | Perfil |
| `/dashboard/global/global` | `GlobalesComponent` | Configuración |
| `/dashboard/global/interno` | `InternosComponent` | Configuración |
| `/dashboard/global/diente` | `DienteComponent` | Configuración dental |
| `/dashboard/generador` | `GeneradorComponent` | Generador de códigos |

#### Diagnósticos y Procedimientos
| Ruta | Componente | Módulo |
|---|---|---|
| `/dashboard/diagnostico/listado` | `DiagnosticoListComponent` | Diagnóstico |
| `/dashboard/diagnostico/creacion` | `DiagnosticoCreateComponent` | Diagnóstico |
| `/dashboard/diagnostico/modificacion/:id` | `DiagnosticoUpdateComponent` | Diagnóstico |
| `/dashboard/procedimiento/listado` | `ProcedimientoListComponent` | Procedimiento |
| `/dashboard/procedimiento/creacion` | `ProcedimientoCreateComponent` | Procedimiento |
| `/dashboard/procedimiento/modificacion/:id` | `ProcedimientoUpdateComponent` | Procedimiento |

#### Radiografía y Laboratorio
| Ruta | Componente | Módulo |
|---|---|---|
| `/dashboard/radiografia/listado` | `ItemRadiografiaListComponent` | Radiografía |
| `/dashboard/radiografia/creacion` | `ItemRadiografiaCreateComponent` | Radiografía |
| `/dashboard/radiografia/modificacion/:id` | `ItemRadiografiaUpdateComponent` | Radiografía |
| `/dashboard/laboratorio/item/listado` | `ItemLaboratorioListComponent` | Laboratorio |
| `/dashboard/laboratorio/item/creacion` | `ItemLaboratorioCreateComponent` | Laboratorio |
| `/dashboard/laboratorio/item/modificacion/:id` | `ItemLaboratorioUpdateComponent` | Laboratorio |
| `/dashboard/laboratorio/subitem/listado` | `SubItemLaboratorioListComponent` | Laboratorio |
| `/dashboard/laboratorio/subitem/creacion` | `SubItemLaboratorioCreateComponent` | Laboratorio |
| `/dashboard/laboratorio/subitem/modificacion/:id` | `SubItemLaboratorioUpdateComponent` | Laboratorio |

#### IAFA, Empresa, Sede, Consultorio
| Ruta | Componente | Módulo |
|---|---|---|
| `/dashboard/iafa/listado` | `IafaListComponent` | IAFA |
| `/dashboard/iafa/creacion` | `IafaCreateComponent` | IAFA |
| `/dashboard/iafa/modificacion/:id` | `IafaUpdateComponent` | IAFA |
| `/dashboard/empresa/listado` | `EmpresaListComponent` | Empresa |
| `/dashboard/empresa/creacion` | `EmpresaCreateComponent` | Empresa |
| `/dashboard/empresa/modificacion/:id` | `EmpresaUpdateComponent` | Empresa |
| `/dashboard/sede/listado` | `SedeListComponent` | Sede |
| `/dashboard/sede/creacion` | `SedeCreateComponent` | Sede |
| `/dashboard/sede/modificacion/:id` | `SedeUpdateComponent` | Sede |
| `/dashboard/consultorio/listado` | `ConsultorioListComponent` | Consultorio |
| `/dashboard/consultorio/creacion` | `ConsultorioCreateComponent` | Consultorio |
| `/dashboard/consultorio/modificacion/:id` | `ConsultorioUpdateComponent` | Consultorio |

#### Usuarios
| Ruta | Componente | Módulo |
|---|---|---|
| `/dashboard/usuario/listado` | `UsuarioListComponent` | Admin |
| `/dashboard/usuario/creacion` | `UsuarioCreateComponent` | Admin |
| `/dashboard/usuario/modificacion/:id` | `UsuarioUpdateComponent` | Admin |
| `/dashboard/usuario/imprimir` | `UsuarioPrintComponent` | Admin |

#### Pacientes
| Ruta | Componente | Módulo |
|---|---|---|
| `/dashboard/paciente/listado` | `PacienteListComponent` | Paciente |
| `/dashboard/paciente/creacion` | `PacienteCreateComponent` | Paciente |
| `/dashboard/paciente/modificacion/:id` | `PacienteUpdateComponent` | Paciente |

#### Agenda
| Ruta | Componente | Módulo |
|---|---|---|
| `/dashboard/agendamiento/agenda` | `AgendaComponent` | Agenda |
| `/dashboard/agendamiento/cita` | `CitaComponent` | Agenda |

#### Patrimonio
| Ruta | Componente | Módulo |
|---|---|---|
| `/dashboard/patrimonio/patrimonio/listado` | `PatrimonioListComponent` | Patrimonio |
| `/dashboard/patrimonio/patrimonio/creacion` | `PatrimonioCreateComponent` | Patrimonio |
| `/dashboard/patrimonio/patrimonio/modificacion/:id` | `PatrimonioUpdateComponent` | Patrimonio |
| `/dashboard/patrimonio/movimiento/listado` | `MovimientoListComponent` | Patrimonio |
| `/dashboard/patrimonio/movimiento/creacion` | `MovimientoCreateComponent` | Patrimonio |
| `/dashboard/patrimonio/movimiento/modificacion/:id` | `MovimientoUpdateComponent` | Patrimonio |

#### Incidencias
| Ruta | Componente | Módulo |
|---|---|---|
| `/dashboard/incidencia/incidencia/listado` | `IncidenciaListComponent` | Incidencia |
| `/dashboard/incidencia/incidencia/creacion` | `IncidenciaCreateComponent` | Incidencia |
| `/dashboard/incidencia/incidencia/modificacion/:id` | `IncidenciaUpdateComponent` | Incidencia |
| `/dashboard/incidencia/accion/listado` | `AccionListComponent` | Incidencia |
| `/dashboard/incidencia/accion/creacion` | `AccionCreateComponent` | Incidencia |
| `/dashboard/incidencia/accion/modificacion/:id` | `AccionUpdateComponent` | Incidencia |

#### Inventario
| Ruta | Componente | Módulo |
|---|---|---|
| `/dashboard/inventario/almacen/*` | Almacen CRUD | Inventario |
| `/dashboard/inventario/insumo/*` | Insumo CRUD | Inventario |
| `/dashboard/inventario/inventario/*` | Inventario CRUD | Inventario |
| `/dashboard/inventario/kardex/*` | Kardex CRUD | Inventario |
| `/dashboard/inventario/suministro` | SuministroComponent | Inventario |

#### RRHH
| Ruta | Componente | Módulo |
|---|---|---|
| `/dashboard/rrhh/documento/*` | Documento CRUD | RRHH |
| `/dashboard/rrhh/evaluacion/*` | Evaluación CRUD | RRHH |
| `/dashboard/rrhh/historial/*` | Historial Laboral CRUD | RRHH |
| `/dashboard/rrhh/pago/*` | Pago CRUD | RRHH |

#### Economía
| Ruta | Componente | Módulo |
|---|---|---|
| `/dashboard/economia/proveedor/*` | Proveedor CRUD | Economía |
| `/dashboard/economia/catalogo/*` | Catálogo CRUD | Economía |
| `/dashboard/economia/tarifario/*` | Tarifario CRUD | Economía |
| `/dashboard/economia/egreso/*` | Egreso CRUD + reportes | Economía |
| `/dashboard/economia/ingreso/*` | Ingreso CRUD + facturación | Economía |
| `/dashboard/economia/presupuesto` | PresupuestoListComponent | Economía |
| `/dashboard/economia/historialpago/*` | HistorialPago CRUD | Economía |

#### Reportes (7)
| Ruta | Componente | Reporte |
|---|---|---|
| `/dashboard/report/reporte1` | `Report1Component` | Consolidado Odontólogo |
| `/dashboard/report/reporte2` | `Report2Component` | Consolidado Día |
| `/dashboard/report/reporte3` | `Report3Component` | Consolidado Ingreso |
| `/dashboard/report/reporte4` | `Report4Component` | Consolidado Egreso |
| `/dashboard/report/reporte5` | `Report5Component` | Int. Paciente |
| `/dashboard/report/reporte6` | `Report6Component` | Int. Agendamiento |
| `/dashboard/report/reporte7` | `Report7Component` | Identificador |

### Públicas
| Ruta | Componente | Módulo |
|---|---|---|
| `/factura` | `FacturaComponent` | Factura (impresión) |

---

## Frontend 4: odontólogo (Angular 20)

### Autenticación
| Ruta | Componente | Módulo |
|---|---|---|
| `/auth/login` | `LoginComponent` | Autenticación |
| `/auth/recover` | `RecoverComponent` | Autenticación |
| `/auth/password/:id` | `PasswordComponent` | Autenticación |

### Dashboard (40+ rutas bajo `/dashboard/`)

| Ruta | Componente | Módulo |
|---|---|---|
| `/dashboard/home` | `HomeComponent` | Dashboard |
| `/dashboard/birthday-pacientes` | `BirtdayPacienteComponent` | Cumpleaños |
| `/dashboard/cliente/listado` | `ClienteListComponent` | Pacientes |
| `/dashboard/cliente/creacion` | `ClienteCreateComponent` | Pacientes |
| `/dashboard/cliente/modificacion/:id` | `ClienteUpdateComponent` | Pacientes |
| `/dashboard/diagnostico/listado` | `DiagnosticoListComponent` | Diagnóstico |
| `/dashboard/diagnostico/creacion` | `DiagnosticoCreateComponent` | Diagnóstico |
| `/dashboard/diagnostico/modificacion/:id` | `DiagnosticoUpdateComponent` | Diagnóstico |
| `/dashboard/procedimiento/listado` | `ProcedimientoListComponent` | Procedimiento |
| `/dashboard/procedimiento/creacion` | `ProcedimientoCreateComponent` | Procedimiento |
| `/dashboard/procedimiento/modificacion/:id` | `ProcedimientoUpdateComponent` | Procedimiento |
| `/dashboard/agendamiento/agenda` | `AgendamientoComponent` | Agenda |
| `/dashboard/agendamiento/cita-paciente` | `CitapacienteComponent` | Agenda |
| `/dashboard/agendamiento/cita-hoy` | `CitaComponent` | Agenda hoy |
| `/dashboard/paciente/historiaclinica` | `HistoriaclinicaComponent` | Historia Clínica |
| `/dashboard/paciente/atencion` | `AtencionComponent` | Atención |
| `/dashboard/paciente/cronologia` | `CronologiaComponent` | Cronología |
| `/dashboard/paciente/odontograma/view/:id` | `OdontogramaViewComponent` | Odontograma |
| `/dashboard/paciente/odontograma/modificacion/:id` | `OdontogramaCreateComponent` | Odontograma |
| `/dashboard/paciente/laboratorio` | `PLaboratorioComponent` | Laboratorio |
| `/dashboard/paciente/radiografia` | `PRadiografiaComponent` | Radiografía |
| `/dashboard/paciente/print/ordenradiografica/:orden` | `PrintOrdenRadiografiaComponent` | Prints |
| `/dashboard/paciente/print/ordenlaboratorio/:orden` | `PrintOrdenLaboratorioComponent` | Prints |
| `/dashboard/paciente/print/receta/:receta` | `PrintRecetaComponent` | Prints |
| `/dashboard/paciente/print/odontograma/:odontograma` | `PrintOdontogramaComponent` | Prints |
| `/dashboard/paciente/print/plantratamiento/:id` | `PrintPlanTratamientoComponent` | Prints |
| `/dashboard/inventario/myinventario/*` | MyInventario CRUD | Inventario |
| `/dashboard/inventario/mykardex/*` | MyKardex CRUD | Inventario |
| `/dashboard/patrimonio/mypatrimonio/*` | MyPatrimonio CRUD | Patrimonio |

---

## Frontend 5: landingpage (Angular 20)

| Ruta | Componente | Módulo |
|---|---|---|
| `/home` | `HomeComponent` | Inicio |
| `/encuesta/kids` | `EncuestakidsComponent` | Encuesta Niños |
| `/encuesta/simple` | `EncuestaComponent` | Encuesta Simple |
| `/encuesta/compleja` | `EncuestaComplejaComponent` | Encuesta Compleja |
| `/incidencia/queja` | `QuejaComponent` | Queja |
| `/incidencia/reclamo` | `ReclamoComponent` | Reclamo |
| `/incidencia/sugerencia` | `SugerenciaComponent` | Sugerencia |
| `/paciente/cita/:id` | `TicketComponent` | Ticket de cita |
| `/paciente/postergacion/:id` | `PostergacionComponent` | Postergación |
| `/paciente/receta/:id` | `RecetaViewComponent` | Receta |
| `/campania/all` | `CampaniaAllComponent` | Todas las campañas |
| `/campania/activa/:id` | `CampaniaActiveComponent` | Campaña activa |
| `/campania/pasada/:id` | `CampaniaInactivaComponent` | Campaña pasada |
| `/campania/futura/:id` | `CampaniaFutureComponent` | Campaña futura |

---

## Resumen de rutas por frontend

| Frontend | Rutas públicas | Rutas protegidas | API Routes | Total |
|---|---|---|---|---|
| **dashboard** | 1 | 15 | 0 | 16 |
| **paginaweb** | 17 | 0 | 3 | 20 |
| **administrador** | 1 | ~100+ | 0 | ~100+ |
| **odontologo** | 0 | ~40+ | 0 | ~40+ |
| **landingpage** | 14 | 0 | 0 | 14 |
| **TOTAL** | ~33 | ~155+ | 3 | ~190+ |
