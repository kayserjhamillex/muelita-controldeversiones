import { Routes } from '@angular/router';
import { AuthGuard } from './services/auth.guard';

export const routes: Routes = [
  {
    path: 'auth',
    loadComponent: () => import('./auth/auth.component'),
    children: [
      {
        path: 'login',
        title: 'Iniciar Sesion',
        loadComponent: () => import('./auth/login/login.component'),
      },
      {
        path: 'recover',
        title: 'Recuperar Contraseña',
        loadComponent: () => import('./auth/recover/recover.component'),
      },
      {
        path: 'password/:id',
        title: 'Actualizar Contraseña',
        loadComponent: () => import('./auth/password/password.component'),
      },
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'prefix'
      }
    ]
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./core/core.component'),
    children: [
      {
        path: 'home',
        title: 'Dashboard',
        loadComponent: () => import('./core/home/home.component'),
      },
      {
        path: 'no-autorizado',
        title: 'No Autorizado',
        loadComponent: () => import('./core/noautorizado/noautorizado.component'),
      },
      {
        path: 'profile',
        children: [
          {
            path: 'view',
            title: 'Perfil',
            loadComponent: () => import('./core/profile/profile-view/profile-view.component')
          },
          {
            path: 'edit',
            title: 'Editar Perfil',
            loadComponent: () => import('./core/profile/profile-edit/profile-edit.component')
          }
        ]
      },
      {
        path: 'global',
        canActivate: [AuthGuard],
        data: { roles: [1,2,3] },
        children: [
          {
            path: 'global',
            title: 'Configuracion Global',
            loadComponent: () => import('./core/global/globales/globales.component')
          },
          {
            path: 'interno',
            title: 'Configuracion Interna',
            loadComponent: () => import('./core/global/internos/internos.component')
          },
          {
            path: 'diente',
            title: 'Configuracion Diente',
            loadComponent: () => import('./core/global/diente/diente.component')
          }
        ]
      },
      {
        path: 'generador',
        canActivate: [AuthGuard],
        data: { roles: [1,2,3] },
        loadComponent: () => import('./core/generador/generador')
      },
      {
        path: 'diagnostico',
        canActivate: [AuthGuard],
        data: { roles: [1,2,3] },
        children:[
          {
            path: 'listado',
            title: 'Listado de Diagnosticos',
            loadComponent: () => import('./core/diagnostico/diagnostico-list/diagnostico-list.component')
          },
          {
            path: 'creacion',
            title: 'Creacion de Diagnostico',
            loadComponent: () => import('./core/diagnostico/diagnostico-create/diagnostico-create.component')
          },
          {
            path: 'modificacion/:id',
            title: 'Actualizacion de Diagnostico',
            loadComponent: () => import('./core/diagnostico/diagnostico-update/diagnostico-update.component')
          },
          {
            path: '',
            redirectTo: 'listado',
            pathMatch: 'prefix'
          }
        ]
      },
      {
        path: 'procedimiento',
        canActivate: [AuthGuard],
        data: { roles: [1,2,3] },
        children:[
          {
            path: 'listado',
            title: 'Listado de Procedimientos',
            loadComponent: () => import('./core/procedimiento/procedimiento-list/procedimiento-list.component')
          },
          {
            path: 'creacion',
            title: 'Creacion de Procedimiento',
            loadComponent: () => import('./core/procedimiento/procedimiento-create/procedimiento-create.component')
          },
          {
            path: 'modificacion/:id',
            title: 'Actualizacion de Procedimiento',
            loadComponent: () => import('./core/procedimiento/procedimiento-update/procedimiento-update.component')
          },
          {
            path: '',
            redirectTo: 'listado',
            pathMatch: 'prefix'
          }
        ]
      },
      {
        path: 'radiografia',
        canActivate: [AuthGuard],
        data: { roles: [1,2,3,5,6,8] },
        children:[
          {
            path: 'listado',
            title: 'Listado de Radiografias',
            loadComponent: () => import('./core/radiografia/itemradiografia-list/itemradiografia-list.component')
          },
          {
            path: 'creacion',
            title: 'Creacion de Radiografia',
            loadComponent: () => import('./core/radiografia/itemradiografia-create/itemradiografia-create.component')
          },
          {
            path: 'modificacion/:id',
            title: 'Actualizacion de Radiografia',
            loadComponent: () => import('./core/radiografia/itemradiografia-update/itemradiografia-update.component')
          },
          {
            path: '',
            redirectTo: 'listado',
            pathMatch: 'prefix'
          }
        ]
      },
      {
        path: 'laboratorio',
        canActivate: [AuthGuard],
        data: { roles: [1,2,3,5,6,9] },
        children:[
          {
            path: 'item',
            children: [
              {
                path: 'listado',
                title: 'Listado de Items',
                loadComponent: () => import('./core/laboratorio/itemlaboratorio/itemlaboratorio-list/itemlaboratorio-list.component')
              },
              {
                path: 'creacion',
                title: 'Creacion de Item',
                loadComponent: () => import('./core/laboratorio/itemlaboratorio/itemlaboratorio-create/itemlaboratorio-create.component')
              },
              {
                path: 'modificacion/:id',
                title: 'Actualizacion de Item',
                loadComponent: () => import('./core/laboratorio/itemlaboratorio/itemlaboratorio-update/itemlaboratorio-update.component')
              },
              {
                path: '',
                redirectTo: 'listado',
                pathMatch: 'prefix'
              }
            ]
          },
          {
            path: 'subitem',
            children: [
              {
                path: 'listado',
                title: 'Listado de SubItems',
                loadComponent: () => import('./core/laboratorio/subitemlaboratorio/subitemlaboratorio-list/subitemlaboratorio-list.component')
              },
              {
                path: 'creacion',
                title: 'Creacion de SubItem',
                loadComponent: () => import('./core/laboratorio/subitemlaboratorio/subitemlaboratorio-create/subitemlaboratorio-create.component')
              },
              {
                path: 'modificacion/:id',
                title: 'Actualizacion de SubItem',
                loadComponent: () => import('./core/laboratorio/subitemlaboratorio/subitemlaboratorio-update/subitemlaboratorio-update.component')
              },
              {
                path: '',
                redirectTo: 'listado',
                pathMatch: 'prefix'
              }
            ]
          },
        ]
      },
      {
        path: 'iafa',
        canActivate: [AuthGuard],
        data: { roles: [1,2,3] },
        children:[
          {
            path: 'listado',
            title: 'Listado de IAFAs',
            loadComponent: () => import('./core/iafa/iafa-list/iafa-list.component')
          },
          {
            path: 'creacion',
            title: 'Creacion de IAFA',
            loadComponent: () => import('./core/iafa/iafa-create/iafa-create.component')
          },
          {
            path: 'modificacion/:id',
            title: 'Actualizacion de IAFA',
            loadComponent: () => import('./core/iafa/iafa-update/iafa-update.component')
          },
          {
            path: '',
            redirectTo: 'listado',
            pathMatch: 'prefix'
          }
        ]
      },
      {
        path: 'empresa',
        canActivate: [AuthGuard],
        data: { roles: [1,2,3] },
        children:[
          {
            path: 'listado',
            title: 'Listado de Empresas',
            loadComponent: () => import('./core/empresa/empresa-list/empresa-list.component')
          },
          {
            path: 'creacion',
            title: 'Creacion de Empresa',
            loadComponent: () => import('./core/empresa/empresa-create/empresa-create.component')
          },
          {
            path: 'modificacion/:id',
            title: 'Actualizacion de Empresa',
            loadComponent: () => import('./core/empresa/empresa-update/empresa-update.component')
          },
          {
            path: 'visualizar',
            title: 'Visualizar a la Empresa',
            loadComponent: () => import('./core/empresa/empresa-view/empresa-view.component')
          },
          {
            path: 'edicion',
            title: 'Edicion de Empresa',
            loadComponent: () => import('./core/empresa/empresa-edit/empresa-edit.component')
          },
          {
            path: '',
            redirectTo: 'listado',
            pathMatch: 'prefix'
          }
        ]
      },
      {
        path: 'sede',
        canActivate: [AuthGuard],
        data: { roles: [1,2,3] },
        children:[
          {
            path: 'listado',
            title: 'Listado de Sedes',
            loadComponent: () => import('./core/sede/sede-list/sede-list.component')
          },
          {
            path: 'creacion',
            title: 'Creacion de Sede',
            loadComponent: () => import('./core/sede/sede-create/sede-create.component')
          },
          {
            path: 'modificacion/:id',
            title: 'Actualizacion de Sede',
            loadComponent: () => import('./core/sede/sede-update/sede-update.component')
          },
          {
            path: '',
            redirectTo: 'listado',
            pathMatch: 'prefix'
          }
        ]
      },
      {
        path: 'odontograma',
        canActivate: [AuthGuard],
        data: { roles: [1,2,3] },
        children:[
          {
            path: 'listado',
            title: 'Listado de Estados',
            loadComponent: () => import('./core/odontograma/estadodienteodontograma/estadodienteodontograma-list/estadodienteodontograma-list.component')
          },
          {
            path: 'creacion',
            title: 'Creacion de Estado',
            loadComponent: () => import('./core/odontograma/estadodienteodontograma/estadodienteodontograma-create/estadodienteodontograma-create.component')
          },
          {
            path: 'modificacion/:id',
            title: 'Actualizacion de Estado',
            loadComponent: () => import('./core/odontograma/estadodienteodontograma/estadodienteodontograma-update/estadodienteodontograma-update.component')
          },
          {
            path: '',
            redirectTo: 'listado',
            pathMatch: 'prefix'
          }
        ]
      },
      {
        path: 'consultorio',
        canActivate: [AuthGuard],
        data: { roles: [1,2,3] },
        children:[
          {
            path: 'listado',
            title: 'Listado de Consultorios',
            loadComponent: () => import('./core/consultorio/consultorio-list/consultorio-list.component')
          },
          {
            path: 'creacion',
            title: 'Creacion de Consultorio',
            loadComponent: () => import('./core/consultorio/consultorio-create/consultorio-create.component')
          },
          {
            path: 'modificacion/:id',
            title: 'Actualizacion de Consultorio',
            loadComponent: () => import('./core/consultorio/consultorio-update/consultorio-update.component')
          },
          {
            path: '',
            redirectTo: 'listado',
            pathMatch: 'prefix'
          }
        ]
      },
      {
        path: 'usuario',
        canActivate: [AuthGuard],
        data: { roles: [1,2,3] },
        children:[
          {
            path: 'listado',
            title: 'Listado de Usuarios',
            loadComponent: () => import('./core/admin/usuario-list/usuario-list.component')
          },
          {
            path: 'creacion',
            title: 'Creacion de Usuario',
            loadComponent: () => import('./core/admin/usuario-create/usuario-create.component')
          },
          {
            path: 'modificacion/:id',
            title: 'Actualizacion de Usuario',
            loadComponent: () => import('./core/admin/usuario-update/usuario-update.component')
          },
          {
            path: 'imprimir',
            title: 'Imprimir lista de Usuarios',
            loadComponent: () => import('./core/admin/usuario-print/usuario-print.component')
          },
          {
            path: '',
            redirectTo: 'listado',
            pathMatch: 'prefix'
          }
        ]
      },
      {
        path: 'paciente',
        canActivate: [AuthGuard],
        data: { roles: [1,2,3,4,5] },
        children:[
          {
            path: 'listado',
            title: 'Listado de Pacientes',
            loadComponent: () => import('./core/paciente/paciente-list/paciente-list.component')
          },
          {
            path: 'creacion',
            title: 'Creacion de Paciente',
            loadComponent: () => import('./core/paciente/paciente-create/paciente-create.component')
          },
          {
            path: 'modificacion/:id',
            title: 'Actualizacion de Paciente',
            loadComponent: () => import('./core/paciente/paciente-update/paciente-update.component')
          },
          {
            path: 'imprimir',
            title: 'Imprimir lista de Paciente',
            loadComponent: () => import('./core/paciente/paciente-print/paciente-print.component')
          },
          {
            path: '',
            redirectTo: 'listado',
            pathMatch: 'prefix'
          }
        ]
      },
      {
        path: 'agendamiento',
        canActivate: [AuthGuard],
        data: { roles: [1,2,3,4] },
        children:[
          {
            path: 'agenda',
            title: 'Agenda de Citas',
            loadComponent: () => import('./core/agendamiento/agendamiento/agendamiento.component')
          },
          {
            path: 'cita',
            title: 'Citas por Paciente',
            loadComponent: () => import('./core/agendamiento/cita/cita.component')
          }
        ]
      },
      {
        path: 'patrimonio',
        canActivate: [AuthGuard],
        data: { roles: [1,2,3,4,5,7] },
        children:[
          {
            path: 'patrimonio',
            children: [
              {
                path: 'listado',
                title: 'Listado de Patrimonios',
                loadComponent: () => import('./core/patrimonio/patrimonio/patrimonio-list/patrimonio-list.component')
              },
              {
                path: 'creacion',
                title: 'Creacion de Patrimonio',
                loadComponent: () => import('./core/patrimonio/patrimonio/patrimonio-create/patrimonio-create.component')
              },
              {
                path: 'modificacion/:id',
                title: 'Actualizacion de Patrimonio',
                loadComponent: () => import('./core/patrimonio/patrimonio/patrimonio-update/patrimonio-update.component')
              },
              {
                path: '',
                redirectTo: 'listado',
                pathMatch: 'prefix'
              }
            ]
          },
          {
            path: 'movimiento',
            children: [
              {
                path: 'listado',
                title: 'Listado de Movimientos',
                loadComponent: () => import('./core/patrimonio/movimiento/movimiento-list/movimiento-list.component')
              },
              {
                path: 'creacion',
                title: 'Creacion de Movimiento',
                loadComponent: () => import('./core/patrimonio/movimiento/movimiento-create/movimiento-create.component')
              },
              {
                path: 'modificacion/:id',
                title: 'Actualizacion de Movimiento',
                loadComponent: () => import('./core/patrimonio/movimiento/movimiento-update/movimiento-update.component')
              },
              {
                path: '',
                redirectTo: 'listado',
                pathMatch: 'prefix'
              }
            ]
          },
          {
            path: 'mypatrimonio',
            children: [
              {
                path: 'listado',
                title: 'Listado de mis Patrimonios',
                loadComponent: () => import('./core/patrimonio/mypatrimonio/mypatrimonio-list/mypatrimonio-list')
              },
              {
                path: 'creacion',
                title: 'Creacion de mi Patrimonio',
                loadComponent: () => import('./core/patrimonio/mypatrimonio/mypatrimonio-create/mypatrimonio-create')
              }
            ]
          }
        ]
      },
      {
        path: 'incidencia',
        canActivate: [AuthGuard],
        data: { roles: [1,2,3,4,5,10] },
        children: [
          {
            path: 'incidencia',
            children: [
              {
                path: 'listado',
                title: 'Listado de Incidencias',
                loadComponent: () => import('./core/incidencia/incidencia-list/incidencia-list.component')
              },
              {
                path: 'creacion',
                title: 'Creacion de Incidencia',
                loadComponent: () => import('./core/incidencia/incidencia-create/incidencia-create.component')
              },
              {
                path: 'modificacion/:id',
                title: 'Actualizacion de Incidencia',
                loadComponent: () => import('./core/incidencia/incidencia-update/incidencia-update.component')
              },
              {
                path: '',
                redirectTo: 'listado',
                pathMatch: 'prefix'
              }
            ]
          },
          {
            path: 'accion',
            children: [
              {
                path: 'listado',
                title: 'Listado de Acciones',
                loadComponent: () => import('./core/incidencia/accion/accion-list/accion-list.component')
              },
              {
                path: 'creacion',
                title: 'Creacion de Accion',
                loadComponent: () => import('./core/incidencia/accion/accion-create/accion-create.component')
              },
              {
                path: 'modificacion/:id',
                title: 'Actualizacion de Accion',
                loadComponent: () => import('./core/incidencia/accion/accion-update/accion-update.component')
              },
              {
                path: '',
                redirectTo: 'listado',
                pathMatch: 'prefix'
              }
            ]
          },
        ]
      },
      {
        path: 'inventario',
        canActivate: [AuthGuard],
        data: { roles: [1,2,3,4,5,6,7] },
        children: [
          {
            path: 'almacen',
            canActivate: [AuthGuard],
            data: { roles: [1,2,3,7] },
            children: [
              {
                path: 'listado',
                title: 'Listado de Almacenes',
                loadComponent: () => import('./core/inventario/almacen/almacen-list/almacen-list.component')
              },
              {
                path: 'creacion',
                title: 'Creacion de Almacen',
                loadComponent: () => import('./core/inventario/almacen/almacen-create/almacen-create.component')
              },
              {
                path: 'modificacion/:id',
                title: 'Actualizacion de Almacen',
                loadComponent: () => import('./core/inventario/almacen/almacen-update/almacen-update.component')
              },
              {
                path: '',
                redirectTo: 'listado',
                pathMatch: 'prefix'
              }
            ]
          },
          {
            path: 'insumo',
            canActivate: [AuthGuard],
            data: { roles: [1,2,3,7] },
            children: [
              {
                path: 'listado',
                title: 'Listado de Insumos',
                loadComponent: () => import('./core/inventario/insumo/insumo-list/insumo-list.component')
              },
              {
                path: 'creacion',
                title: 'Creacion de Insumo',
                loadComponent: () => import('./core/inventario/insumo/insumo-create/insumo-create.component')
              },
              {
                path: 'modificacion/:id',
                title: 'Actualizacion de Insumo',
                loadComponent: () => import('./core/inventario/insumo/insumo-update/insumo-update.component')
              },
              {
                path: '',
                redirectTo: 'listado',
                pathMatch: 'prefix'
              }
            ]
          },
          {
            path: 'inventario',
            canActivate: [AuthGuard],
            data: { roles: [1,2,3,7] },
            children: [
              {
                path: 'listado',
                title: 'Listado de Inventarios',
                loadComponent: () => import('./core/inventario/invetario/inventario-list/inventario-list.component')
              },
              {
                path: 'creacion',
                title: 'Creacion de Inventario',
                loadComponent: () => import('./core/inventario/invetario/inventario-create/inventario-create.component')
              },
              {
                path: 'modificacion/:id',
                title: 'Actualizacion de Inventario',
                loadComponent: () => import('./core/inventario/invetario/inventario-update/inventario-update.component')
              },
              {
                path: '',
                redirectTo: 'listado',
                pathMatch: 'prefix'
              }
            ]
          },
          {
            path: 'kardex',
            canActivate: [AuthGuard],
            data: { roles: [1,2,3,7] },
            children: [
              {
                path: 'listado',
                title: 'Listado de Kardex',
                loadComponent: () => import('./core/inventario/kardex/kardex-list/kardex-list.component')
              },
              {
                path: 'creacion',
                title: 'Agregando dato al Kardex',
                loadComponent: () => import('./core/inventario/kardex/kardex-create/kardex-create.component')
              },
              {
                path: '',
                redirectTo: 'listado',
                pathMatch: 'prefix'
              }
            ]
          },
          {
            path: 'suministro',
            canActivate: [AuthGuard],
            data: { roles: [1,2,3,7] },
            loadComponent: () => import('./core/inventario/suministro/suministro')
          },
          {
            path: 'myinventario',
            children: [
              {
                path: 'listado',
                title: 'Listado de mi Inventarios',
                loadComponent: () => import('./core/inventario/myinventario/myinventario-list/myinventario-list.component')
              },
              {
                path: 'creacion',
                title: 'Agregando a mi Inventario',
                loadComponent: () => import('./core/inventario/myinventario/myinventario-create/myinventario-create.component')
              },
              {
                path: '',
                redirectTo: 'listado',
                pathMatch: 'prefix'
              }
            ]
          },
          {
            path: 'mykardex',
            children: [
              {
                path: 'listado',
                title: 'My Kardex',
                loadComponent: () => import('./core/inventario/mykardex/mykardex-list/mykardex-list.component')
              },
              {
                path: 'creacion',
                title: 'Agregando dato a mi Kardex',
                loadComponent: () => import('./core/inventario/mykardex/mykardex-create/mykardex-create.component')
              },
              {
                path: 'consolidado',
                title: 'Consolidado de mi Kardex',
                loadComponent: () => import('./core/inventario/mykardex/mykardex-consolidado/mykardex-consolidado.component')
              },
              {
                path: '',
                redirectTo: 'listado',
                pathMatch: 'prefix'
              }
            ]
          },
          {
            path: 'mysuministro',
            canActivate: [AuthGuard],
            data: { roles: [1,2,3,7] },
            loadComponent: () => import('./core/inventario/mysuministro/mysuministro')
          }
        ]
      },
      {
        path: 'rrhh',
        canActivate: [AuthGuard],
        data: { roles: [1,2,3,10] },
        children: [
          {
            path: 'documento',
            children: [
              {
                path: 'listado',
                title: 'Listado de Patrimonios',
                loadComponent: () => import('./core/rrhh/documento/documento-list/documento-list.component')
              },
              {
                path: 'creacion',
                title: 'Creacion de Patrimonio',
                loadComponent: () => import('./core/rrhh/documento/documento-create/documento-create.component')
              },
              {
                path: 'modificacion/:id',
                title: 'Actualizacion de Patrimonio',
                loadComponent: () => import('./core/rrhh/documento/documento-update/documento-update.component')
              },
              {
                path: '',
                redirectTo: 'listado',
                pathMatch: 'prefix'
              }
            ]
          },
          {
            path: 'evaluacion',
            children: [
              {
                path: 'listado',
                title: 'Listado de Patrimonios',
                loadComponent: () => import('./core/rrhh/evaluacion/evaluacion-list/evaluacion-list.component')
              },
              {
                path: 'creacion',
                title: 'Creacion de Patrimonio',
                loadComponent: () => import('./core/rrhh/evaluacion/evaluacion-create/evaluacion-create.component')
              },
              {
                path: 'modificacion/:id',
                title: 'Actualizacion de Patrimonio',
                loadComponent: () => import('./core/rrhh/evaluacion/evaluacion-update/evaluacion-update.component')
              },
              {
                path: '',
                redirectTo: 'listado',
                pathMatch: 'prefix'
              }
            ]
          },
          {
            path: 'historial',
            children: [
              {
                path: 'listado',
                title: 'Listado de Patrimonios',
                loadComponent: () => import('./core/rrhh/historialaboral/hl-list/hl-list.component')
              },
              {
                path: 'creacion',
                title: 'Creacion de Patrimonio',
                loadComponent: () => import('./core/rrhh/historialaboral/hl-create/hl-create.component')
              },
              {
                path: 'modificacion/:id',
                title: 'Actualizacion de Patrimonio',
                loadComponent: () => import('./core/rrhh/historialaboral/hl-update/hl-update.component')
              },
              {
                path: '',
                redirectTo: 'listado',
                pathMatch: 'prefix'
              }
            ]
          },
          {
            path: 'pago',
            children: [
              {
                path: 'listado',
                title: 'Listado de Patrimonios',
                loadComponent: () => import('./core/rrhh/pago/pago-list/pago-list.component')
              },
              {
                path: 'creacion',
                title: 'Creacion de Patrimonio',
                loadComponent: () => import('./core/rrhh/pago/pago-create/pago-create.component')
              },
              {
                path: 'modificacion/:id',
                title: 'Actualizacion de Patrimonio',
                loadComponent: () => import('./core/rrhh/pago/pago-update/pago-update.component')
              },
              {
                path: '',
                redirectTo: 'listado',
                pathMatch: 'prefix'
              }
            ]
          },
        ]
      },
      {
        path: 'economia',
        canActivate: [AuthGuard],
        data: { roles: [1,2,3,4,5,10] },
        children: [
          {
            path: 'proveedor',
            children: [
              {
                path: 'listado',
                title: 'Listado de Catalogo',
                loadComponent: () => import('./core/economia/proveedor/proveedor-list/proveedor-list.component')
              },
              {
                path: 'creacion',
                title: 'Creacion de Catalogo',
                loadComponent: () => import('./core/economia/proveedor/proveedor-create/proveedor-create.component')
              },
              {
                path: 'modificacion/:id',
                title: 'Actualizacion de Catalogo',
                loadComponent: () => import('./core/economia/proveedor/proveedor-update/proveedor-update.component')
              },
              {
                path: '',
                redirectTo: 'listado',
                pathMatch: 'prefix'
              }
            ]
          },
          {
            path: 'catalogo',
            children: [
              {
                path: 'listado',
                title: 'Listado de Catalogo',
                loadComponent: () => import('./core/economia/catalogo/catalogo-list/catalogo-list.component')
              },
              {
                path: 'creacion',
                title: 'Creacion de Catalogo',
                loadComponent: () => import('./core/economia/catalogo/catalogo-create/catalogo-create.component')
              },
              {
                path: 'modificacion/:id',
                title: 'Actualizacion de Catalogo',
                loadComponent: () => import('./core/economia/catalogo/catalogo-update/catalogo-update.component')
              },
              {
                path: '',
                redirectTo: 'listado',
                pathMatch: 'prefix'
              }
            ]
          },
          {
            path: 'tarifario',
            children: [
              {
                path: 'listado',
                title: 'Listado de Tarifarios',
                loadComponent: () => import('./core/economia/tarifario/tarifario-list/tarifario-list.component')
              },
              {
                path: 'creacion',
                title: 'Creacion de Tarifario',
                loadComponent: () => import('./core/economia/tarifario/tarifario-create/tarifario-create.component')
              },
              {
                path: 'modificacion/:id',
                title: 'Actualizacion de Tarifario',
                loadComponent: () => import('./core/economia/tarifario/tarifario-update/tarifario-update.component')
              },
              {
                path: '',
                redirectTo: 'listado',
                pathMatch: 'prefix'
              }
            ]
          },
          {
            path: 'egreso',
            children: [
              {
                path: 'listado',
                title: 'Listado de Egresos',
                loadComponent: () => import('./core/economia/egreso/egreso-list/egreso-list.component')
              },
              {
                path: 'creacion',
                title: 'Creacion de Egreso',
                loadComponent: () => import('./core/economia/egreso/egreso-create/egreso-create.component')
              },
              {
                path: 'modificacion/:id',
                title: 'Actualizacion de Egreso',
                loadComponent: () => import('./core/economia/egreso/egreso-update/egreso-update.component')
              },
              {
                path: 'liquidacion',
                title: 'Liquidacion de Trabajadores',
                loadComponent: () => import('./core/economia/egreso/liquidacion/liquidacion')
              },
              {
                path: 'reporte',
                title: 'Reportes de Egresos',
                loadComponent: () => import('./core/economia/egreso/egreso-report/egreso-report.component')
              },
              {
                path: 'radiografia',
                children: [
                  {
                    path: 'listado',
                    title: 'Listado de Egreso por Radiografia',
                    loadComponent: () => import('./core/economia/egreso/radiografia/eradiografia-list/eradiografia-list')
                  },
                  {
                    path: 'creacion',
                    title: 'Creacion de egreso de Radiografia',
                    loadComponent: () => import('./core/economia/egreso/radiografia/eradiografia-create/eradiografia-create')
                  },
                  {
                    path: 'modificacion/:id',
                    title: 'Actualizacion de Egreso',
                    loadComponent: () => import('./core/economia/egreso/radiografia/eradiografia-update/eradiografia-update')
                  },
                  {
                    path: 'reporte',
                    title: 'Reporte de egreso de Radiografia',
                    loadComponent: () => import('./core/economia/egreso/radiografia/eradiografia-report/eradiografia-report')
                  },
                  {
                    path: '',
                    redirectTo: 'listado',
                    pathMatch: 'prefix'
                  },
                ]
              },
              {
                path: 'laboratorio',
                children: [
                  {
                    path: 'listado',
                    title: 'Listado de Egresos por Laboratorio',
                    loadComponent: () => import('./core/economia/egreso/laboratorio/elaboratorio-list/elaboratorio-list')
                  },
                  {
                    path: 'creacion',
                    title: 'Creacion de egreso de Laboratorio',
                    loadComponent: () => import('./core/economia/egreso/laboratorio/elaboratorio-create/elaboratorio-create')
                  },
                  {
                    path: 'modificacion/:id',
                    title: 'Actualizacion de Egreso',
                    loadComponent: () => import('./core/economia/egreso/laboratorio/elaboratorio-update/elaboratorio-update')
                  },
                  {
                    path: 'reporte',
                    title: 'Reporte de egreso de Laboratorio',
                    loadComponent: () => import('./core/economia/egreso/laboratorio/elaboratorio-report/elaboratorio-report')
                  },
                  {
                    path: '',
                    redirectTo: 'listado',
                    pathMatch: 'prefix'
                  },
                ]
              },
              {
                path: 'material',
                children: [
                  {
                    path: 'listado',
                    title: 'Listado de Egresos',
                    loadComponent: () => import('./core/economia/egreso/material/ematerial-list/ematerial-list')
                  },
                  {
                    path: 'creacion',
                    title: 'Creacion de egreso de Material',
                    loadComponent: () => import('./core/economia/egreso/material/ematerial-create/ematerial-create')
                  },
                  {
                    path: 'modificacion/:id',
                    title: 'Actualizacion de Egreso',
                    loadComponent: () => import('./core/economia/egreso/material/ematerial-update/ematerial-update')
                  },
                  {
                    path: 'reporte',
                    title: 'Reporte de egreso de Material',
                    loadComponent: () => import('./core/economia/egreso/material/ematerial-report/ematerial-report')
                  },
                  {
                    path: '',
                    redirectTo: 'listado',
                    pathMatch: 'prefix'
                  },
                ]
              },
              {
                path: '',
                redirectTo: 'listado',
                pathMatch: 'prefix'
              }
            ]
          },
          {
            path: 'presupuesto',
            title: 'Presupuesto Parcial y Total',
            loadComponent: () => import('./core/economia/presupuesto/presupuesto-list/presupuesto-list.component')
          },
          {
            path: 'historialpago',
            children: [
              {
                path: 'listado',
                title: 'Historial de Pagos',
                loadComponent: () => import('./core/economia/historialpagos/historial-list/historial-list.component')
              },
              {
                path: 'reporte',
                title: 'Reporte de Pagos Pendientes',
                loadComponent: () => import('./core/economia/historialpagos/historial-report/historial-report.component')
              },
              {
                path: '',
                redirectTo: 'listado',
                pathMatch: 'prefix'
              }
            ]
          },
          {
            path: 'ingreso',
            children: [
              {
                path: 'ingreso',
                children: [
                  {
                    path: 'listado',
                    title: 'Listado de Ingresos',
                    loadComponent: () => import('./core/economia/ingreso/ingreso-list/ingreso-list.component')
                  },
                  {
                    path: 'creacion',
                    title: 'Creacion de Ingreso',
                    loadComponent: () => import('./core/economia/ingreso/ingreso-create/ingreso-create.component')
                  },
                  {
                    path: 'modificacion/:id',
                    title: 'Modificacion de Ingreso',
                    loadComponent: () => import('./core/economia/ingreso/ingreso-update/ingreso-update')
                  },
                  {
                    path: 'reporte',
                    title: 'Reporte de Ingresos',
                    loadComponent: () => import('./core/economia/ingreso/ingreso-report/ingreso-report.component')
                  },
                  {
                    path: '',
                    redirectTo: 'listado',
                    pathMatch: 'prefix'
                  }
                ]
              },
              {
                path: 'factura',
                children: [
                  {
                    path: 'listado',
                    title: 'Listado de Facturas',
                    loadComponent: () => import('./core/economia/ingreso/factura/factura-list/factura-list.component')
                  },
                  {
                    path: 'creacion',
                    title: 'Creacion de Factura',
                    loadComponent: () => import('./core/economia/ingreso/factura/factura-create/factura-create.component')
                  },
                  {
                    path: '',
                    redirectTo: 'listado',
                    pathMatch: 'prefix'
                  }
                ]
              },
              {
                path: 'facturacion',
                children: [
                  {
                    path: 'listado',
                    title: 'Listado de Facturaciones',
                    loadComponent: () => import('./core/economia/ingreso/facturacion/facturacion-list/facturacion-list.component')
                  },
                  {
                    path: 'visualizacion/:odontograma/:facturacion',
                    title: 'Visualizar Facturacion',
                    loadComponent: () => import('./core/economia/ingreso/facturacion/facturacion-view/facturacion-view.component')
                  },
                  {
                    path: 'creacion/:odontograma',
                    title: 'Creacion de Facturacion',
                    loadComponent: () => import('./core/economia/ingreso/facturacion/facturacion-create/facturacion-create.component')
                  },
                  {
                    path: 'modificacion/:odontograma/:facturacion',
                    title: 'Creacion de Facturacion',
                    loadComponent: () => import('./core/economia/ingreso/facturacion/facturacion-update/facturacion-update.component')
                  },
                  {
                    path: '',
                    redirectTo: 'listado',
                    pathMatch: 'prefix'
                  }
                ]
              },
              {
                path: 'odontograma',
                children: [
                  {
                    path: 'listado',
                    title: 'Listado de Odontogramas Economico',
                    loadComponent: () => import('./core/economia/ingreso/odontograma/odontograma-list/odontograma-list.component')
                  },
                  {
                    path: 'creacion/:odontograma',
                    title: 'Creacion de Odontograma Economico',
                    loadComponent: () => import('./core/economia/ingreso/odontograma/odontograma-create/odontograma-create.component')
                  },
                  {
                    path: '',
                    redirectTo: 'listado',
                    pathMatch: 'prefix'
                  }
                ]
              },
            ]
          },
        ]
      },
      {
        path: 'report',
        canActivate: [AuthGuard],
        data: { roles: [1,2,3,4,5,6,7,8,9,10] },
        children: [
          {
            path: 'reportes',
            title: 'Reportes',
            loadComponent: () => import('./core/report/report-list/report-list.component')
          },
          {
            path: 'reporte1',
            title: 'Cons. Odontologo',
            loadComponent: () => import('./core/report/report1/report1.component')
          },
          {
            path: 'reporte2',
            title: 'Consolidado Dia',
            loadComponent: () => import('./core/report/report2/report2.component')
          },
          {
            path: 'reporte3',
            title: 'Consolidado Ingreso',
            loadComponent: () => import('./core/report/report3/report3.component')
          },
          {
            path: 'reporte4',
            title: 'Consolidado Egreso',
            loadComponent: () => import('./core/report/report4/report4.component')
          },
          {
            path: 'reporte5',
            title: 'Int. Paciente',
            loadComponent: () => import('./core/report/report5/report5.component')
          },
          {
            path: 'reporte6',
            title: 'Int. Agendamiento',
            loadComponent: () => import('./core/report/report6/report6.component')
          },
          {
            path: 'reporte7',
            title: 'Identificador',
            loadComponent: () => import('./core/report/report7/report7.component')
          },
          {
            path: '',
            redirectTo: 'reportes',
            pathMatch: 'prefix'
          }
        ]
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'prefix'
      }
    ]
  },
  {
    path: 'factura',
    loadComponent: () => import('./public/public.component'),
    children: [
      {
        path: '',
        title: 'Factura Print',
        loadComponent: () => import('./public/factura/factura.component'),
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'prefix'
      }
    ]
  },
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'prefix'
  }
];
