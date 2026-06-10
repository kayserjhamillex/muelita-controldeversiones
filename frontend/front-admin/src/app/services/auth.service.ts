import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { GlobalService } from './global/global.service';
import { ResetPassword, Usuario, UsuarioCodigo, UsuarioPassword } from '../model/usuario';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private ownerId = 2;
  apiUrl = '';
  theuser: Usuario = {
    id: 0, Nombre: '', Apellido: '', Correo: '', Celular: '', Documento: '',
    Colegiatura: '', FechaNacimiento: new Date(), Contrasenia: '', Codigo: '',
    Foto: '', GeneroId: 0, SedeId: 0, TipoDocumentoId: 0, TipoUsuarioId: 0, EstadoId: 0, VinculacionId: 0
  };
  constructor(
    private router: Router,
    private http: HttpClient,
    private wasa: GlobalService,
  ) {
    this.apiUrl = this.wasa.apiUrlAgendamiento + '/pilar/auth';
  }

  getlogin(correo: string, contra: string) {
    return this.http.post(`${this.apiUrl}/loginemail`, { correo, contrasenia: contra });
  }

  getloginbycelu(celular: string, contra: string) {
    return this.http.post(`${this.apiUrl}/logincelu`, { celular, contrasenia: contra });
  }

  getloginbydocument(documento: string, contra: string) {
    return this.http.post(`${this.apiUrl}/loginnrdocumento`, { nrodocumento: documento, contrasenia: contra });
  }

  generarcodigo(correo: string) {
    const fechitanumber = new Date().getTime();
    return this.http.get(`${this.apiUrl}/generar-codigo/${correo}?_t=${fechitanumber}`,
      { headers: this.wasa.getHeadersAgendamiento() }
    );
  }

  verificarcodigo(correoycodigo: UsuarioCodigo): Observable<UsuarioCodigo> {
    return this.http.post(`${this.apiUrl}/verificar-codigo`, correoycodigo,
      { headers: this.wasa.getHeadersAgendamiento() }
    );
  }

  resetusuariocontra(id: string | number, updatecontra: ResetPassword): Observable<ResetPassword> {
    return this.http.put(`${this.apiUrl}/reset-password/${id}`, updatecontra,
      { headers: this.wasa.getHeadersAgendamiento() }
    );
  }

  updateusuariocontra(id: string | number, updatecontra: UsuarioPassword): Observable<UsuarioPassword> {
    return this.http.put(`${this.apiUrl}/recover-password/${id}`, updatecontra,
      { headers: this.wasa.getHeadersAgendamiento() }
    );
  }

  getUserId(): number {
    const token: string | null = localStorage.getItem('Muelita 🦷');
    if (token !== null) {
      const client = JSON.parse(token.toString());
      this.theuser = client;
      return client.id || 0;
    }
    return 0;
  }

  isOwner(): boolean {
    return this.getUserId() === this.ownerId;
  }

  getUserRol(): number {
    const token: string | null = localStorage.getItem('Muelita 🦷');
    if (token !== null) {
      const client = JSON.parse(token.toString());
      this.theuser = client;
      return Number(this.theuser.TipoUsuarioId) || 0;
    }
    return 0;
  }

  hasAnyRole(allowedRoles: number[]): boolean {
    return allowedRoles.includes(this.getUserRol());
  }
}
