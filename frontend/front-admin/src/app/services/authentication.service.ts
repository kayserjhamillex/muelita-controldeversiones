import { BehaviorSubject } from 'rxjs';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  private client = new BehaviorSubject<any>(this.getStoredUser());
  client$ = this.client.asObservable();
  private sedee = new BehaviorSubject<number>(0);
  sedee$ = this.sedee.asObservable();
  private tokenKey = 'TokenMuelita';
  private userKey = 'Muelita 🦷';

  loggin(client: any, rol: string) {
    const cli = JSON.stringify(client);
    this.client.next(client);
    localStorage.setItem(this.userKey, cli);
    localStorage.setItem('StateUsuario', rol);
  }

  setToken(token: string) {
    localStorage.setItem(this.tokenKey, token);
  }

  getToken(): string {
    return localStorage.getItem(this.tokenKey) || '';
  }

  logginsede(sede: any) {
    this.sedee.next(sede);
    localStorage.setItem('SedeMuelita 🦷', sede);
  }

  loggout() {
    this.client.next(null);
    localStorage.removeItem(this.userKey);
    localStorage.removeItem('StateUsuario');
    localStorage.removeItem(this.tokenKey);
  }

  loggoutsede() {
    this.sedee.next(0);
    localStorage.removeItem('SedeMuelita 🦷');
  }

  isLoggedIn(): boolean {
    const usuario = localStorage.getItem(this.userKey);
    return !!usuario && usuario.trim() !== '';
  }

  private getStoredUser(): any {
    const storedUser = localStorage.getItem(this.userKey);
    return storedUser ? JSON.parse(storedUser) : null;
  }
}
