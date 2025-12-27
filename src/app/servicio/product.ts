import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class Product {

  // ✅ API desde environment
  private apiUrl = `${environment.apiUrl}/products`;

  private isBrowser: boolean;

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  // ============================================================
  // OBTENER TODOS LOS PRODUCTOS (GET)
  // ============================================================
  obtenerProductos(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl, {
      headers: this.getAuthHeaders(false)
    });
  }

  // ============================================================
  // CREAR PRODUCTO (POST con JSON)
  // ============================================================
  crearProducto(data: any): Observable<any> {
    data.destacado = Number(data.destacado);
    data.oferta = Number(data.oferta);
    data.novedades = Number(data.novedades);

    return this.http.post(this.apiUrl, data, {
      headers: this.getAuthHeaders(true)
    });
  }

  // ============================================================
  // ACTUALIZAR PRODUCTO (PUT con JSON)
  // ============================================================
  actualizarProducto(id: number, data: any): Observable<any> {
    data.destacado = Number(data.destacado);
    data.oferta = Number(data.oferta);
    data.novedades = Number(data.novedades);

    return this.http.put(`${this.apiUrl}/${id}`, data, {
      headers: this.getAuthHeaders(true)
    });
  }

  // ============================================================
  // ELIMINAR PRODUCTO (DELETE)
  // ============================================================
  eliminarProducto(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, {
      headers: this.getAuthHeaders(false)
    });
  }

  // ============================================================
  // HEADERS
  // ============================================================
  private getAuthHeaders(json: boolean = true): HttpHeaders {
    if (!this.isBrowser) {
      return new HttpHeaders({ 'Content-Type': 'application/json' });
    }

    const token = localStorage.getItem('token') || '';

    let headers: any = {
      Authorization: `Bearer ${token}`
    };

    if (json) {
      headers['Content-Type'] = 'application/json';
    }

    return new HttpHeaders(headers);
  }
}
