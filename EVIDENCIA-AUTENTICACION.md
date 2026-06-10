# Evidencia de Implementacion - Autenticacion

## Fecha: 2026-03-15
## Rama: feature/autenticacion
## Dependencia: feature/gestion-usuarios (mergeada a main)

---

## 1. BACKEND - Archivos de Autenticacion Agregados

### 1.1 Controlador
- `controllers/autenticacion.controller.js` - 6 metodos:
  - `loginNroDocumento` - Login por numero de documento
  - `logincorreo` - Login por correo electronico
  - `logincelular` - Login por numero de celular
  - `verificarCodigo` - Verificacion de codigo de recuperacion
  - `updatePassword` - Actualizar contrasena con verificacion
  - `resetPassword` - Resetear contrasena

### 1.2 Rutas
- `routes/autenticacion.routes.js` - 6 endpoints:
  - `POST /pilar/auth/loginnrdocumento` - Login por documento (con rate limit + validacion)
  - `POST /pilar/auth/loginemail` - Login por email (con rate limit + validacion email)
  - `POST /pilar/auth/logincelu` - Login por celular (con rate limit + validacion)
  - `POST /pilar/auth/verificar-codigo` - Verificar codigo (con JWT)
  - `PUT /pilar/auth/update-password/:id` - Cambiar contrasena (con JWT)
  - `PUT /pilar/auth/reset-password/:id` - Resetear contrasena (con JWT)

### 1.3 Middleware
- `middlewares/rateLimit.middleware.js` - Limitador de intentos de login (60 intentos / 15 min)

### 1.4 Actualizaciones
- `routes/index.js` - Agregado montaje de ruta `/pilar/auth`

---

## 2. FRONTEND ANGULAR - Componentes de Autenticacion (ya copiados en feature/gestion-usuarios)

### 2.1 Paginas de Autenticacion
- `auth/auth.component.*` - Layout de autenticacion (split-screen)
- `auth/login/login.component.*` - Formulario de login (3 metodos: doc, email, celular)
- `auth/recover/recover.component.*` - Recuperacion de contrasena (envio de codigo)
- `auth/password/password.component.*` - Reset de contrasena con codigo de verificacion

### 2.2 Servicios de Autenticacion
- `services/auth.service.ts` - API de autenticacion (login, verificar codigo, reset password)
- `services/authentication.service.ts` - Gestion de sesion (BehaviorSubject, localStorage)
- `services/auth.guard.ts` - Guardia de rutas (CanActivate, validacion de roles)

### 2.3 Rutas de Autenticacion
```
/auth                    -> AuthComponent (layout)
/auth/login              -> LoginComponent
/auth/recover            -> RecoverComponent
/auth/password/:id       -> PasswordComponent
```

---

## 3. FRONTEND NEXT.JS (DASHBOARD) - Componentes de Autenticacion CRM

### 3.1 Pagina de Login
- `src/app/login/page.tsx` - Login completo con 4 pasos:
  1. Login con email/password (`POST /admin/login`)
  2. Forgot password (`POST /admin/forgot-password`)
  3. Verify 6-digit code (`POST /admin/verify-code`)
  4. Reset password (`POST /admin/reset-password`)

### 3.2 Hook de Autenticacion
- `src/hooks/useAuth.ts` - Estado de usuario, logout, auto-redirect a /login

### 3.3 API Client
- `src/lib/api.ts` - Instancia Axios con interceptores:
  - Request: adjunta Bearer token desde localStorage
  - Response: en 401, remueve token y redirige a /login

### 3.4 Middleware de Proteccion de Rutas
- `src/middleware.ts` - Next.js middleware:
  - Lee cookie `crm_token`
  - Si path es `/login` y hay token, redirige a `/`
  - Para otras rutas, si no hay token, redirige a `/login`

### 3.5 Componentes de Layout
- `src/components/Navbar.tsx` - Muestra info del usuario + boton logout
- `src/components/Sidebar.tsx` - Navegacion lateral
- `src/app/(dashboard)/layout.tsx` - Layout con useAuth hook
- `src/app/layout.tsx` - Root layout con ThemeProvider

---

## 4. ENDPOINTS DE AUTENTICACION

