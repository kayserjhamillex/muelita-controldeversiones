import { HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthenticationService } from '../authentication.service';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class GlobalService {
  public apiUrlGlobal = environment.apiUrl;
  public apiUrlAgendamiento = environment.apiUrl;
  public apiUrlEconomia = environment.apiUrl;
  public apiUrlRRHHPatriInv = environment.apiUrl;
  public apiUrlCampLabRad = environment.apiUrl;
  public apiUrlHC = environment.apiUrl;
  public apiUrlCorreo = environment.apiUrlCorreo;
  public apiUrlWhatsapp = environment.apiUrlWhatsapp;
  public apiUrlUpload = environment.apiUrlUpload;

  constructor(private auth: AuthenticationService) {}

  private getAuthHeaders(): HttpHeaders {
    const token = this.auth.getToken();
    let headers = new HttpHeaders({
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0',
      'Content-Type': 'application/json'
    });
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  }

  public getHeadersGlobal(): HttpHeaders { return this.getAuthHeaders(); }
  public getHeadersAgendamiento(): HttpHeaders { return this.getAuthHeaders(); }
  public getHeadersHC(): HttpHeaders { return this.getAuthHeaders(); }
  public getHeadersEconomia(): HttpHeaders { return this.getAuthHeaders(); }
  public getHeadersRRHHPatriInv(): HttpHeaders { return this.getAuthHeaders(); }
  public getHeadersCampLabRad(): HttpHeaders { return this.getAuthHeaders(); }

  getedad(fecha: Date) {
    const FechaActual = new Date();
    const FechaNacimiento = new Date(fecha);
    const dia = FechaNacimiento.getDate();
    const mes = FechaNacimiento.getMonth() + 1;
    const ano = FechaNacimiento.getFullYear();
    const ahora_ano = FechaActual.getFullYear();
    const ahora_mes = FechaActual.getMonth() + 1;
    const ahora_dia = FechaActual.getDate();
    let edad = ahora_ano - ano;
    if (ahora_mes < mes) edad--;
    if ((mes === ahora_mes) && (ahora_dia < dia)) edad--;
    let meses = 0;
    if (ahora_mes > mes && dia > ahora_dia) meses = ahora_mes - mes - 1;
    else if (ahora_mes > mes) meses = ahora_mes - mes;
    if (ahora_mes < mes && dia < ahora_dia) meses = 12 - (mes - ahora_mes);
    else if (ahora_mes < mes) meses = 12 - (mes - ahora_mes + 1);
    if (ahora_mes === mes && dia > ahora_dia) meses = 11;
    let dias = 0;
    if (ahora_dia > dia) dias = ahora_dia - dia;
    if (ahora_dia < dia) {
      const ultimoDiaMes = new Date(ahora_ano, ahora_mes - 1, 0);
      dias = ultimoDiaMes.getDate() - (dia - ahora_dia);
    }
    return edad + ' años, ' + meses + ' meses y ' + dias + ' días';
  }

  generarCodigo(longitud: number): string {
    const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+{}[]';
    let codigo = '';
    const array = new Uint32Array(longitud);
    crypto.getRandomValues(array);
    for (let i = 0; i < longitud; i++) {
      codigo += caracteres[array[i] % caracteres.length];
    }
    return codigo;
  }

  getcodigopatrimonial(marca: string, nombre: string, color: string, serie: string): string {
    const fecha = new Date();
    const fechanumero = fecha.getTime().toString();
    const fechasinceros = fechanumero.split('0')[0];
    return marca.substring(0, 2).toUpperCase() +
      nombre.substring(0, 2).toUpperCase() +
      color.substring(0, 2).toUpperCase() +
      serie.substring(0, 2).toUpperCase() + fechasinceros;
  }
}
