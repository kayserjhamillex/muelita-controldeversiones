import { ToastrService } from 'ngx-toastr';
import { Usuario } from '../model/usuario';
import { Component, OnInit } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { UsuarioService } from '../services/usuario.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuthenticationService } from '../services/authentication.service';

@Component({
    selector: 'app-auth',
    imports: [
        FormsModule,
        RouterModule,
        ReactiveFormsModule
    ],
    templateUrl: './auth.component.html',
    styleUrl: './auth.component.css'
})
export default class AuthComponent implements OnInit {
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
  test: Date = new Date();
  constructor(
    private router: Router,
    private toastr: ToastrService,
    private usuarioService: UsuarioService,
    private almacenamientoService: AuthenticationService
  ) {}

  ngOnInit(): void {
    if (this.almacenamientoService.isLoggedIn()) {
      const token: any = localStorage.getItem('Muelita 🦷');
      const client: any = JSON.parse(token.toString());
      this.theuser = client;
      // this.router.navigate( [ 'dashboard' ] );
      this.toastr.info('Bienvenido');
      // this.toastr.info('Redireccionando segun Rol');
      //   this.router.navigate( [ 'dashboard-principal' ] );
      //   this.router.navigate( [ 'dashboard-docente' ] );
      // } else {
      //   this.router.navigate( [ 'dashboard-estudiante' ] );
      // }
    }
  }
}