### 4.1 Backend Unificado (Angular frontends)
```
POST /pilar/auth/loginnrdocumento    - Login por documento
POST /pilar/auth/loginemail          - Login por email
POST /pilar/auth/logincelu           - Login por celular
POST /pilar/auth/verificar-codigo    - Verificar codigo (JWT requerido)
PUT  /pilar/auth/update-password/:id - Cambiar contrasena (JWT requerido)
PUT  /pilar/auth/reset-password/:id  - Resetear contrasena (JWT requerido)
```

### 4.2 Backend CRM (Dashboard Next.js)
```
POST /api/admin/login                - Login con email/password
POST /api/admin/forgot-password      - Solicitar codigo de recuperacion
POST /api/admin/verify-code          - Verificar codigo de 6 digitos
POST /api/admin/reset-password       - Resetear contrasena con codigo
GET  /api/admin/me                   - Obtener usuario autenticado
```

---

## 5. SEGURIDAD IMPLEMENTADA

### 5.1 Backend
- Hash de contrasenas con bcrypt (10 salt rounds)
- Tokens JWT con expiracion de 7 dias
- Payload JWT: `{ id, correo, tipoUsuarioId }`
- Rate limiting: 60 intentos de login por IP cada 15 minutos
- Rate limiting global: 200 peticiones por IP cada 15 minutos
- Validacion de entrada con express-validator
- Helmet para headers de seguridad HTTP
- CORS configurado para origenes especificos

### 5.2 Frontend Angular
- Token almacenado en localStorage (`TokenMuelita`)
- Usuario almacenado en localStorage (`Muelita 🦷`)
- AuthGuard con validacion de roles por ruta
- Owner bypass (id === 2 tiene acceso total)
- Headers Bearer inyectados manualmente por servicio

### 5.3 Frontend Next.js (Dashboard)
- Token almacenado en localStorage (`crm_token`) y cookie (`crm_token`)
- Middleware de Next.js para proteccion server-side
- Hook useAuth para validacion client-side
- Interceptor Axios para 401 auto-redirect
- Defense in depth: 3 capas de proteccion

---

## 6. FLUJO DE AUTENTICACION

### 6.1 Login (Angular)
1. Usuario ingresa documento/email/celular + contrasena
2. Frontend llama a `POST /pilar/auth/login{metodo}`
3. Backend busca usuario, compara contrasena con bcrypt
4. Backend genera JWT con payload `{ id, correo, tipoUsuarioId }`
5. Frontend almacena token + usuario en localStorage
6. Frontend crea registro de auditoria
7. Redireccion a `/dashboard`

### 6.2 Recuperacion de Contrasena (Angular)
1. Usuario ingresa correo en `/auth/recover`
2. Frontend busca usuario por email
3. Genera codigo aleatorio de 10 caracteres
4. Envia codigo por email
5. Redireccion a `/auth/password/:id`
6. Usuario ingresa codigo + nueva contrasena
7. Backend verifica codigo y actualiza contrasena

### 6.3 Login (Dashboard Next.js)
1. Usuario ingresa email + password en `/login`
2. Frontend llama a `POST /api/admin/login` (backendcrm)
3. Backend CRM delega a backendunificado
4. Backend CRM genera token propio con `tokenUnificado` embebido
5. Frontend almacena token en localStorage + cookie
6. Middleware de Next.js valida cookie en cada request
7. Hook useAuth obtiene perfil desde `GET /api/admin/me`

---

## 7. DEPENDENCIA ENTRE PROCESOS

La autenticacion depende directamente de la gestion de usuarios:
- Utiliza el modelo `Usuario` copiado en feature/gestion-usuarios
- Los endpoints de login buscan usuarios en la tabla `Usuarios`
- El hash de contrasenas usa el mismo `SALT_ROUNDS = 10`
- Los tipos de usuario (`TipoUsuario`) determinan los roles
- Los estados de usuario (`EstadoUsuario`) controlan el acceso
- No se duplicaron entidades ni modelos

---

## 8. ORIGEN DE LOS ARCHIVOS

- **Backend auth**: Copiado de `backend/backendunificado/`
- **Frontend Angular auth**: Copiado de `frontend/front-clinic-imagen-administrador/`
- **Frontend Dashboard auth**: Copiado de `frontend/dashboard/`

No se crearon archivos ficticios ni placeholders.

---

**Estado**: Completado
**Commits**: Pendiente
**Pull Request**: Pendiente
