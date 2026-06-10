import { ToastrService } from 'ngx-toastr';
import { Usuario } from '../../model/usuario';
import { Component, OnInit } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuditoriaService } from '../../services/auditoria.service';
import { AuthenticationService } from '../../services/authentication.service';

@Component({
  selector: 'app-login',
  imports: [
    FormsModule,
    RouterModule,
    ReactiveFormsModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export default class LoginComponent implements OnInit {
  ngOnInit(): void {}
  parametro = {
    usuario: '',
    contra: ''
  };
  theuser: Usuario = {
    id: 0, Nombre: '', Apellido: '', Correo: '', Celular: '', Documento: '',
    Colegiatura: '', FechaNacimiento: new Date(), Contrasenia: '', Codigo: '',
    Foto: '', GeneroId: 0, SedeId: 0, TipoDocumentoId: 0, TipoUsuarioId: 0, EstadoId: 0, VinculacionId: 0
  };
  type = 'password';
  constructor(
    private router: Router,
    private toastr: ToastrService,
    private autenticacionService: AuthService,
    private authService: AuthenticationService,
    private auditoriaService: AuditoriaService,
    private almacenamientoService: AuthenticationService
  ) {}

  togglePasswordType() {
    this.type = this.type === 'password' ? 'text' : 'password';
  }
  derivar() {
    this.router.navigate(['dashboard']);
  }

  private procesarLogin(ladata: any, metodo: string) {
    if (!ladata.token) {
      this.toastr.warning(ladata.error || 'Error al iniciar sesión');
      return;
    }
    this.theuser = ladata.data;
    const nombrecompleto = this.theuser.Nombre + ' ' + this.theuser.Apellido;
    this.toastr.success('Bienvenido ' + nombrecompleto);
    this.authService.setToken(ladata.token);
    const parametro: any = this.theuser.TipoUsuarioId;
    const lasede = this.theuser.SedeId;
    const banderalogin = this.theuser.VinculacionId;
    if (banderalogin !== 4) {
      this.authService.logginsede(lasede);
      this.almacenamientoService.loggin(this.theuser, parametro.toString());
      this.auditoriaService.crearAuditoria({
        UsuarioId: this.theuser.id,
        Registroid: this.theuser.id,
        Accion: 'Lectura',
        Tabla: 'Authenticacion',
        Resumen: metodo + ' de: ' + nombrecompleto,
        Detalle: JSON.stringify(this.theuser),
        Interaccion: new Date()
      }).subscribe({
        next: () => this.derivar(),
        error: (error: any) => console.error('Error al crear auditoría', error)
      });
    } else {
      this.toastr.warning('Estimado Usuario, usted se encuentra desvinculado por lo tanto no puede acceder; contacte a su administrador de sistema para más información', 'Advertencia: Usuario Desvinculado');
    }
  }

  logincorreo() {
    this.autenticacionService.getlogin(this.parametro.usuario, this.parametro.contra).subscribe({
      next: (res) => this.procesarLogin(res, 'Login con Correo'),
      error: () => this.toastr.error('Error falla en el conector con el servidor')
    });
  }

  logincelular() {
    this.autenticacionService.getloginbycelu(this.parametro.usuario, this.parametro.contra).subscribe({
      next: (res) => this.procesarLogin(res, 'Login con Celular'),
      error: () => this.toastr.error('Error falla en el conector con el servidor')
    });
  }

  logindocumento() {
    this.autenticacionService.getloginbydocument(this.parametro.usuario, this.parametro.contra).subscribe({
      next: (res) => this.procesarLogin(res, 'Login con Nro Documento'),
      error: () => this.toastr.error('Error falla en el conector con el servidor')
    });
  }

  recover() {
    this.toastr.info('Confirmar correo o celular para recuperar su Contraseña');
    this.router.navigate(['auth', 'recover']);
  }
}
