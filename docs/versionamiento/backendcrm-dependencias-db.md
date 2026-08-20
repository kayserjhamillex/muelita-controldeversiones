# Dependencias de Base de Datos — Backend CRM

> Análisis completo de dependencias entre tablas para exportación e importación ordenada.
> Generado el 2026-06-01.

---

## Resumen General

| Indicador | Valor |
|---|---|
| Total tablas analizadas | 14 |
| Total relaciones (belongsTo/hasMany) | 5 |
| Nivel máximo de profundidad | 2 |
| Tablas Nivel 0 (sin dependencias) | 11 |
| Tablas Nivel 1 | 2 |
| Tablas Nivel 2 | 1 |
| Dependencias circulares | 0 |

---

## Nivel 0 — Tablas sin dependencias (11)

| Tabla | Descripción |
|---|---|
| ConfiguracionWeb | Configuración global del sitio web (clave-valor) |
| Sede | Sucursales de la clínica |
| Servicio | Servicios odontológicos ofrecidos |
| Especialidad | Especialidades odontológicas |
| Campania | Campañas promocionales |
| Testimonio | Testimonios de pacientes |
| Convenio | Convenios con EPS/seguros |
| FaqChatbot | Preguntas frecuentes para el chatbot |
| SeoPagina | Metadata SEO por ruta |
| UsuarioAdmin | Usuarios administradores del CMS |
| PasswordReset | Códigos de recuperación de contraseña |

---

## Nivel 1 — Dependen solo de Nivel 0 (2)

| Tabla | Dependencias |
|---|---|
| Especialista | Sede, Especialidad |
| Lead | Servicio, Sede |

---

## Nivel 2 — Dependen de Nivel 1 (1)

| Tabla | Dependencias |
|---|---|
| LeadSeguimiento | Lead |

---

## Grafo Completo

```
NIVEL 0                      NIVEL 1                NIVEL 2
─────────────────────────────────────────────────────────────
Sede ──────────────────────► Especialista (con Especialidad)
Especialidad ──────────────┘
                              Lead (con Servicio)
Servicio ──────────────────┘
Sede ──────────────────────┘
                                                        
Lead ──────────────────────────────────────────► LeadSeguimiento

ConfiguracionWeb, Campania, Testimonio,
Convenio, FaqChatbot, SeoPagina,
UsuarioAdmin, PasswordReset
(Todas Nivel 0, sin dependencias)
```

---

## Tablas Críticas

| Tabla | Nivel | Motivo |
|---|---|---|
| **Sede** | 0 | 2 dependientes (Especialista, Lead) |
| **Servicio** | 0 | 1 dependiente (Lead) |
| **Especialidad** | 0 | 1 dependiente (Especialista) |
| **Lead** | 1 | 1 dependiente (LeadSeguimiento) |

---

## Orden de Exportación

1. Nivel 0 → Nivel 1 → Nivel 2

## Orden de Importación

1. Insertar Nivel 0 (11 tablas, cualquier orden)
2. Insertar Nivel 1 (Especialista, Lead)
3. Insertar Nivel 2 (LeadSeguimiento)

---

## JSON de Niveles

```json
{
  "nivel0": [
    "Campania", "ConfiguracionWeb", "Convenio",
    "Especialidad", "FaqChatbot", "PasswordReset",
    "Sede", "SeoPagina", "Servicio",
    "Testimonio", "UsuarioAdmin"
  ],
  "nivel1": [
    "Especialista", "Lead"
  ],
  "nivel2": [
    "LeadSeguimiento"
  ]
}
```

---

## Validación

| Verificación | Resultado |
|---|---|
| Todas las tablas aparecen exactamente una vez | ✅ |
| Orden permite importación sin violar FKs | ✅ |
| Sin dependencias circulares | ✅ |
| Tablas catálogo en Nivel 0 | ✅ |
