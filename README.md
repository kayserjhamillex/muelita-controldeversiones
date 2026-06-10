# Proyecto Versionado - Clinica Dental Imagen

## Descripcion

Repositorio versionado para los procesos de:
- Gestion de Usuarios
- Autenticacion

## Estructura

```
proyecto_versionado/
├── backend/
│   └── backendunificado/    # Replica del backend principal (Node.js + Express + Sequelize)
└── frontend/
    └── front-admin/         # Replica del frontend administrador (Angular)
```

## Arquitectura

### Backend
- **Technology**: Node.js + Express + Sequelize + PostgreSQL
- **Auth**: JWT (jsonwebtoken) + bcryptjs
- **Patron**: MVC (sin capa de servicios dedicada)

### Frontend
- **Technology**: Angular 20 (standalone components)
- **Auth**: localStorage + AuthGuard (CanActivate)
- **Patron**: Standalone components con lazy loading

## Procesos Implementados

### 1. Gestion de Usuarios
- CRUD completo de usuarios
- Busqueda y filtrado
- Tipos de usuario, estados, cargos
- Perfil de usuario

### 2. Autenticacion
- Login (3 metodos: email, celular, documento)
- JWT con expiracion de 7 dias
- Recuperacion de contrasena
- Verificacion de codigo
- Rate limiting
- Proteccion de rutas

## Ramas

- `main` - Version estable
- `feature/gestion-usuarios` - Proceso de gestion de usuarios
- `feature/autenticacion` - Proceso de autenticacion
