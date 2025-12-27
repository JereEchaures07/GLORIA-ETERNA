import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Producto } from '../../model/producto.model';
import { CarritoService } from '../../servicio/carrito';
import Swal from 'sweetalert2';
import { FavoritosService } from '../../servicio/favoritos';
import { Product } from '../../servicio/product';


@Component({
  selector: 'app-tienda',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tienda.component.html',
  styleUrls: ['./tienda.component.css']
})
export class TiendaComponent implements OnInit {

  productos: Producto[] = [];
  productosFiltrados: Producto[] = [];
  destacados: Producto[] = [];
  visibles: number = 3;

  busqueda: string = "";
  categoriaSeleccionada: string = "";
  precioMin: number | null = null;
  precioMax: number | null = null;

  indexCarrusel = 0;
  categorias: string[] = [];

  constructor(
    public carritoService: CarritoService,
    public favoritoService: FavoritosService,
    private productService: Product,

  ) {}

  ngOnInit(): void {
    this.productService.obtenerProductos().subscribe({
      next: (data) => {
        this.productos = data;

        const categoriasFijas = ["Argentina", "River Plate", "Boca Juniors", "Resto del Mundo"];

        const categoriasBD = this.productos
          .map(p => p.categoria)
          .filter((c): c is string => typeof c === 'string' && c.trim() !== '');

        this.categorias = [...new Set([...categoriasFijas, ...categoriasBD])];

        this.productosFiltrados = [...this.productos];
        this.destacados = this.productos.filter(p => p.destacado === 1);
      },
      error: (err) => console.error('Error cargando productos:', err)
    });
  }

  usuarioLogueado(): boolean {
    return !!localStorage.getItem('token');
  }

  mostrarLoginAlert() {
    Swal.fire({
      title: 'Debes iniciar sesión',
      text: 'Para agregar productos al carrito o a favoritos, primero inicia sesión.',
      icon: 'info',
      confirmButtonText: 'Iniciar sesión',
      showCancelButton: true,
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#4a9cff',
      cancelButtonColor: '#aaa',
      background: '#0d0d0d',
      color: '#fff'
    }).then(result => {
      if (result.isConfirmed) window.location.href = '/login';
    });
  }

  // =====================================================
  // PERFECTO PARA TU MODELO (talle?: string / jugador?: string)
  // =====================================================
  agregar(producto: Producto) {
    if (!this.usuarioLogueado()) return this.mostrarLoginAlert();

    const talles = ["S", "M", "L", "XL", "XXL"];

    Swal.fire({
  title: `${producto.nombre}`,
  html: `
    <p><b>$${producto.precio}</b></p>
    <div style="text-align:left; margin-top:15px;"><b>TALLE</b></div>
    <div id="talles-container" style="display:flex; gap:10px; justify-content:center; margin-top:5px;">
      ${talles.map((t: string) => `
        <button class="talle-btn" data-value="${t}"
          style="padding:6px 12px; border:1px solid #ccc; background:#fff; color:#000; border-radius:4px; cursor:pointer;">
          ${t}
        </button>`).join("")}
    </div>
    ${producto.jugador ? `
      <div style="text-align:left; margin-top:20px;"><b>Jugador</b></div>
      <p>${producto.jugador}</p>
    ` : ""}
  `,
  confirmButtonText: 'Agregar al carrito',
  width: '420px',
  background: '#0d0d0d',
  color: '#fff',

  didOpen: () => {
    document.querySelectorAll('.talle-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.talle-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        btn.setAttribute("style",
          "padding:6px 12px; border:2px solid #000; background:#ffe066; color:#000; border-radius:4px; cursor:pointer;");
      });
    });
  },

  preConfirm: () => {
    const talle = (document.querySelector('.talle-btn.selected') as HTMLElement)?.dataset?.['value'];
    if (!talle) {
      Swal.showValidationMessage("Debes seleccionar un talle");
      return false;
    }
    return { talle };
  }
}).then(result => {
  if (result.isConfirmed) {
    const { talle } = result.value;
    const item = { ...producto, talle: talle };
    this.carritoService.agregarAlCarrito(item);

    Swal.fire({
      icon: 'success',
      title: '¡Agregado!',
      text: `${producto.nombre} (Talle ${talle}) agregado al carrito.`,
      confirmButtonColor: '#4a9cff',
      background: '#0d0d0d',
      color: '#fff'
    });
  }
});
  }

  agregarFav(producto: Producto) {
    if (!this.usuarioLogueado()) return this.mostrarLoginAlert();

    this.favoritoService.agregarfavoritos(producto);

    Swal.fire({
  title: '¡Agregado a favoritos!',
  html: `El artículo <b>${producto.nombre}</b> fue añadido a favoritos.`,
  icon: 'success',
  confirmButtonColor: '#4a9cff',
  background: '#0d0d0d',
  color: '#fff'
});
  }

  prev() {
    if (this.destacados.length === 0) return;
    this.indexCarrusel =
      this.indexCarrusel === 0 ? this.destacados.length - 1 : this.indexCarrusel - 1;
  }

  next() {
    if (this.destacados.length === 0) return;
    this.indexCarrusel =
      this.indexCarrusel === this.destacados.length - 1 ? 0 : this.indexCarrusel + 1;
  }

  filtrar() {
    const q = this.busqueda.toLowerCase();

    this.productosFiltrados = this.productos.filter(p => {
      return (
        (p.nombre.toLowerCase().includes(q) ||
          p.descripcion.toLowerCase().includes(q)) &&
        (!this.categoriaSeleccionada || p.categoria === this.categoriaSeleccionada) &&
        (this.precioMin === null || p.precio >= this.precioMin) &&
        (this.precioMax === null || p.precio <= this.precioMax)
      );
    });
  }
}
