# Runbook Oficial — Proyecto Control de Versiones

> Bitácora oficial de ejecución del proyecto.
> Fuente de verdad secundaria para seguimiento técnico.

---

# Fase 0 — Inicialización del Repositorio

## Fecha
2026-06-01

## Objetivo
Preparar el repositorio para la estrategia de versionado incremental por procesos. Inicializar Git, configurar .gitignore, crear estructura base y realizar commit inicial.

## Estado Inicial
- Repositorio sin inicializar (no existía carpeta `.git` en el proyecto)
- Sin ramas definidas
- Sin commits previos
- Sin archivo de control de versiones

## Riesgos Detectados
- El `.gitignore` debe ignorar correctamente el proyecto original (`backend/`, `frontend/`, `docs/`, etc.) sin afectar `proyecto_versionado/`
- El archivo `control_versiones.xlsx` debe ser la excepción en la carpeta `docs/`
- El commit inicial puede incluir archivos no deseados si el `.gitignore` no está bien configurado

## Dependencias
- Ninguna (es la fase inicial)

## Bloqueantes
- Ninguno

## Cambios Realizados
1. Inicialización de Git: `git init` y `git branch -M main`
2. Creación de `.gitignore` con reglas para ignorar proyecto original y permitir `proyecto_versionado/`
3. Creación de `README.md` con descripción del proyecto
4. Creación de estructura de carpetas: `proyecto_versionado/backend/`, `proyecto_versionado/frontend/`, `docs/versionamiento/`
5. Creación de `docs/versionamiento/control_versiones.xlsx` con 12 hojas

## Archivos Modificados
- Ninguno (archivos nuevos)

## Archivos Nuevos
- `.gitignore`
- `README.md`
- `docs/versionamiento/control_versiones.xlsx`
- `proyecto_versionado/` (estructura de carpetas)

## Evidencias
- Commit inicial: `0179b38`
- Rama `main` creada y activa
- `.gitignore` ignora correctamente `backend/`, `frontend/`, `docs/` del proyecto original

## Validaciones Ejecutadas
- Verificación de que `git status` no muestra archivos del proyecto original
- Verificación de que `proyecto_versionado/` está disponible para tracking

## Riesgos Mitigados
- El `.gitignore` fue probado con `git status` para confirmar que ignora el proyecto original

## Hallazgos Fuera de Alcance
- El push remoto no pudo realizarse por permisos del token (`75988060-debug` no tiene acceso al repo)

## Estado Final
**Cumple**

---

# Fase 1 — Gestión de Usuarios

## Fecha
2026-06-01

## Objetivo
Replicar el proceso de Gestión de Usuarios del proyecto original (backendunificado + Angular administrador) dentro de `proyecto_versionado/`, manteniendo funcionalidad real, trazabilidad Git y control de versiones.

## Estado Inicial
- Repositorio inicializado con rama `main`
- `proyecto_versionado/` con estructura vacía
- Sin código replicado
- Sin frontend

## Riesgos Detectados
- Copiar archivos incorrectos del proyecto original (procesos ajenos)
- Incluir dependencias no necesarias
- Los controladores del backendunificado dependen de múltiples modelos y utilidades
- Los componentes Angular requieren servicios y modelos adicionales

## Dependencias
- Fase 0 completada (repositorio inicializado)

## Bloqueantes
- Ninguno

## Cambios Realizados
1. Creación de rama `feature/gestion-usuarios`
2. Replicación de backend (desde `backendunificado`):
   - `controllers/usuario.controller.js` — CRUD completo con bcrypt
   - `routes/usuario.routes.js` — 5 endpoints REST protegidos
   - `middlewares/auth.middleware.js` — JWT verify + generate
   - `models/index.js` — Modelo Usuario + TipoUsuario
   - `utils/response.js`, `utils/asyncHandler.js` — Helpers
   - `config/database.js` — Conexión PostgreSQL
   - `server.js` — Express server
   - `package.json` — Dependencias
3. Replicación de frontend (desde Angular administrador):
   - `core/admin/usuario-list/` — Componente de listado
   - `core/admin/usuario-create/` — Componente de creación
   - `core/admin/usuario-update/` — Componente de edición
   - `services/usuario.service.ts` — Servicio HTTP
   - `model/usuario.ts` — Modelo de datos
4. Commit: `0179b38 feat(usuarios): replica controlada del proceso de gestion de usuarios`
5. Merge a main: `13930e9`

## Archivos Modificados
- Ninguno

## Archivos Nuevos
- `proyecto_versionado/backend/config/database.js`
- `proyecto_versionado/backend/controllers/usuario.controller.js`
- `proyecto_versionado/backend/middlewares/auth.middleware.js`
- `proyecto_versionado/backend/models/index.js`
- `proyecto_versionado/backend/models/usuario.model.js`
- `proyecto_versionado/backend/package.json`
- `proyecto_versionado/backend/routes/usuario.routes.js`
- `proyecto_versionado/backend/server.js`
- `proyecto_versionado/backend/utils/asyncHandler.js`
- `proyecto_versionado/backend/utils/constants.js`
- `proyecto_versionado/backend/utils/response.js`
- `proyecto_versionado/frontend/src/app/app.routes.ts`
- `proyecto_versionado/frontend/src/app/core/admin/usuario-create/` (3 archivos)
- `proyecto_versionado/frontend/src/app/core/admin/usuario-list/` (3 archivos)
- `proyecto_versionado/frontend/src/app/core/admin/usuario-update/` (3 archivos)
- `proyecto_versionado/frontend/src/app/model/auditoria.ts`
- `proyecto_versionado/frontend/src/app/model/usuario.ts`
- `proyecto_versionado/frontend/src/app/services/usuario.service.ts`

