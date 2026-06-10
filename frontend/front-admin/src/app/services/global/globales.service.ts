import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { GlobalService } from './global.service';
import { HttpClient } from '@angular/common/http';
import { CargoUsuario } from '../../model/global/interno';
import { TipoPago, TipoUsuario } from '../../model/global/globales';

@Injectable({
  providedIn: 'root'
})
export class GlobalesService {
  apiUrl = '';
  apiUrlGeneral = '';
  apiUrlPilares = '';
  apiUrlInicidencia = '';
  apiUrlEncuesta = '';
  apiUrlRRHH = '';
  constructor(
    private http: HttpClient,
    private wasa: GlobalService
  ) {
    this.apiUrl = this.wasa.apiUrlGlobal;
    this.apiUrlGeneral = this.wasa.apiUrlGlobal + '/generales';
    this.apiUrlPilares = this.wasa.apiUrlGlobal + '/pilares';
    this.apiUrlRRHH = this.wasa.apiUrlRRHHPatriInv + '/rrhh';
  }
  // obtener todos los estados agendamiento
  getEstadosAgendamiento() {
    return this.http.get(`${this.apiUrlGeneral}/estadoagendamiento`);
  }
  // obtener todos los estados incidencia
  getEstadosIncidencia() {
    return this.http.get(`${this.apiUrlGeneral}/estadoincidencia`);
  }
  // obtener todos los estados pago
  getEstadosPago() {
    return this.http.get(`${this.apiUrlGeneral}/estadopago`);
  }
  // obtener todos los estados campania
  getEstadosCampania() {
    return this.http.get(`${this.apiUrlGeneral}/estadocampania`);
  }
  // obtener todos los estados orden de laboratorio
  getEstadosOrdendeLaboratorio() {
    return this.http.get(`${this.apiUrlGeneral}/estadoordenlaboratorio`);
  }
  // obtener todos los estados usuario
  getEstadosUsuario() {
    return this.http.get(`${this.apiUrlGeneral}/estadousuario`);
  }
  // obtener todas las fuentes de captacion de clientes
  getFuentesdeCaptacion() {
    return this.http.get(`${this.apiUrlGeneral}/fuentecaptacion`);
  }
   // obtener todos los generos
   getGeneros() {
    return this.http.get(`${this.apiUrlGeneral}/genero`);
  }
  // obtener todos los grados de instruccion
  getGradosdeInstruccion() {
    return this.http.get(`${this.apiUrlGeneral}/gradoinstruccion`);
  }
  // obtener todas relaciones familiares
  getRelacionesFamiliares() {
    return this.http.get(`${this.apiUrlGeneral}/relacion`);
  }
  // obtener todos los vinculos laborales
  getVinculaciones() {
    return this.http.get(`${this.apiUrlGeneral}/vinculacion`);
  }
  // obtener todos los tipos de afiliacion
   getTiposdeAfiliacion() {
    return this.http.get(`${this.apiUrlGeneral}/tipoafiliacion`);
  }
  // obtener todos los tipos de documento
  getTiposdeDocumento() {
    return this.http.get(`${this.apiUrlGeneral}/tipodocumento`);
  }
  // obtener todos los tipo de documento
  getTipodeDocumento(codigo: any) {
    return this.http.get(`${this.apiUrlGeneral}/tipodocumento/${codigo}`);
  }
  // obtener todos los tipos de incidencia
  getTiposdeIncidencia() {
    return this.http.get(`${this.apiUrlGeneral}/tipoincidencia`);
  }
  // obtener todos los tipos de afiliacion
  getTiposdeIngreso() {
    return this.http.get(`${this.apiUrlGeneral}/tipoingreso`);
  }
  // obtener todos los tipos de proveedor
  getTiposdeProveedor() {
    return this.http.get(`${this.apiUrlGeneral}/tipoproveedor`);
  }
  // obtener todos los tipos de campania
  getTiposdeCampania() {
    return this.http.get(`${this.apiUrlGeneral}/tipocampania`);
  }
  // obtener todos los tipos de actividad
  getTiposdeActividad() {
    return this.http.get(`${this.apiUrlGeneral}/tipoactividad`);
  }
  // obtener todos los tipos de respuesta
  getTiposdeRespuesta() {
    return this.http.get(`${this.apiUrlGeneral}/tiporespuesta`);
  }
  // obtener todos los tipos de pdf para RRHH
  getTiposPDF() {
    return this.http.get(`${this.apiUrlRRHH}/tipocpdf`);
  }
  // obtener todos los tipos de pago
  getTiposdePago() {
    return this.http.get(`${this.apiUrlGeneral}/tipopago`);
  }
  // obtener un CargoUsuario
  getTipodePago(id: string | number) {
    return this.http.get(`${this.apiUrlGeneral}/tipopago/${id}`);
  }
  // crear un CargoUsuario
  saveTipodePago( tipoPago: TipoPago) {
    return this.http.post(`${this.apiUrlGeneral}/tipopago/create`, tipoPago);
  }
  // actualizar un CargoUsuario
  updateTipodePago(id: string | number, updatedtipoPago: TipoPago): Observable<TipoPago> {
    return this.http.put(`${this.apiUrlGeneral}/tipopago/update/${id}`, updatedtipoPago);
  }
  // eliminar un TipoPago
  deleteTipodePago(id: string | number): Observable<TipoPago> {
    return this.http.delete(`${this.apiUrlGeneral}/tipopago/${id}`);
  }
  // obtener todos los tipos de usuario
  getTiposdeUsuario() {
    return this.http.get(`${this.apiUrlGeneral}/tipousuario`);
  }
  // obtener un CargoUsuario
  getTipodeUsuario(id: string | number) {
    return this.http.get(`${this.apiUrlGeneral}/tipousuario/${id}`);
  }
  // crear un CargoUsuario
  saveTipodeUsuario( tipoUsuario: TipoUsuario) {
    return this.http.post(`${this.apiUrlGeneral}/tipousuario/create`, tipoUsuario);
  }
  // actualizar un CargoUsuario
  updateTipodeUsuario(id: string | number, updatedtipoUsuario: TipoUsuario): Observable<TipoUsuario> {
    return this.http.put(`${this.apiUrlGeneral}/tipousuario/update/${id}`, updatedtipoUsuario);
  }
  // obtener todos los CargoUsuarios
  getCargoUsuarios() {
    return this.http.get(`${this.apiUrlPilares}/cargousuario`);
  }
  // obtener un CargoUsuario
  getCargoUsuario(id: string | number) {
    return this.http.get(`${this.apiUrlPilares}/cargousuario/${id}`);
  }
  // crear un CargoUsuario
  saveCargoUsuario( cargoUsuario: CargoUsuario) {
    return this.http.post(`${this.apiUrlPilares}/cargousuario/create`, cargoUsuario);
  }
  // actualizar un CargoUsuario
  updateCargoUsuario(id: string | number, updatedCargoUsuario: CargoUsuario): Observable<CargoUsuario> {
    return this.http.put(`${this.apiUrlPilares}/cargousuario/update/${id}`, updatedCargoUsuario);
  }
}
