import * as XLSX from 'xlsx';
import { ToastrService } from 'ngx-toastr';
import { Usuario } from '../../../model/usuario';
import { Component, OnInit } from '@angular/core';
import { SedeService } from '../../../services/sede.service';
import { IafaService } from '../../../services/iafa.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UsuarioService } from '../../../services/usuario.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AuditoriaService } from '../../../services/auditoria.service';
import { GlobalesService } from '../../../services/global/globales.service';

@Component({
    selector: 'app-usuario-list',
    imports: [
      FormsModule,
      RouterModule,
      ReactiveFormsModule
    ],
    templateUrl: './usuario-list.component.html',
    styleUrl: './usuario-list.component.css'
})
export default class UsuarioListComponent implements OnInit {
  usuario: Usuario = {
    id: 0,
    Nombre: '',
    Apellido: '',
    Correo: '',
    Celular: '',
    Documento: '',
    Colegiatura: '',
    CodigoEspecialista: '',
    FechaNacimiento: new Date(),
    Contrasenia: '',
    Codigo: '',
    Foto: '',
    GeneroId: 0,
    SedeId: 0,
    TipoDocumentoId: 0,
    TipoUsuarioId: 0,
    EstadoId: 0,
    VinculacionId: 0
  };
  theuser: Usuario = {
    id: 0,
    Nombre: '',
    Apellido: '',
    Correo: '',
    Celular: '',
    Documento: '',
    Colegiatura: '',
    FechaNacimiento: new Date(),
    Contrasenia: '',
    Codigo: '',
    Foto: '',
    GeneroId: 0,
    SedeId: 0,
    TipoDocumentoId: 0,
    TipoUsuarioId: 0,
    EstadoId: 0,
    VinculacionId: 0
  };
  // Encabezados (opcional, para definir el orden y texto)
  encabezados = [
    { clave: 'id', etiqueta: 'ID' },
    { clave: 'Nombre', etiqueta: 'Nombre' },
    { clave: 'Apellido', etiqueta: 'Apellido' },
    { clave: 'Correo', etiqueta: 'Correo' },
    { clave: 'Celular', etiqueta: 'Celular' },
    { clave: 'Colegiatura', etiqueta: 'Colegiatura' },
    { clave: 'CodigoEspecialista', etiqueta: 'CodigoEspecialista' },
    { clave: 'Foto', etiqueta: 'Foto' },
    { clave: 'GeneroId', etiqueta: 'Genero' },
    { clave: 'TipoDocumentoId', etiqueta: 'TipoDocumento' },
    { clave: 'Documento', etiqueta: 'Documento' },
    { clave: 'TipoUsuarioId', etiqueta: 'TipoUsuario' },
    { clave: 'VinculacionId', etiqueta: 'Vinculacion' }
  ];
  usuarios: any = [];
  usuariosfiltrados: any = [];
  usuariosdesvinculados: any = [];
  generos: any = [];
  sedes: any = [];
  iafas: any = [];
  tiposdocumento: any = [];
  tiposusuario: any = [];
  estados: any = [];
  vinculaciones: any = [];
  lasede: any = 0;
  tipousuarioelegido: any = 0;
  constructor(
    private router: Router,
    private toastr: ToastrService,
    private route: ActivatedRoute,
    private sedeService: SedeService,
    private iafaService: IafaService,
    private globales: GlobalesService,
    private usuarioService: UsuarioService,
    private auditoriaService: AuditoriaService,
  ) {}
  goCreate() {
    this.router.navigate(
      [
        'dashboard',
        'usuario',
        'creacion'
      ]
    );
  }
  goEdit(dato: any) {
    this.router.navigate(
      [
        'dashboard',
        'usuario',
        'modificacion',
        dato
      ]
    );
  }
  onOptionsSelectedSede(event: any) {
    const value = event.target.value;
    this.lasede = +value;
    this.getUsuariosBySede(this.lasede);
  }
  onOptionsSelectedTipo(event: any) {
    const value = event.target.value;
    this.tipousuarioelegido = +value;
    this.filtrarUsuarios(this.tipousuarioelegido);
  }
  getsedes() {
    this.sedeService.getSedes().subscribe(
      (data: any) => {
        this.sedes = data;
      }, error => {
        console.error(error);
        this.toastr.error('Error al cargar las sedes', 'Error');
      }
    );
  }
  gettiposusuario() {
    this.globales.getTiposdeUsuario().subscribe(
      (data: any) => {
        this.tiposusuario = data;
      }, error => {
        console.error(error);
        this.toastr.error('Error al cargar los tipos de usuario', 'Error');
      }
    );
  }
  ngOnInit(): void {
    this.gettiposusuario();
    this.getsedes();
    const token: any = localStorage.getItem('Muelita 🦷');
    const client: any = JSON.parse(token.toString());
    this.theuser = client;
    this.lasede = this.theuser.SedeId;
    this.getUsuariosBySede(this.lasede);
  }

