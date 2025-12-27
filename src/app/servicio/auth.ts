import { Injectable, Inject, PLATFORM_ID, EventEmitter } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  // URL backend (usa environment)
  private apiUrl = environment.apiUrl;

  // Saber si estamos en navegador
  private isBrowser: boolean;

  // Evento login
  loginEvent = new EventEmitter<void>();

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  // =====================================================
  // LOGIN
  // =====================================================
  login(usuario: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/users/login`, usuario).pipe(
      tap((respuesta: any) => {

        if (!this.isBrowser) return;

        // Token
        localStorage.setItem('token', respuesta.token);

        // Usuario completo
        localStorage.setItem('usuario', JSON.stringify(respuesta.usuario));

        // Rol limpio (por compatibilidad)
        const rolLimpio = respuesta.usuario?.rol?.replace(/'/g, '');
        if (rolLimpio) {
          localStorage.setItem('rol', rolLimpio);
        }

        // Notificar login
        this.loginEvent.emit();
      })
    );
  }

  // =====================================================
  // REGISTER
  // =====================================================
  register(usuario: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/users/registro`, usuario);
  }

  // =====================================================
  // LOGOUT
  // =====================================================
  logout(): void {
    if (!this.isBrowser) return;

    localStorage.removeItem('token');
    localStorage.removeItem('rol');
    localStorage.removeItem('usuario');
  }

  // =====================================================
  // TOKEN
  // =====================================================
  getToken(): string | null {
    if (!this.isBrowser) return null;
    return localStorage.getItem('token');
  }

  // =====================================================
  // USUARIO
  // =====================================================
  getUsuario(): any {
    if (!this.isBrowser) return null;

    const raw = localStorage.getItem('usuario');

    if (!raw || raw === 'undefined' || raw === 'null') {
      return null;
    }

    try {
      return JSON.parse(raw);
    } catch {
      console.warn('JSON inválido en usuario, limpiando storage');
      localStorage.removeItem('usuario');
      return null;
    }
  }

  // =====================================================
  // LOGIN STATUS
  // =====================================================
  isLoggedIn(): boolean {
    if (!this.isBrowser) return false;
    return !!localStorage.getItem('token');
  }

  // =====================================================
  // ES ADMIN
  // =====================================================
  esAdmin(): boolean {
    const usuario = this.getUsuario();
    return usuario?.rol === 'admin' || usuario?.role === 'admin';
  }
}
