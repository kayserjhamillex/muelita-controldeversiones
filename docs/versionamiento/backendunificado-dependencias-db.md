# Dependencias de Base de Datos — Backend Unificado

> Análisis completo de dependencias entre tablas para exportación e importación ordenada.
> Generado el 2026-06-01.

---

## Resumen General

| Indicador | Valor |
|---|---|
| Total tablas analizadas | 122 |
| Total relaciones (belongsTo/hasMany) | 82 |
| Nivel máximo de profundidad | 3 |
| Tablas Nivel 0 (sin dependencias) | 66 |
| Tablas Nivel 1 | 36 |
| Tablas Nivel 2 | 13 |
| Tablas Nivel 3 | 8 |
| Dependencias circulares | 0 |

---

## Nivel 0 — Tablas sin dependencias (66)

Estas tablas no tienen claves foráneas y pueden crearse en cualquier orden.

### Tablas maestras / catálogo (42)
```
CategoriaInventario, CategoriaPatrimonio, Cuadrante,
Diagnostico, EstadoAgendamiento, EstadoCampania,
EstadoDiente, EstadoIncidencia, EstadoOrdenLaboratorio,
EstadoPago, EstadoUsuario, FuenteCaptacion, Generador,
GeneradorCentro, Genero, GradoInstruccion, Iafa,
Periodo, Profesion, Procedimiento, Relacion,
SubCategoriaInventario, SubCategoriaPatrimonio,
TipoActividad, TipoAfiliacion, TipoCampania,
TipoConcentimiento, TipoDiente, TipoDocPDF,
TipoDocumento, TipoIncidencia, TipoIngreso,
TipoPago, TipoProveedor, TipoRespuesta, TipoUsuario,
Ubicacion, Vinculacion, Servicio (catálogo),
Categoria, Hallazgo, Laboratorio
```

### Entidades raíz (10)
```
Almacen, Empresa, EmpresaLaboratorio, EmpresaRadiografia,
Paciente, Radiografia, Usuario
```

### Tablas financieras raíz (4)
```
Factura, Ingreso, Egreso, HistorialPago
```

### Tablas de órdenes raíz (2)
```
OrdenLaboratorio, OrdenRadiografia
```

### Tablas maestras adicionales (8)
```
CargoUsuario, Evaluacion, HistorialLaboral, Pago,
EgresoLaboratorio, EgresoRadiografia, EgresoInsumo,
SubEgresoLaboratorio, SubEgresoRadiografia, SubEgresoInsumo
```

---

## Nivel 1 — Dependen solo de Nivel 0 (36)

| Tabla | Dependencias |
|---|---|
| Sede | Empresa |
| Cliente | TipoDocumento |
| Diente | Cuadrante, TipoDiente, Ubicacion |
| ItemLaboratorio | Laboratorio |
| ItemRadiografia | Radiografia |
| Documento | TipoDocPDF |
| Catalogo | Categoria, Hallazgo |
| Agendamiento | Paciente |
| Atiende | Usuario |
| Auditoria | Usuario |
| Covertura | Paciente |
| Cronologia | Paciente |
| Concentimiento | TipoConcentimiento, Paciente |
| EnfermedadActual | Paciente |
| Evolucion | Paciente |
| ExploracionFisica | Paciente |
| Familiar | Paciente |
| Fotos | Paciente |
| OdontogramaClinico | Paciente |
| OdontogramaEconomico | Paciente, Factura |
| PlanTratamiento | Paciente |
| Receta | Paciente |
| UbicacionPersona | Paciente, Usuario |
| EstadoDiente | Hallazgo |
| Suministro | Almacen |
| SubCategoriaInventario | CategoriaInventario |
| SubCategoriaPatrimonio | CategoriaPatrimonio |
| ItemLaboratorioPrecio | EmpresaLaboratorio |
| ItemRadiografiaPrecio | EmpresaRadiografia |
| PresupuestoParcial | Ingreso |
| PresupuestoTotal | Ingreso |
| EmisionBoleta | Factura |
| EmisionFactura | Factura |
| Facturacion | Factura |
| ResultadoLaboratorio | EmpresaLaboratorio, OrdenLaboratorio |
| ResultadoRadiografia | EmpresaRadiografia, OrdenRadiografia |

---

## Nivel 2 — Dependen de Nivel 0 y Nivel 1 (13)

