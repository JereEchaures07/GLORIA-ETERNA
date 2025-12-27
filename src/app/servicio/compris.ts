import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Compris {

  // ✅ API BASE DESDE ENVIRONMENT
  private apiUrl = environment.apiUrl;

  private isBrowser: boolean;

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  finalizarCompra(data: any): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/compras/finalizar`,
      data,
      { headers: this.getAuthHeaders() }
    );
  }

  crearCompra(data: {
    id_usuario: number;
    productos: {
      id_productos: number;
      cantidad: number;
      precio: number;
    }[];
  }): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/compras`,
      data,
      { headers: this.getAuthHeaders() }
    );
  }

  obtenerCompras(): Observable<any> {
    return this.http.get(
      `${this.apiUrl}/compras`,
      { headers: this.getAuthHeaders() }
    );
  }

  obtenerTicket(idCompra: number): Observable<any> {
    return this.http.get(
      `${this.apiUrl}/tickets/compra/${idCompra}`,
      { headers: this.getAuthHeaders() }
    );
  }

  private getAuthHeaders(): HttpHeaders {
    if (!this.isBrowser) {
      return new HttpHeaders({ 'Content-Type': 'application/json' });
    }

    const token = localStorage.getItem('token') || '';

    return new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    });
  }
}
