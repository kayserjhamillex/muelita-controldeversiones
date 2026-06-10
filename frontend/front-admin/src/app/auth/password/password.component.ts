import { ToastrService } from 'ngx-toastr';
import { Component, OnInit } from '@angular/core';
import { Auditoria } from '../../model/auditoria';
import { AuthService } from '../../services/auth.service';
import { ResetPassword, Usuario } from '../../model/usuario';
import { UsuarioService } from '../../services/usuario.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuditoriaService } from '../../services/auditoria.service';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { AuthenticationService } from '../../services/authentication.service';

@Component({
    selector: 'app-password',
    imports: [
        FormsModule,
        RouterModule,
        ReactiveFormsModule
    ],
    templateUrl: './password.component.html',
    styleUrl: './password.component.css'
})
export default class PasswordComponent implements OnInit {
  parametro = {
    contra1: '',
    contra2: ''
  };
  recover: ResetPassword = {
    nuevaContrasenia: ''
  };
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
  auditoria: Auditoria = {
    UsuarioId: 0,
    Registroid: 0,
    Accion: 'actualizar',
    Tabla: 'usuario',
    Resumen: 'actualizando contraseña al usuario',
    Detalle: '',
    Interaccion: new Date()
  }
  auditoria1: Auditoria = {
    id: 0,
    UsuarioId: 0,
    Registroid: 0,
    Accion: '',
    Tabla: '',
    Resumen: '',
    Detalle: '',
    Interaccion: new Date()
  }
  dato = '';
  baderita = false;
  respuesta: any = [];
  type1 = 'password';
  type2 = 'password';
  nombrecompleto = '';
  constructor(
    private router: Router,
    private toastr: ToastrService,
    private adminService: UsuarioService,
    private activatedRoute: ActivatedRoute,
    private autenticacionService: AuthService,
    private auditoriaService: AuditoriaService,
    private almacenamientoService: AuthenticationService
  ) {}
  togglePasswordType1() {
    this.type1 = this.type1 === 'password' ? 'text' : 'password';
  }
  togglePasswordType2() {
    this.type2 = this.type2 === 'password' ? 'text' : 'password';
  }
  ngOnInit(): void {
    const params = this.activatedRoute.snapshot.params;
    if (params['id']) {
      this.adminService.getUsuario(params['id']).subscribe(
        res => {
          const ladata:any = res;
          this.usuario = ladata;
          this.nombrecompleto = this.usuario.Nombre + ' ' + this.usuario.Apellido;
        },
        err => {}
      );
    }
  }
  siguiente() {
    this.router.navigate(
      [
        'auth',
        'login'
      ]
    );
  }
    comprobarcodigo(par:any) {
    const datos = {
      correo: this.usuario.Correo,
      codigoVerificacion: par
    };
    this.autenticacionService.verificarcodigo(datos).subscribe({
      next: (res) => {
        const ladata: any = res;
        if (ladata.data) {
          this.respuesta = ladata.data;
          this.toastr.success(ladata.mensaje || 'Código verificado');
          this.toastr.info('Proceda a cambiar su contra');
          this.baderita = true;
          this.recover.nuevaContrasenia = this.usuario.Contrasenia;
        } else {
          this.toastr.error(ladata.error || 'Error al verificar');
        }
      },
      error: () => this.toastr.error('Error al verificar el codigo')
    });
  }
    actualizar() {
    const params = this.activatedRoute.snapshot.params;
    const codigo = params['id'];
    if (this.parametro.contra1 !== '' && this.parametro.contra2 !== '') {
      if (this.parametro.contra1 === this.parametro.contra2) {
        this.recover.nuevaContrasenia = this.parametro.contra1;
        this.autenticacionService.resetusuariocontra(codigo, this.recover).subscribe({
          next: (respass) => {
            const ladata: any = respass;
            if (ladata.data) {
              this.respuesta = ladata.data;
              this.toastr.success(ladata.mensaje || 'Contraseña actualizada');
              this.siguiente();
            } else {
              this.toastr.error(ladata.error || 'No se pudo actualizar');
            }
          },
          error: () => this.toastr.error('No se pudo actualizar')
        });
      } else {
        this.toastr.error('la repeticion de la contraseña es diferente');
      }
    } else {
      this.toastr.error('Por favor rellenar los campos iguales');
    }
  }
}