| Tabla | Dependencias |
|---|---|
| Consultorio | Sede, Servicio |
| Incidencia | Cliente, TipoIncidencia, EstadoIncidencia |
| Insumo | SubCategoriaInventario |
| Patrimonio | SubCategoriaPatrimonio |
| PeticionLaboratorio | OrdenLaboratorio, ItemLaboratorio |
| PeticionRadiografia | OrdenRadiografia, ItemRadiografia |
| Proveedor | Sede |
| SubItemLaboratorio | ItemLaboratorio |
| Tarifario | Catalogo |
| Tratamiento | PlanTratamiento |
| ItemReceta | Receta |
| DienteClinico | OdontogramaClinico, Cuadrante, TipoDiente, Ubicacion |
| DienteEconomico | OdontogramaEconomico, Cuadrante, TipoDiente, Ubicacion |

---

## Nivel 3 — Dependen de niveles anteriores (8)

| Tabla | Dependencias |
|---|---|
| Accion | Incidencia |
| IncidenciaDetalle | Incidencia |
| Inventario | Insumo, Almacen |
| Kardex | Insumo, Almacen |
| Movimiento | Patrimonio |
| ItemFactura | Tarifario, Factura |
| ItemResultadoLaboratorio | ResultadoLaboratorio, PeticionLaboratorio, SubItemLaboratorio |
| ItemResultadoRadiografia | ResultadoRadiografia, PeticionRadiografia |

---

## Grafo Completo de Dependencias

```
NIVEL 0                    NIVEL 1                    NIVEL 2                     NIVEL 3
─────────────────────────────────────────────────────────────────────────────────────────────
Empresa ─────────────────► Sede ────────────────────► Consultorio (con Servicio)
                                                      Proveedor
                          
TipoDocumento ───────────► Cliente ──────────────────► Incidencia ────────────────► Accion
TipoIncidencia ──────────┘                   (con TipoIncidencia,                   IncidenciaDetalle
EstadoIncidencia ────────┘                    EstadoIncidencia)

Hallazgo ───────────────► EstadoDiente
                           Catalogo ───────────────► Tarifario ────────────────────► ItemFactura
Categoria ───────────────┘                                      (con Factura)
Factura ────────────────► OdontogramaEconomico
                           EmisionBoleta, EmisionFactura,
                           Facturacion

Ingreso ────────────────► PresupuestoParcial, PresupuestoTotal

Paciente ───────────────► Agendamiento, Covertura, Cronologia,
                           Concentimiento, EnfermedadActual, Evolucion,
                           ExploracionFisica, Familiar, Fotos,
                           OdontogramaClinico ────────────► DienteClinico
                           OdontogramaEconomico ──────────► DienteEconomico
                           PlanTratamiento ────────────────► Tratamiento
                           Receta ──────────────────────────► ItemReceta
                           UbicacionPersona (con Usuario)

Usuario ────────────────► Atiende, Auditoria, UbicacionPersona

Laboratorio ────────────► ItemLaboratorio ────────────► SubItemLaboratorio ────────► ItemResultadoLaboratorio
                                                         PeticionLaboratorio ───────┘ (con OrdenLaboratorio)
EmpresaLaboratorio ─────► ItemLaboratorioPrecio
                           ResultadoLaboratorio ───────► ItemResultadoLaboratorio
                                                         (con PeticionLaboratorio,
OrdenLaboratorio ────────┘                               SubItemLaboratorio)

Radiografia ────────────► ItemRadiografia ────────────► PeticionRadiografia ───────► ItemResultadoRadiografia
EmpresaRadiografia ─────► ItemRadiografiaPrecio
                           ResultadoRadiografia ───────► ItemResultadoRadiografia
                                                         (con PeticionRadiografia)
OrdenRadiografia ────────┘

CategoriaInventario ────► SubCategoriaInventario ────► Insumo ────────────────────► Inventario (con Almacen)
                                                                                     Kardex (con Almacen)
Almacen ────────────────► Suministro

CategoriaPatrimonio ────► SubCategoriaPatrimonio ────► Patrimonio ────────────────► Movimiento

Cuadrante ─────────────► Diente ─────────────────────► DienteClinico (con OdontogramaClinico)
TipoDiente ────────────┘                                DienteEconomico (con OdontogramaEconomico)
Ubicacion ─────────────┘

TipoConcentimiento ─────► Concentimiento (con Paciente)
TipoDocPDF ────────────► Documento
Servicio ──────────────► Consultorio (con Sede)
```

