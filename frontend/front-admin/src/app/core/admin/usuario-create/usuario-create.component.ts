import { ToastrService } from 'ngx-toastr';
import { Usuario } from '../../../model/usuario';
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { SedeService } from '../../../services/sede.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UsuarioService } from '../../../services/usuario.service';
import { AuditoriaService } from '../../../services/auditoria.service';
import { UploadfileService } from '../../../services/uploadfile.service';
import { GlobalesService } from '../../../services/global/globales.service';

@Component({
    selector: 'app-usuario-create',
    imports: [
      FormsModule,
      RouterModule,
      ReactiveFormsModule
    ],
    templateUrl: './usuario-create.component.html',
    styleUrl: './usuario-create.component.css'
})
export default class UsuarioCreateComponent implements OnInit {
  usuario: Usuario = {
    Nombre: '',
    Apellido: '',
    Correo: '',
    Celular: '',
    Documento: '',
    Colegiatura: '',
    CodigoEspecialista: '',
    FechaNacimiento: new Date(),
    Contrasenia: '',
    Codigo: '9999999',
    Foto: '',
    GeneroId: 0,
    SedeId: 0,
    TipoDocumentoId: 0,
    TipoUsuarioId: 0,
    EstadoId: 2,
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
  tipodoc = {
    id: 0,
    Nombre: '',
    Digitos: 0
  };
  selectedImage: File | null = null;
  generos: any = [];
  sedes: any = [];
  tiposdocumento: any = [];
  tiposusuario: any = [];
  estados: any = [];
  vinculaciones: any = [];
  maximo: any = 8;
  minimo: any = 8;
  constructor(
    private router: Router,
    private toastr: ToastrService,
    private sedeService: SedeService,
    private globales: GlobalesService,
    private usuarioService: UsuarioService,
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
    const value: any = event.target.value;
    this.usuario.TipoDocumentoId = +value;
    this.getcaracteres(value);
  }
  onOptionsSelectedVinculacion(event: any) {
    const value = event.target.value;
    this.usuario.VinculacionId = +value;
  }

  getcaracteres(dato: any) {
    this.globales.getTipodeDocumento(dato).subscribe(
      (data: any) => {
        this.tipodoc = data;
        this.maximo = this.tipodoc.Digitos;
        this.minimo = this.tipodoc.Digitos;
      },
      (error: any) => {
        console.error(error);
        // this.toastr.error('Error al obtener los caracteres del documento', 'Error');
      }
    );
  }
  ngOnInit(): void {
    const lasede = localStorage.getItem('SedeMuelita 🦷') || '0';
    if (+lasede !== 0) {
      this.usuario.SedeId = +lasede;
    }
    this.getdata();
    this.getSedes();
  }
  saveUsuario() {
    this.usuarioService.saveUsuario(this.usuario).subscribe(
      (data: any) => {
        this.usuario1 = data;
        this.toastr.success('Usuario creado correctamente', 'Exito');
        this.auditoriaService.crearAuditoria(
          {
            Registroid: this.usuario1.id,
            Accion: 'Creación',
            Tabla: 'Usuario',
            Resumen: 'Creación del nuevo Usuario: ' + this.usuario1.Nombre + ' ' + this.usuario1.Apellido,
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
        console.error(error);
        this.toastr.error('Error al crear el usuario', 'Error');
      }
    );
  }
}
