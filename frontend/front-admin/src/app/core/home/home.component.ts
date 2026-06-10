import { SendwhatsappService } from './../../services/sendwhatsap.service';
import { filter } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { RouterModule } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { ReporteCumple } from '../../model/reporte';
import { ReporteService } from '../../services/reporte.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SendgmailService } from '../../services/sendgmail.service';
import { Usuario } from '../../model/usuario';

@Component({
  selector: 'app-home',
  imports: [
    FormsModule,
    RouterModule,
    ReactiveFormsModule
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export default class HomeComponent implements OnInit {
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
  datos: ReporteCumple = {
    month: 0,
    day: 0
  };
  datosobtenidos: any = [];
  datosfiltrados: any = [];
  lasede: any = 0;
  bandera: any = false;
  constructor(
    private toastr: ToastrService,
    private sendService: SendgmailService,
    private sendwhatsappService: SendwhatsappService,
    private reporteService: ReporteService
  ) {}
  ngOnInit(): void {
    const elusuario: any = localStorage.getItem('Muelita 🦷');
    this.theuser = JSON.parse(elusuario);
    this.lasede = this.theuser.SedeId;
    const fechahoy = new Date();
    this.datos.month = fechahoy.getMonth() + 1;
    this.datos.day = fechahoy.getDate();
    this.getReporteCumplePacientes();
  }

  getReporteCumplePacientes() {
    this.reporteService.getReporteCumplePacientes(this.datos).subscribe(
      (response: any) => {
        const data = response;
        if (data.success) {
          const parametro = this.lasede;
          this.datosobtenidos = response.data;
          this.toastr.success(data.message, 'Éxito');
          const filtered = this.datosobtenidos.filter((item: any) => item.SedeId === parametro);
          this.datosfiltrados = filtered;
          this.toastr.info('Se encontraron ' + this.datosfiltrados.length + ' pacientes con cumpleaños hoy', 'Información');
          this.bandera = true;
        } else {
          this.toastr.info(data.message, 'Información');
          this.bandera = false;
        }
      }, (error: any) => {
        console.error('Error al obtener el reporte de cumpleaños Pacientes:', error);
      }
    );
  }

  sendMensaje() {
    const array = this.datosobtenidos;
    for (const element of array) {
      const parametrocorreo = element.Correo;
      const parametrocelular = element.Celular;
      const elnombre = element.NombreCompleto;
      if (parametrocorreo !== '') {
        const data = {
          email: parametrocorreo,
          nombre: elnombre
        };
        this.sendService.notificarcumple(data).subscribe(
          (response: any) => {
            this.toastr.success('Correo enviado exitosamente', 'Éxito');
          }, (error: any) => {
            console.error('Error al enviar el correo:', error);
            this.toastr.error('Error al enviar el correo', 'Error');
          }
        );
      } else {
        this.toastr.info('El paciente ' + elnombre + ' no tiene correo electrónico registrado', 'Información');
      }
      if (parametrocelular !== '') {
        if (parametrocelular.length === 9) {
          const celular = parametrocelular;
          const templateName = 'cdisac_cumpleanos_clinicadentalimagen';
          const datos: any = [elnombre];
          this.sendwhatsappService.sendMessageTemplate(celular, templateName, datos).subscribe(
            (response: any) => {
              this.toastr.success('WhatsApp enviado exitosamente', 'Éxito');
            }, (error: any) => {
              console.error('Error al enviar el WhatsApp:', error);
              this.toastr.error('Error al enviar el WhatsApp', 'Error');
            }
          );
        } else {
          this.toastr.info('El número de celular del paciente ' + elnombre + ' no es válido', 'Información');
        }
      } else {
        this.toastr.info('El paciente ' + elnombre + ' no tiene número de celular registrado', 'Información');
      }
    }
  }



}