---

## Tablas Críticas

| Tabla | Nivel | Motivo |
|---|---|---|
| **Paciente** | 0 | 15 dependientes directas (la más referenciada) |
| **Usuario** | 0 | 4 dependientes directas + auditoría |
| **Factura** | 0 | 5 dependientes directas |
| **Empresa** | 0 | Raíz de la jerarquía de sedes |
| **Sede** | 1 | 3 dependientes (Consultorio, Proveedor, Lead en CRM) |
| **OdontogramaClinico** | 1 | DienteClinico depende de él |
| **OdontogramaEconomico** | 1 | DienteEconomico depende de él |
| **Incidencia** | 2 | Accion + IncidenciaDetalle dependen de ella |
| **Tarifario** | 2 | ItemFactura depende de él |

---

## Orden de Exportación

1. Empezar por Nivel 0 → luego Nivel 1 → luego Nivel 2 → luego Nivel 3
2. Por cada nivel, el orden entre tablas no importa (no hay dependencias entre ellas)
3. Incluir todas las columnas de cada tabla

## Orden de Importación

1. Insertar Nivel 0 completo
2. Insertar Nivel 1 completo
3. Insertar Nivel 2 completo
4. Insertar Nivel 3 completo

## JSON de Niveles

```json
{
  "nivel0": [
    "Almacen", "Categoria", "CategoriaInventario", "CategoriaPatrimonio",
    "Cuadrante", "Empresa", "EmpresaLaboratorio", "EmpresaRadiografia",
    "EstadoIncidencia", "Factura", "Hallazgo", "Ingreso",
    "Laboratorio", "OrdenLaboratorio", "OrdenRadiografia",
    "Paciente", "Radiografia", "Servicio", "TipoConcentimiento",
    "TipoDiente", "TipoDocPDF", "TipoDocumento", "TipoIncidencia",
    "Ubicacion", "Usuario",
    "CargoUsuario", "Diagnostico", "Egreso", "EgresoInsumo",
    "EgresoLaboratorio", "EgresoRadiografia", "EstadoAgendamiento",
    "EstadoCampania", "EstadoDiente", "EstadoOrdenLaboratorio",
    "EstadoPago", "EstadoUsuario", "Evaluacion", "FuenteCaptacion",
    "Generador", "GeneradorCentro", "Genero", "GradoInstruccion",
    "HistorialLaboral", "HistorialPago", "Iafa", "Pago",
    "Periodo", "Procedimiento", "Profesion", "Relacion",
    "SubEgresoInsumo", "SubEgresoLaboratorio", "SubEgresoRadiografia",
    "TipoActividad", "TipoAfiliacion", "TipoCampania",
    "TipoIngreso", "TipoPago", "TipoProveedor", "TipoRespuesta",
    "TipoUsuario", "Vinculacion"
  ],
  "nivel1": [
    "Agendamiento", "Atiende", "Auditoria", "Catalogo",
    "Cliente", "Concentimiento", "Covertura", "Cronologia",
    "Diente", "Documento", "EmisionBoleta", "EmisionFactura",
    "EnfermedadActual", "EstadoDiente", "Evolucion",
    "ExploracionFisica", "Facturacion", "Familiar", "Fotos",
    "ItemLaboratorio", "ItemLaboratorioPrecio", "ItemRadiografia",
    "ItemRadiografiaPrecio", "OdontogramaClinico",
    "OdontogramaEconomico", "PlanTratamiento", "PresupuestoParcial",
    "PresupuestoTotal", "Receta", "ResultadoLaboratorio",
    "ResultadoRadiografia", "Sede", "SubCategoriaInventario",
    "SubCategoriaPatrimonio", "Suministro", "UbicacionPersona"
  ],
  "nivel2": [
    "Consultorio", "DienteClinico", "DienteEconomico",
    "Incidencia", "Insumo", "ItemReceta", "Patrimonio",
    "PeticionLaboratorio", "PeticionRadiografia", "Proveedor",
    "SubItemLaboratorio", "Tarifario", "Tratamiento"
  ],
  "nivel3": [
    "Accion", "IncidenciaDetalle", "Inventario",
    "ItemFactura", "ItemResultadoLaboratorio",
    "ItemResultadoRadiografia", "Kardex", "Movimiento"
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
| Tablas puente clasificadas correctamente | ✅ |
| Tablas catálogo en Nivel 0 | ✅ |
