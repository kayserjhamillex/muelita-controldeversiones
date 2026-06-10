import { ToastrService } from 'ngx-toastr';
import { Usuario } from '../../../model/usuario';
import { Component, OnInit } from '@angular/core';
import { IafaService } from '../../../services/iafa.service';
import { SedeService } from '../../../services/sede.service';
import { AuthService } from '../../../services/auth.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UsuarioService } from '../../../services/usuario.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AuditoriaService } from '../../../services/auditoria.service';
import { GlobalesService } from '../../../services/global/globales.service';

@Component({
    selector: 'app-profile-view',
    imports: [
      FormsModule,
      RouterModule,
      ReactiveFormsModule
    ],
    templateUrl: './profile-view.component.html',
    styleUrl: './profile-view.component.css'
})
export default class ProfileViewComponent implements OnInit {
  usuario: Usuario = {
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
    private user: AuthService,
    private toastr: ToastrService,
    private route: ActivatedRoute,
    private sedeService: SedeService,
    private iafaService: IafaService,
    private globales: GlobalesService,
    private usuarioService: UsuarioService,
    private activatedRoute: ActivatedRoute,
    private auditoriaService: AuditoriaService,
  ) {}
  goExit() {
    this.router.navigate(
      [
        'dashboard',
        'home'
      ]
    );
  }
  goEdit() {
    this.router.navigate(
      [
        'dashboard',
        'profile',
        'edit'
      ]
    );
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
    const codigo: any = this.user.getUserId();
    this.codigousuario = codigo;
    this.usuarioService.getUsuario(codigo).subscribe(
      (data: any) => {
        this.usuario = data;
        const fechita: any = this.usuario.FechaNacimiento?.toString();
        const fecha = fechita.split('T')[0];
        this.usuario.FechaNacimiento = fecha;
        this.toastr.success('Datos cargados correctamente', 'Exito');
      },
      (error: any) => {
        console.error(error);
        this.toastr.error('Error al cargar los datos', 'Error');
      }
    );
  }
}