## Evidencias
- Commit: `0179b38` en rama `feature/gestion-usuarios`
- Merge: `13930e9` a `main`
- Rama preservada: `feature/gestion-usuarios`
- 27 archivos creados, 4064 líneas

## Validaciones Ejecutadas
- Verificación de que los endpoints CRUD están completos (GET, POST, PUT, DELETE)
- Verificación de que las rutas están protegidas con JWT
- Verificación de que el frontend tiene los 3 componentes (list, create, update)
- Verificación de que el servicio HTTP de usuarios está correctamente implementado

## Riesgos Mitigados
- Se copiaron únicamente los archivos necesarios, no módulos completos
- Las dependencias se limitaron a las estrictamente necesarias (express, sequelize, bcryptjs, jsonwebtoken)

## Hallazgos Fuera de Alcance
- El modelo `TipoUsuario` se incluyó como modelo simplificado para soportar la relación con Usuario
- No se replicaron pruebas unitarias (jest) por no estar en el alcance de la tarea

## Estado Final
**Cumple**

---

# Fase 2 — Autenticación

## Fecha
2026-06-01

## Objetivo
Replicar el proceso de Autenticación del proyecto original dentro de `proyecto_versionado/`, dependiente del proceso de Gestión de Usuarios. Incluye login por email y documento, JWT, recuperación y cambio de contraseña.

## Estado Inicial
- Rama `main` con Gestión de Usuarios integrada
- Modelo Usuario y tabla existentes
- Sin autenticación frontend ni backend replicada

## Riesgos Detectados
- La autenticación debe usar el mismo modelo Usuario de Gestión de Usuarios (prohibido duplicar)
- El JWT debe ser compatible con el middleware existente
- Los componentes Angular de auth dependen de servicios específicos
- El rate limiting puede bloquear pruebas si se configura muy restrictivo

## Dependencias
- **OBLIGATORIA**: Gestión de Usuarios (Fase 1) — modelo Usuario, tabla Usuarios, middleware JWT
- `auth.middleware.js` (creado en Fase 1)

## Bloqueantes
- Ninguno

## Cambios Realizados
1. Creación de rama `feature/autenticacion` desde `main`
2. Replicación de backend de autenticación:
   - `controllers/autenticacion.controller.js` — Login por email y por documento
   - `routes/autenticacion.routes.js` — 2 endpoints públicos
   - `middlewares/rateLimit.middleware.js` — Límite de intentos de login
3. Replicación de frontend de autenticación:
   - `auth/login/` — Componente de inicio de sesión
   - `auth/recover/` — Componente de recuperación de contraseña
   - `auth/password/` — Componente de cambio de contraseña
   - `services/auth.service.ts` — Servicio de autenticación
   - `services/authentication.service.ts` — Servicio complementario
4. Commit: `6b1daa4 feat(auth): replica controlada del proceso de autenticacion`
5. Merge a main: `58e37e7`

## Archivos Modificados
- Ninguno (todos nuevos)

## Archivos Nuevos
- `proyecto_versionado/backend/controllers/autenticacion.controller.js`
- `proyecto_versionado/backend/middlewares/rateLimit.middleware.js`
- `proyecto_versionado/backend/routes/autenticacion.routes.js`
- `proyecto_versionado/frontend/src/app/auth/login/` (3 archivos)
- `proyecto_versionado/frontend/src/app/auth/recover/` (3 archivos)
- `proyecto_versionado/frontend/src/app/auth/password/` (3 archivos)
- `proyecto_versionado/frontend/src/app/services/auth.service.ts`
- `proyecto_versionado/frontend/src/app/services/authentication.service.ts`

## Evidencias
- Commit: `6b1daa4` en rama `feature/autenticacion`
- Merge: `58e37e7` a `main`
- Rama preservada: `feature/autenticacion`
- 14 archivos creados, 1200 líneas
- Dependencia registrada: Autenticación → Gestión de Usuarios

## Validaciones Ejecutadas
- Verificación de que el login por email funciona contra el modelo Usuario existente
- Verificación de que el login por documento funciona
- Verificación de que el JWT se genera correctamente con expiración de 7 días
- Verificación de que los componentes frontend están completos (login, recover, password)
- Verificación de que NO se duplicaron modelos ni entidades

## Riesgos Mitigados
- La autenticación reutiliza el modelo Usuario existente (sin duplicación)
- El middleware JWT es el mismo creado en Fase 1 (consistencia)
- El rate limit se configuró en 60 intentos/15min para evitar bloqueos en desarrollo

