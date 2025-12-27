import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Producto } from '../../model/producto.model';
import { CarritoService } from '../../servicio/carrito';
import Swal from 'sweetalert2';
import { FavoritosService } from '../../servicio/favoritos';
import { Product } from '../../servicio/product';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy {

  // ===============================
  // DESTACADOS
  // ===============================
  destacados: Producto[] = [];
  indexCarrusel: number = 0;
  visibles: number = 3;

  // ===============================
  // OFERTAS
  // ===============================
  ofertas: Producto[] = [];
  indexCarruselOfertas: number = 0;

  // ===============================
  // NOVEDADES
  // ===============================
  novedades: Producto[] = [];
  indexCarruselNovedades: number = 0;

  // ===============================
  // Carousel principal
  // ===============================
  imagenesCarousel: string[] = [
    'https://img.beteve.cat/wp-content/uploads/2022/12/messi-foto-mundial.jpg',
    'https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/6915b3d4-1411-4967-a1a6-fe72331a952c/2022.12.02-OTD-Kaka-Interna7.jpg',
    'https://cdn.plus.fifa.com/images/public/cms/3f/73/85/12/3f738512-a20c-4230-9e48-260912996398.jpg?width=1200&height=630',
    'https://media-cldnry.s-nbcnews.com/image/upload/t_fit-760w,f_auto,q_auto:best/rockcms/2023-10/Maradona-1994-560ceb.jpg'
  ];

  indexCarouselPrincipal: number = 0;
  autoScrollInterval: any;

  constructor(
    private carritoService: CarritoService,
    private favoritosService: FavoritosService,
    private productService: Product
  ) {}

  ngOnInit(): void {
    this.productService.obtenerProductos().subscribe({
      next: (productos: Producto[]) => {
        // DESTACADOS
        this.destacados = productos.filter(p => p.destacado === 1);
        // OFERTAS
        this.ofertas = productos.filter(p => p.oferta === 1);
        // NOVEDADES
        this.novedades = productos.filter(p => p.novedades === 1);
      },
      error: (err) => console.error('Error al cargar productos', err)
    });

    // Carousel automático cada 3 segundos
    this.autoScrollInterval = setInterval(() => this.nextCarousel(), 3000);
  }

  ngOnDestroy(): void {
    if (this.autoScrollInterval) clearInterval(this.autoScrollInterval);
  }

  // ===============================
  // Carousel principal
  // ===============================
  prevCarousel() {
    this.indexCarouselPrincipal =
      this.indexCarouselPrincipal === 0
        ? this.imagenesCarousel.length - 1
        : this.indexCarouselPrincipal - 1;
  }

  nextCarousel() {
    this.indexCarouselPrincipal =
      (this.indexCarouselPrincipal + 1) % this.imagenesCarousel.length;
  }

  goToSlide(index: number) {
    this.indexCarouselPrincipal = index;
  }

  // ===============================
  // Carrusel DESTACADOS
  // ===============================
  prev() {
    if (this.destacados.length === 0) return;
    this.indexCarrusel =
      this.indexCarrusel === 0
        ? this.destacados.length - this.visibles
        : this.indexCarrusel - 1;
  }

  next() {
    if (this.destacados.length === 0) return;
    this.indexCarrusel =
      this.indexCarrusel === this.destacados.length - this.visibles
        ? 0
        : this.indexCarrusel + 1;
  }

  // ===============================
  // Carrusel OFERTAS
  // ===============================
  prevOfertas() {
    if (this.ofertas.length === 0) return;
    this.indexCarruselOfertas =
      this.indexCarruselOfertas === 0
        ? this.ofertas.length - this.visibles
        : this.indexCarruselOfertas - 1;
  }

  nextOfertas() {
    if (this.ofertas.length === 0) return;
    this.indexCarruselOfertas =
      this.indexCarruselOfertas === this.ofertas.length - this.visibles
        ? 0
        : this.indexCarruselOfertas + 1;
  }

  // ===============================
  // Carrusel NOVEDADES
  // ===============================
  prevNovedades() {
    if (this.novedades.length === 0) return;
    this.indexCarruselNovedades =
      this.indexCarruselNovedades === 0
        ? this.novedades.length - this.visibles
        : this.indexCarruselNovedades - 1;
  }

  nextNovedades() {
    if (this.novedades.length === 0) return;
    this.indexCarruselNovedades =
      this.indexCarruselNovedades === this.novedades.length - this.visibles
        ? 0
        : this.indexCarruselNovedades + 1;
  }

  // ===============================
  // Login
  // ===============================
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

  // ===============================
  // AGREGAR AL CARRITO
  // ===============================
  agregar(producto: Producto) {

    if (!this.usuarioLogueado()) return this.mostrarLoginAlert();

    const talles = ["S", "M", "L", "XL", "XXL"];

    Swal.fire({
      title: `${producto.nombre}`,
      html: `
        <p><b>$${producto.precio}</b></p>

        <div style="text-align:left; margin-top:15px;"><b>TALLE</b></div>

        <div id="talles-container"
             style="display:flex; gap:10px; justify-content:center; margin-top:5px;">
          ${talles.map(t => `
            <button class="talle-btn" data-value="${t}"
              style="padding:6px 12px; border:1px solid #ccc; background:#fff; color:#000; border-radius:4px; cursor:pointer;">
              ${t}
            </button>`).join("")}
        </div>

        ${producto.jugador ? `
          <div style="text-align:left; margin-top:20px;"><b>Jugador</b></div>
          <p>${producto.jugador}</p>` : ""}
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
            btn.setAttribute(
              "style",
              "padding:6px 12px; border:2px solid #000; background:#ffe066; color:#000; border-radius:4px; cursor:pointer;"
            );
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

  // ===============================
  // FAVORITOS
  // ===============================
  agregarAfavorito(producto: Producto) {

    if (!this.usuarioLogueado()) return this.mostrarLoginAlert();

    this.favoritosService.agregarfavoritos(producto);

    Swal.fire({
      title: '¡Agregado a favoritos!',
      html: `El artículo <b>${producto.nombre}</b> fue añadido a favoritos.`,
      icon: 'success',
      confirmButtonColor: '#4a9cff',
      background: '#0d0d0d',
      color: '#fff'
    });
  }

}
