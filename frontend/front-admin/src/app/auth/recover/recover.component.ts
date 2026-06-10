import { ToastrService } from 'ngx-toastr';
import { Usuario } from '../../model/usuario';
import { Component, OnInit } from '@angular/core';
import { Auditoria } from '../../model/auditoria';
import { RouterModule, Router } from '@angular/router';
import { UsuarioService } from '../../services/usuario.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SendgmailService } from '../../services/sendgmail.service';
import { GlobalService } from '../../services/global/global.service';
import { SendwhatsappService } from '../../services/sendwhatsap.service';

@Component({
    selector: 'app-recover',
    imports: [
        FormsModule,
        RouterModule,
        ReactiveFormsModule
    ],
    templateUrl: './recover.component.html',
    styleUrl: './recover.component.css'
})
export default class RecoverComponent implements OnInit {
  ngOnInit(): void {}
  admin: Usuario = {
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
    Resumen: 'envio del codigo',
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
  };
  correo: any = '';
  celular: any = '';
  respuestita: any = [];
  codigo: any;
  codigousuario: any;
  respuesta: any;
  dato: any;
  caracteres = 'Aa0BbCc1DdEe2FfGgHh3IiJj4KkLl5MmNn6OoPp7QqRr8SsTt9UuVv*WwXxYyZz$';
  laclave: any;
  laclavecita: any;
  long = 10;
  constructor(
    private router: Router,
    private toastr: ToastrService,
    private globalService: GlobalService,
    private adminService: UsuarioService,
    private gmailService: SendgmailService,
    private whatsappService: SendwhatsappService,
  ) {}
  async generaryenviar(par: any) {
    this.laclave = this.globalService.generarCodigo(10);
    this.admin.Codigo = this.laclave;
    this.laclavecita = this.laclave;
    this.admin.EstadoId = 2;
    this.adminService.updateUsuario(par, this.admin).subscribe(
      res => {
        this.respuestita = res;
        this.toastr.info('se genero el codigo');
      }, err => {
        this.toastr.error('Error al generar el codigo');
      }
    );
  }

  async sendwhatsapp() {
    const celular = this.celular;
    const codigo = this.laclavecita;
    const mensaje = `
    Hola,
    Has solicitado recuperar tu cuenta. Usa el siguiente código para restablecer tu contraseña:
    Código de recuperación: *${codigo}*
    Si no solicitaste este código, ignora este correo.
    ¡Gracias!
    `;
    this.whatsappService.sendMessage(celular, mensaje).subscribe(
      res => {
        this.respuesta = res;
        this.toastr.info('Revisa tu whatsapp');
        this.siguiente();
      }, err => {
        this.toastr.error(
          'Error al enviar el mensaje de whatsapp'
        );
      }
    );
  }

  async sendemailgmail() {
    const email = this.correo;
    const codigo = this.laclavecita;
    const dato = {
      correo: email,
      codigo: codigo
    }
    this.gmailService.enviarCodigoRecuperacion(dato).subscribe(
      res => {
        this.respuesta = res;
        this.toastr.info('Revisa tu correo');
        this.siguiente();
      }, err => {
        this.toastr.error(
          'Error al enviar el correo'
        );
      }
    );
  }
  siguiente() {
    this.router.navigate(
      [
        'auth',
        'password',
        this.codigousuario
      ]
    );
  }

    async enviarcorreo(parametro: any) {
    this.adminService.getSearchEmail(parametro).subscribe(
      res => {
        if (res) {
          const ladata: any = res;
          this.admin = ladata;
          this.codigousuario = this.admin.id;
          this.generaryenviar(this.codigousuario);
          this.correo = this.admin.Correo;
          this.sendemailgmail();
        } else {
          this.toastr.error('Correo no es de la empresa');
        }
      },
      err => {
        this.toastr.error('Usted no es un trabajador de la empresa');
      }
    );
  }
  async enviarmensaje(parametro: any) {
    this.adminService.getSearchPhone(parametro).subscribe(
      res => {
        if (res) {
          const ladata:any = res;
          this.admin = ladata;
          this.codigo = this.admin.id;
          this.codigousuario = this.admin.id;
          const codigo = this.codigo.toString();
          this.generaryenviar(codigo);
          const celu: any = this.admin.Celular;
          this.celular = celu;
          this.sendwhatsapp();
        } else {
          this.toastr.error('Celular no es de la empresa');
        }
      },
      err => {
        this.toastr.error('Usted no es un trabajador de la empresa');
      }
    );
  }
  regresar() {
    this.router.navigate(
      [
        'auth'
      ]
    );
  }
}

