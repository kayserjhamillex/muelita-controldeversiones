import { Observable } from 'rxjs';
import { Usuario } from '../model/usuario';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { GlobalService } from './global/global.service';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
apiUrl = '';
  constructor(
    private http: HttpClient,
    private wasa: GlobalService
  ) {
    this.apiUrl = this.wasa.apiUrlAgendamiento + '/pilar/usuario';
  }
  // obtener todos los Usuarios
  getUsuarios() {
    const fechitanumber = new Date().getTime();
    return this.http.get(`${this.apiUrl}?_t=${fechitanumber}`,
      { headers: this.wasa.getHeadersAgendamiento() }
    );
  }
  // obtener un Usuario segun Id
  getUsuario(id: string | number) {
    const fechitanumber = new Date().getTime();
    return this.http.get(`${this.apiUrl}/${id}?_t=${fechitanumber}`,
      { headers: this.wasa.getHeadersAgendamiento() }
    );
  }
  // busqueda por correo
  getSearchEmail(correo: string) {
    const fechitanumber = new Date().getTime();
    return this.http.get(`${this.apiUrl}/buscar/correo/${correo}?_t=${fechitanumber}`,
      { headers: this.wasa.getHeadersAgendamiento() }
    );
  }
  // busqueda por celular
  getSearchPhone(celular: string) {
    const fechitanumber = new Date().getTime();
    return this.http.get(`${this.apiUrl}/buscar/celular/${celular}?_t=${fechitanumber}`,
      { headers: this.wasa.getHeadersAgendamiento() }
    );
  }
  // busqueda por documento
  getSearchDoc(documento: string) {
    const fechitanumber = new Date().getTime();
    return this.http.get(`${this.apiUrl}/buscar/documento/${documento}?_t=${fechitanumber}`,
      { headers: this.wasa.getHeadersAgendamiento() }
    );
  }
  // filtrar por tipo documento
  getFilterTipoDocumento(tipodocumento: string | number) {
    const fechitanumber = new Date().getTime();
    return this.http.get(`${this.apiUrl}/filtrar/tipodocumento/${tipodocumento}?_t=${fechitanumber}`,
      { headers: this.wasa.getHeadersAgendamiento() }
    );
  }
  // filtrar por genero
  getFilterGenero(genero: string | number) {
    const fechitanumber = new Date().getTime();
    return this.http.get(`${this.apiUrl}/filtrar/genero/${genero}?_t=${fechitanumber}`,
      { headers: this.wasa.getHeadersAgendamiento() }
    );
  }
  // filtrar por tipo usuario
  getFilterTipoUsuario(tipousuario: string | number) {
    const fechitanumber = new Date().getTime();
    return this.http.get(`${this.apiUrl}/filtrar/tipousuario/${tipousuario}?_t=${fechitanumber}`,
      { headers: this.wasa.getHeadersAgendamiento() }
    );
  }
  // filtrar por estado
  getFilterEstado(estado: string | number) {
    const fechitanumber = new Date().getTime();
    return this.http.get(`${this.apiUrl}/filtrar/estado/${estado}?_t=${fechitanumber}`,
      { headers: this.wasa.getHeadersAgendamiento() }
    );
  }
  // filtrar por vinculacion
  getFilterVinculacion(vinculacion: string | number) {
    const fechitanumber = new Date().getTime();
    return this.http.get(`${this.apiUrl}/filtrar/vinculacion/${vinculacion}?_t=${fechitanumber}`,
      { headers: this.wasa.getHeadersAgendamiento() }
    );
  }
  // filtrar por sede
  getFilterSede(sede: string | number) {
    const fechitanumber = new Date().getTime();
    return this.http.get(`${this.apiUrl}/filtrar/sede/${sede}?_t=${fechitanumber}`,
      { headers: this.wasa.getHeadersAgendamiento() }
    );
  }
  // filtrar por sede
  getFilterOdontologosSede(sede: string | number) {
    const fechitanumber = new Date().getTime();
    return this.http.get(`${this.apiUrl}/filtrar/odontologos/${sede}?_t=${fechitanumber}`,
      { headers: this.wasa.getHeadersAgendamiento() }
    );
  }
  // borrar un Usuario segun Id
  deleteUsuario(id: string) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  // crear un Usuario
    saveUsuario( usuario: Usuario) {
    return this.http.post(`${this.apiUrl}/create`, usuario,
      { headers: this.wasa.getHeadersAgendamiento() }
    );
  }
  // actualizar un Usuario segun Id
  updateUsuario(id: string|number, updatedUsuario: Usuario): Observable<Usuario> {
    return this.http.put(`${this.apiUrl}/update/${id}`, updatedUsuario,
      { headers: this.wasa.getHeadersAgendamiento() }
    );
  }
}
