import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TicketService {

  // ✅ URL base desde environment
  private apiUrl = environment.apiUrl;

  private isBrowser: boolean;

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  // ---------------------------------------------------------
  // HEADERS DE AUTORIZACIÓN
  // ---------------------------------------------------------
  private getHeaders() {
    if (!this.isBrowser) {
      return { headers: new HttpHeaders() };
    }

    const token = localStorage.getItem('token') || '';

    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`
      })
    };
  }

  // ---------------------------------------------------------
  // OBTENER TICKET POR ID DE COMPRA
  // GET /ticket/compra/:idCompra
  // ---------------------------------------------------------
  obtenerPorCompra(idCompra: number): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}/ticket/compra/${idCompra}`,
      this.getHeaders()
    );
  }

  // ---------------------------------------------------------
  // DESCARGAR PDF DEL TICKET
  // GET /ticket/:numeroTicket
  // ---------------------------------------------------------
  descargar(numeroTicket: string): Observable<Blob> {
    return this.http.get(
      `${this.apiUrl}/ticket/${numeroTicket}`,
      {
        responseType: 'blob'
      }
    );
  }
}
