import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Producto } from '../model/producto.model';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CarritoService {

  // ✅ URL BASE DESDE ENVIRONMENT
  private api = `${environment.apiUrl}/carrito`;

  private carritoSubject = new BehaviorSubject<
    { producto: Producto; cantidad: number; id_detalle: number }[]
  >([]);

  carrito$ = this.carritoSubject.asObservable();

  private isBrowser: boolean;

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    if (this.isBrowser) {
      this.cargarCarritoDesdeAPI();
    }
  }

  private getToken(): string | null {
    if (!this.isBrowser) return null;
    return localStorage.getItem('token');
  }

  private getHeaders(): HttpHeaders {
    const token = this.getToken();
    return new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: token ? `Bearer ${token}` : '',
    });
  }

  // ============================================================
  // CARGAR CARRITO
  // ============================================================
  private cargarCarritoDesdeAPI(): void {
    const token = this.getToken();
    if (!token) return;

    this.http.get<any[]>(this.api, { headers: this.getHeaders() })
      .subscribe({
        next: (items) => {
          const convertidos = items.map(i => ({
            id_detalle: i.id_detalle_carrito,
            producto: {
              id: i.id_productos,
              nombre: i.nombre,
              descripcion: i.descripcion,
              precio: i.precio_unitario,
              imagen: i.imagen,
              stock: i.stock,
              categoria: i.categoria ?? null,
              talle: i.talle ?? null
            },
            cantidad: i.cantidad
          }));

          this.carritoSubject.next(convertidos);
        },
        error: (err) => console.error('Error al cargar carrito', err)
      });
  }

  // ============================================================
  // AGREGAR PRODUCTO
  // ============================================================
  agregarAlCarrito(producto: Producto): void {
    const token = this.getToken();
    if (!token) return;

    this.http.post(
      `${this.api}/agregar`,
      {
        id_producto: producto.id,
        cantidad: 1,
        precio_unitario: producto.precio,
        talle: producto.talle
      },
      { headers: this.getHeaders() }
    ).subscribe({
      next: () => this.cargarCarritoDesdeAPI(),
      error: (err) => console.error('Error al agregar producto', err)
    });
  }

  // ============================================================
  // ELIMINAR PRODUCTO
  // ============================================================
  eliminarCarrito(id_detalle: number): void {
    const actual = this.carritoSubject.getValue();
    this.carritoSubject.next(actual.filter(p => p.id_detalle !== id_detalle));

    const token = this.getToken();
    if (!token) return;

    this.http.delete(`${this.api}/eliminar/${id_detalle}`, {
      headers: this.getHeaders()
    }).subscribe({
      next: () => this.cargarCarritoDesdeAPI(),
      error: (err) => console.error('Error al eliminar producto', err)
    });
  }

  // ============================================================
  // VACIAR CARRITO
  // ============================================================
  vaciarCarrito(): void {
    const token = this.getToken();
    if (!token) return;

    this.http.delete(`${this.api}/vaciar`, {
      headers: this.getHeaders()
    }).subscribe({
      next: () => this.carritoSubject.next([]),
      error: (err) => console.error('Error al vaciar carrito', err)
    });
  }

  // ============================================================
  // ACTUALIZAR CANTIDAD
  // ============================================================
  actualizarCantidad(id_detalle: number, nuevaCantidad: number): void {
    const productos = this.carritoSubject.getValue();

    this.carritoSubject.next(
      productos.map(item =>
        item.id_detalle === id_detalle
          ? { ...item, cantidad: nuevaCantidad }
          : item
      )
    );

    const token = this.getToken();
    if (!token) return;

    this.http.put(
      `${this.api}/actualizar/${id_detalle}`,
      { cantidad: nuevaCantidad },
      { headers: this.getHeaders() }
    ).subscribe({
      next: () => this.cargarCarritoDesdeAPI(),
      error: (err) => console.error('Error al actualizar cantidad', err)
    });
  }

  obtenerProductos() {
    return this.carritoSubject.getValue();
  }

  obtenerTotal(): number {
    return this.carritoSubject
      .getValue()
      .reduce((acc, item) => acc + item.producto.precio * item.cantidad, 0);
  }
}
