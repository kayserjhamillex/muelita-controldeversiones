import { ToastrService } from 'ngx-toastr';
import { Usuario } from '../../../model/usuario';
import { Component, OnInit, Renderer2 } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuthenticationService } from '../../../services/authentication.service';

@Component({
    selector: 'app-sidebar',
    imports: [
        FormsModule,
        RouterModule,
        ReactiveFormsModule
    ],
    templateUrl: './sidebar.component.html',
    styleUrl: './sidebar.component.css'
})
export class SidebarComponent implements OnInit {
  client: any;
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
  nombrecompleto: any;
  tipousuario: any = 0;
  banderaglobal: any = false;
  constructor(
    private router: Router,
    private renderer: Renderer2,
    private toastr: ToastrService,
    private ownerService: AuthService,
    private authService: AuthenticationService
  ) {}

  removeclass(): void {
    this.renderer.removeClass(document.body, 'g-sidenav-pinned');
  }

  ngOnInit() {
    const token: any = localStorage.getItem('Muelita 🦷');
    if (token !== null) {
      // // console.log(token);
      // // console.log('Token encontrado');
      const client: any = JSON.parse(token.toString());
      this.theuser = client;
      this.tipousuario = this.theuser.TipoUsuarioId;
      // traemos si es el duenio
      const duenio: boolean = this.ownerService.isOwner();
      if (duenio) {
        this.banderaglobal = true;
      } else {
        if (this.tipousuario === 1 || this.tipousuario === 2 || this.tipousuario === 3) {
          this.banderaglobal = true;
        } else {
          this.banderaglobal = false;
        }
      }
    }
  }
  logout() {
    this.authService.loggout();
    this.toastr.success('Sesión cerrada con éxito', '¡Hasta pronto!');
  }
}

