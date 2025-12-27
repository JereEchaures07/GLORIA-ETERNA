import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Producto } from '../model/producto.model';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FavoritosService {

  // ============================================================
  // 🔹 FAVORITOS LOCAL (FrontEnd)
  // ============================================================

  private favoritossubject = new BehaviorSubject<
    { producto: Producto; cantidad: number }[]
  >([]);

  favoritos$ = this.favoritossubject.asObservable();

  private isBrowser: boolean;

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  // ➕ Agregar o aumentar cantidad en favoritos (solo frontend)
  agregarfavoritos(producto: Producto): void {
    const productos = this.favoritossubject.getValue();
    const encontrado = productos.find(p => p.producto.id === producto.id);

    if (encontrado) {
      encontrado.cantidad++;
      this.favoritossubject.next([...productos]);
    } else {
      this.favoritossubject.next([
        ...productos,
        { producto, cantidad: 1 }
      ]);
    }
  }

  // ❌ Eliminar un producto del frontend
  eliminarDeFavoritos(productoId: number): void {
    const productos = this.favoritossubject
      .getValue()
      .filter(p => p.producto.id !== productoId);

    this.favoritossubject.next(productos);
  }

  // 🗑️ Vaciar lista local
  vaciarFavoritosLocal(): void {
    this.favoritossubject.next([]);
  }

  // ============================================================
  // 🔹 FAVORITOS BACKEND (API)
  // ============================================================

  // ✅ API DESDE ENVIRONMENT
  private apiUrl = `${environment.apiUrl}/favoritos`;

  // Headers con token JWT
  private getAuthHeaders(): HttpHeaders {
    if (!this.isBrowser) {
      return new HttpHeaders({ 'Content-Type': 'application/json' });
    }

    const token = localStorage.getItem('token') || '';

    return new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    });
  }

  // ------------------------------------------------------------
  // 📌 GET /favoritos → obtener favoritos del usuario
  // ------------------------------------------------------------
  obtenerFavoritos(): Observable<any> {
    return this.http.get(this.apiUrl, {
      headers: this.getAuthHeaders()
    });
  }

  // ------------------------------------------------------------
  // 📌 PUT /favoritos/cantidad/:idFavorito → actualizar cantidad
  // ------------------------------------------------------------
  actualizarCantidad(idFavorito: number, cantidad: number): Observable<any> {
    return this.http.put(
      `${this.apiUrl}/cantidad/${idFavorito}`,
      { cantidad },
      { headers: this.getAuthHeaders() }
    );
  }

  // ------------------------------------------------------------
  // 📌 DELETE /favoritos/eliminar/:idFavorito
  // ------------------------------------------------------------
  eliminarFavorito(idFavorito: number): Observable<any> {
    return this.http.delete(
      `${this.apiUrl}/eliminar/${idFavorito}`,
      { headers: this.getAuthHeaders() }
    );
  }

  // ------------------------------------------------------------
  // 📌 DELETE /favoritos/vaciar
  // ------------------------------------------------------------
  vaciarFavoritos(): Observable<any> {
    return this.http.delete(
      `${this.apiUrl}/vaciar`,
      { headers: this.getAuthHeaders() }
    );
  }
}
