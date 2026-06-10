import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { Auditoria } from '../model/auditoria';
import { HttpClient } from '@angular/common/http';
import { GlobalService } from './global/global.service';

@Injectable({
  providedIn: 'root'
})
export class AuditoriaService {
  apiUrl = '';
  constructor(
    private http: HttpClient,
    private global: GlobalService
  ) {
    this.apiUrl = this.global.apiUrlAgendamiento + '/pilar/auditoria';
  }

  private obtenerUsuarioId(): number {
    const token: any = localStorage.getItem('Muelita 🦷');
    const client: any = JSON.parse(token.toString());
    const codigo: any = +client.id;
    // Aquí puedes implementar la lógica para obtener el ID del usuario actual
    // Por ejemplo, desde un servicio de autenticación o almacenamiento local
    return codigo; // Cambia esto según tu implementación
  }
  crearAuditoria(auditoria: Partial<Auditoria>) {
    // Puedes completar aquí los campos comunes, como la fecha o el usuario
    const auditoriaCompleta: Auditoria = {
      UsuarioId: auditoria.UsuarioId || this.obtenerUsuarioId(),
      Registroid: auditoria.Registroid || 0,
      Accion: auditoria.Accion || '',
      Tabla: auditoria.Tabla || '',
      Resumen: auditoria.Resumen || '',
      Detalle: auditoria.Detalle || '',
      Interaccion: new Date()
    };
    return this.http.post(`${this.apiUrl}/create`, auditoriaCompleta,
      { headers: this.global.getHeadersAgendamiento() }
    );
  }

  getauditorias() {
    return this.http.get(`${this.apiUrl}`,
      { headers: this.global.getHeadersAgendamiento() }
    );
  }

  getauditoriabyuser(parametro: string | number) {
    return this.http.get(`${this.apiUrl}/search/usuario/${parametro}`,
      { headers: this.global.getHeadersAgendamiento() }
    );
  }

  getauditoriabycodigo(parametro: string | number) {
    return this.http.get(`${this.apiUrl}/search/codigo/${parametro}`,
      { headers: this.global.getHeadersAgendamiento() }
    );
  }

  getauditoria(id: string | number) {
    return this.http.get(`${this.apiUrl}/${id}`,
      { headers: this.global.getHeadersAgendamiento() }
    );
  }

    // saveauditoria(auditoria: Auditoria) {
  //     { headers: this.global.getHeadersAgendamiento() }
  //   );
  // }

  deleteauditoria(id: string) {
    return this.http.delete(`${this.apiUrl}/${id}`,
      { headers: this.global.getHeadersAgendamiento() }
    );
  }

  updateUsuario(id: string | number, updatedAuditoria: Auditoria): Observable<Auditoria> {
    return this.http.put(`${this.apiUrl}/update/${id}`, updatedAuditoria,
      { headers: this.global.getHeadersAgendamiento() }
    );
  }
}