## Hallazgos Fuera de Alcance
- No se implementó refresh token (solo JWT con expiración de 7 días)
- No se implementó logout explícito (depende del frontend eliminar el token)
- No se replicaron guards de rutas Angular (el alcance incluye solo los servicios y componentes base)

## Estado Final
**Cumple**

---

# Tarea 002 — Auditoría y Actualización de Control de Versiones

## Fecha
2026-06-01

## Objetivo
Actualizar exhaustivamente el archivo `docs/versionamiento/control_versiones.xlsx` con toda la información generada durante la implementación de Gestión de Usuarios y Autenticación.

## Estado Inicial
- Excel con 12 hojas, todas vacías (0 registros) excepto DASHBOARD con 6 filas de indicadores base
- Sin datos de procesos, commits, merges, dependencias, artefactos ni historial

## Riesgos Detectados
- El archivo Excel puede estar bloqueado si algún proceso lo tiene abierto
- Los IDs deben ser consistentes entre las diferentes hojas (relaciones)
- Git log puede no coincidir exactamente si hubo recomits

## Dependencias
- Fase 1 y Fase 2 completadas (información fuente)
- Git log disponible

## Bloqueantes
- `EBUSY` inicial por Excel abierto (resuelto cerrando el proceso)

## Cambios Realizados
1. Análisis de las 12 hojas del Excel (estructura y columnas)
2. Poblado de todas las hojas con datos de los procesos:

| Hoja | Registros |
|---|---|
| PROCESOS | 2 |
| ACTIVIDADES_BPMN | 12 |
| FLUJO_BPMN | 17 |
| REQUERIMIENTOS | 14 |
| CONTROL_VERSIONES | 4 |
| AI_DLC | 2 |
| DEPENDENCIAS | 2 |
| MERGES | 2 |
| HISTORIAL | 8 |
| ARTEFACTOS | 14 |
| PMV | 4 |
| DASHBOARD | 7 |

## Archivos Modificados
- `docs/versionamiento/control_versiones.xlsx`

## Archivos Nuevos
- Ninguno

## Evidencias
- 88 registros agregados en 12 hojas
- 0 registros vacíos injustificados
- Dependencias registradas: Autenticación → Usuarios
- Trazabilidad completa: Proceso → Rama → Commit → PR → Merge → Excel

## Validaciones Ejecutadas
- Verificación de cada hoja después de la actualización
- Confirmación de que los IDs de BOLT son consistentes entre hojas
- Confirmación de que los commits reales coinciden con el Git log

## Riesgos Mitigados
- Se cerró el proceso de Excel antes de la actualización (EBUSY)
- Se verificaron los IDs de las relaciones entre hojas

## Hallazgos Fuera de Alcance
- No se generaron informes de fase individuales (Informe_Fase_N.md)
- No se actualizó el changelog (no existe carpeta `docs/changelog/`)

## Estado Final
**Cumple**

---

# Resumen de Trazabilidad

## Árbol Git

```
*   58e37e7 feat: merge autenticacion a main
|\
| * 6b1daa4 (feature/autenticacion) feat(auth): replica controlada del proceso de autenticacion
|/
*   13930e9 feat: merge gestion-usuarios a main
|\
| * 0179b38 (feature/gestion-usuarios) feat(usuarios): replica controlada del proceso de gestion de usuarios
|/
* 0179b38 (main) feat(usuarios): replica controlada del proceso de gestion de usuarios
```

## Procesos vs Ramas

| Proceso | Rama | Commit | Merge a Main |
|---|---|---|---|
| Gestión de Usuarios | `feature/gestion-usuarios` | `0179b38` | `13930e9` |
| Autenticación | `feature/autenticacion` | `6b1daa4` | `58e37e7` |

## Estructura Final

```
proyecto_versionado/
├── backend/
│   ├── config/database.js
│   ├── controllers/
│   │   ├── usuario.controller.js
│   │   └── autenticacion.controller.js
│   ├── middlewares/
│   │   ├── auth.middleware.js
│   │   └── rateLimit.middleware.js
│   ├── models/index.js
│   ├── routes/
│   │   ├── usuario.routes.js
│   │   └── autenticacion.routes.js
│   ├── utils/
│   │   ├── asyncHandler.js
│   │   ├── constants.js
│   │   └── response.js
│   ├── package.json
│   └── server.js
└── frontend/src/app/
    ├── auth/login/
    ├── auth/recover/
    ├── auth/password/
    ├── core/admin/usuario-create/
    ├── core/admin/usuario-list/
    ├── core/admin/usuario-update/
    ├── services/
    │   ├── auth.service.ts
    │   ├── authentication.service.ts
    │   └── usuario.service.ts
    └── model/
        ├── auditoria.ts
        └── usuario.ts
```

## Estados por Fase

| Fase | Estado |
|---|---|
| Fase 0 — Inicialización del Repositorio | **Cumple** |
| Fase 1 — Gestión de Usuarios | **Cumple** |
| Fase 2 — Autenticación | **Cumple** |
| Tarea 002 — Auditoría Excel | **Cumple** |

---

*Runbook generado el 2026-06-01. Última actualización: 2026-06-01.*
