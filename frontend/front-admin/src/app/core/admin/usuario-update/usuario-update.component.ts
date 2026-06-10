import { ToastrService } from 'ngx-toastr';
import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth.service';
import { SedeService } from '../../../services/sede.service';
import { ResetPassword, Usuario } from '../../../model/usuario';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UsuarioService } from '../../../services/usuario.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AuditoriaService } from '../../../services/auditoria.service';
import { UploadfileService } from '../../../services/uploadfile.service';
import { GlobalesService } from '../../../services/global/globales.service';

@Component({
    selector: 'app-usuario-update',
    imports: [
        FormsModule,
        RouterModule,
        ReactiveFormsModule
    ],
    templateUrl: './usuario-update.component.html',
    styleUrl: './usuario-update.component.css'
})
export default class UsuarioUpdateComponent implements OnInit {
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
  usuario1: Usuario = {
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
  reset: ResetPassword = {
    nuevaContrasenia: ''
  };
  selectedImage: File | null = null;
  generos: any = [];
  sedes: any = [];
  iafas: any = [];
  tiposdocumento: any = [];
  tiposusuario: any = [];
  estados: any = [];
  vinculaciones: any = [];
  codigousuario : any = 0;
  constructor(
    private router: Router,
    private toastr: ToastrService,
    private sedeService: SedeService,
    private globales: GlobalesService,
    private usuarioService: UsuarioService,
    private activatedRoute: ActivatedRoute,
    private autenticacionService: AuthService,
    private auditoriaService: AuditoriaService,
    private uploadfileService: UploadfileService,
  ) {}
  goExit() {
    this.router.navigate(
      [
        'dashboard',
        'usuario',
        'listado'
      ]
    );
  }
  onImageSelected(event: any) {
    this.selectedImage = event.target.files[0];
    if (this.selectedImage) {
      this.usuario.Foto = 'Imagen seleccionada: ' + this.selectedImage.name;
    }
  }
  uploadImage() {
    this.usuario.Foto = 'Subiendo Foto al servidor ...';
    if (this.selectedImage) {
      this.uploadfileService.uploadImage('Usuario', this.selectedImage).subscribe({
        next: res => {
          const rutaprincipal = 'https://uploadfile.clinicadentalimagensac.com';
          const larutaimagenusuario = '/uploads/images/Usuario/';
          const nombrearchivo = res.filename;
          this.usuario.Foto = rutaprincipal + larutaimagenusuario + nombrearchivo;
          this.toastr.success('Imagen subida correctamente', 'Exito');
        },
        error: err => {
          console.error(err);
          this.toastr.error('Error al subir la imagen', 'Error');
        }
      });
    }
  }
  getSedes() {
    this.sedeService.getSedebyEmpresa(1).subscribe(
      (data: any) => {
        this.sedes = data;
        this.toastr.success('Sedes obtenidas correctamente', 'Exito');
      },
      (error: any) => {
        this.toastr.error('Error al obtener las sedes', 'Error');
      }
    );
  }
  getdata() {
    this.globales.getGeneros().subscribe(
      (data: any) => {
        this.generos = data;
        this.toastr.success('Generos obtenidos correctamente', 'Exito');
      },
      (error: any) => {
        this.toastr.error('Error al obtener los generos', 'Error');
      }
    );
    this.globales.getTiposdeDocumento().subscribe(
      (data: any) => {
        this.tiposdocumento = data;
        this.toastr.success('Tipos de documento obtenidos correctamente', 'Exito');
      },
      (error: any) => {
        this.toastr.error('Error al obtener los tipos de documento', 'Error');
      }
    );
    this.globales.getTiposdeUsuario().subscribe(
      (data: any) => {
        this.tiposusuario = data;
        this.toastr.success('Tipos de usuario obtenidos correctamente', 'Exito');
      },
      (error: any) => {
        this.toastr.error('Error al obtener los tipos de usuario', 'Error');
      }
    );
    this.globales.getEstadosUsuario().subscribe(
      (data: any) => {
        this.estados = data;
        this.toastr.success('Estados obtenidos correctamente', 'Exito');
      },
      (error: any) => {
        this.toastr.error('Error al obtener los estados', 'Error');
      }
    );
    this.globales.getVinculaciones().subscribe(
      (data: any) => {
        this.vinculaciones = data;
        const array = this.vinculaciones;
        const arrayfiltrado = array.filter((item: any) => item.id !== 4);
        this.vinculaciones = arrayfiltrado;
        this.toastr.success('Vinculaciones obtenidas correctamente', 'Exito');
      },
      (error: any) => {
        this.toastr.error('Error al obtener las vinculaciones', 'Error');
      }
    );
  }
  onOptionsSelectedSede(event: any) {
    const value = event.target.value;
    this.usuario.SedeId = +value;
  }
  onOptionsSelectedGenero(event: any) {
    const value = event.target.value;
    this.usuario.GeneroId = +value;
  }
  onOptionsSelectedTipo(event: any) {
    const value = event.target.value;
    this.usuario.TipoUsuarioId = +value;
  }
  onOptionsSelectedTipoDoc(event: any) {
    const value = event.target.value;
    this.usuario.TipoDocumentoId = +value;
  }
  onOptionsSelectedVinculacion(event: any) {
    const value = event.target.value;
    this.usuario.VinculacionId = +value;
  }
  ngOnInit(): void {
    this.getdata();
    this.getSedes();
    const codigo: any = this.activatedRoute.snapshot.paramMap.get('id');
    this.codigousuario = codigo;
    this.usuarioService.getUsuario(codigo).subscribe(
      (data: any) => {
        this.usuario = data;
        const fechita: any = this.usuario.FechaNacimiento?.toString();
        const fecha = fechita.split('T')[0];
        this.usuario.FechaNacimiento = fecha;
        this.reset.nuevaContrasenia = this.usuario.Documento;
        this.toastr.success('Datos cargados correctamente', 'Exito');
      },
      (error: any) => {
        console.error(error);
        this.toastr.error('Error al cargar los datos', 'Error');
      }
    );
  }

  updateUsuario() {
    this.usuarioService.updateUsuario(this.codigousuario, this.usuario).subscribe(
      (data: any) => {
        this.usuario1 = data;
        this.toastr.success('Usuario actualizado correctamente', 'Exito');
        this.auditoriaService.crearAuditoria(
          {
            Registroid: this.usuario1.id,
            Accion: 'Actualización',
            Tabla: 'Usuario',
            Resumen: 'Actualización de usuario con nombre: ' + this.usuario1.Nombre + ' ' + this.usuario1.Apellido,
            Detalle: JSON.stringify(this.usuario1),
            Interaccion: new Date()
          }
        ).subscribe(
          (data: any) => {
            this.toastr.success('Actividad registrada en auditoría con éxito');
            this.goExit();
          }, (error: any) => {
            console.error('Error al crear auditoría', error);
          }
        );
      },
      (error: any) => {
        this.toastr.error('Error al actualizar el usuario', 'Error');
      }
    );
  }
  resetPassword() {
    this.autenticacionService.resetusuariocontra(this.codigousuario, this.reset).subscribe(
      (data: any) => {
        this.toastr.success('Contraseña restablecida correctamente', 'Exito');
        this.auditoriaService.crearAuditoria(
          {
            Registroid: this.codigousuario,
            Accion: 'Restablecimiento de contraseña',
            Tabla: 'Usuario',
            Resumen: 'Restablecimiento de contraseña para el usuario con ID: ' + this.codigousuario,
            Detalle: '',
            Interaccion: new Date()
          }
        ).subscribe(
          (data: any) => {
            this.toastr.success('Actividad registrada en auditoría con éxito');
          }, (error: any) => {
            console.error('Error al crear auditoría', error);
          }
        );
      },
      (error: any) => {
        console.error(error);
        this.toastr.error('Error al restablecer la contraseña', 'Error');
      }
    );
  }
}