  getUsuariosBySede(dato: any) {
    this.usuarioService.getFilterSede(dato).subscribe(
      (data: any) => {
        this.usuarios = data;
        this.separardesvinculados();
        // this.usuariosfiltrados = data;
        this.toastr.success('Usuarios cargados correctamente', 'Éxito');
      }, error => {
        console.error(error);
        this.toastr.error('Error al cargar los usuarios', 'Error');
      }
    );
  }

  separardesvinculados() {
    const arrayusuarios = this.usuarios;
    const usuariosdesvinculados = arrayusuarios.filter((usuario: any) => {
      return usuario.VinculacionId === 4;
    });
    const usuariosvinculados = arrayusuarios.filter((usuario: any) => {
      return usuario.VinculacionId !== 4;
    });
    this.usuariosfiltrados = usuariosvinculados;
  }

  verdesvinculados() {
    this.usuariosfiltrados = this.usuariosdesvinculados;
  }

  cancelarfiltro() {
    this.separardesvinculados();
    // this.usuariosfiltrados = this.usuarios;
  }

  filtrarUsuarios(dato: any) {
    const arrayusuarios = this.usuarios;
    const usuariosfiltrados = arrayusuarios.filter((usuario: any) => {
      return usuario.TipoUsuarioId === dato;
    });
  }

  desvincularUsuario(dato: any) {
    if (dato > 2) {
      const lasede = this.lasede;
      this.usuarioService.getUsuario(dato).subscribe(
        (data: any) => {
          this.usuario = data;
          this.usuario.VinculacionId = 4; // Asignar el ID de desvinculación
          this.usuarioService.updateUsuario(dato, this.usuario).subscribe(
            (res: any) => {
              this.auditoriaService.crearAuditoria(
                {
                  Registroid: dato,
                  Accion: 'Desvinculación de usuario',
                  Tabla: 'Usuario',
                  Resumen: `Usuario ${this.usuario.Nombre} ${this.usuario.Apellido} desvinculado`,
                  Detalle: `Usuario ${this.usuario.Nombre} ${this.usuario.Apellido} desvinculado de la sede ${lasede}`
                }
              ).subscribe(
                (auditoria: any) => {
                  this.getUsuariosBySede(lasede);
                  this.toastr.success('Usuario desvinculado correctamente', 'Éxito');
                }
              );
            }, error => {
              console.error(error);
              this.toastr.error('Error al desvincular el usuario', 'Error');
            }
          );
        }, error => {
          console.error(error);
          this.toastr.error('Error al obtener el usuario', 'Error');
        }
      );
    } else {
      this.toastr.warning('El Desvincular a este Usuario esta bloqueado', 'Advertencia');
    }
  }
  exportarExcel(datos: any) {
    // Filtrar los datos para incluir solo las columnas de los encabezados
    const datosFiltrados = datos.map((item: any) => {
      const filteredItem: { [key: string]: any } = {};
      this.encabezados.forEach(h => {
        filteredItem[h.etiqueta] = item[h.clave] ?? '';
      });
      return filteredItem;
    });
    // Crear hoja de cálculo
    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(datosFiltrados);
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Datos');
    // Generar archivo
    XLSX.writeFile(wb, 'usuarios.xlsx');
  }
}
