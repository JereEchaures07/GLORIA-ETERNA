import { CommonModule, NgFor, NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';

// Model
import { Producto } from '../../model/producto.model';
// Services
import { Product } from '../../servicio/product';
import { CarritoService } from '../../servicio/carrito';
import { FavoritosService } from '../../servicio/favoritos';

export const PRODUCTOS_DATA: Producto[] = [
  { id: 1, nombre: 'MILAN 2007', descripcion: 'Reviví la época dorada del Milan con esta icónica camiseta blanca usada por Kaká en la temporada 2006/07, año en que el club conquistó la Champions League.', precio: 30000, imagen: 'MILAN 2006.webp', disponible: true, categoria: "Resto del mundo" },

  { id: 2, nombre: 'INTER 1997', descripcion: 'Camiseta del Inter de Milán 1997, usada por Ronaldo Nazário en su mejor nivel. Diseño negro y azul con detalles clásicos que marcaron una época.', precio: 30000, imagen: 'INTER 1997.webp', disponible: true, categoria: "Resto del mundo" },

  { id: 3, nombre: 'BARCELONA 1996', descripcion: 'Camiseta retro del Barcelona 1996, usada por Ronaldo Nazário en su paso por el club. Diseño clásico con franjas azulgranas y cuello polo, una joya para los hinchas culés.', precio: 30000, imagen: 'BARCELONA 1996.webp', disponible: true, categoria: 'Resto del mundo' },

  { id: 4, nombre: 'ARGENTINA 1994', descripcion: 'La icónica camiseta de la Selección Argentina en el Mundial 94, usada por Diego Maradona. Estilo clásico con rayas celestes y blancas y el escudo AFA bordado.', precio: 30000, imagen: 'ARGENTINA 1994.webp', disponible: true, categoria: 'Argentina' },

  { id: 5, nombre: 'SANTOS 2011', descripcion: 'Camiseta del Santos 2011, temporada en la que Neymar brilló y conquistó la Libertadores. Diseño blanco con detalles dorados, símbolo de un fútbol mágico.', precio: 30000, imagen: 'SANTOS 2011.webp', disponible: true, categoria: 'Resto del mundo' },

  { id: 6, nombre: 'BOCA JUNIORS 1995', descripcion: 'Camiseta retro de Boca Juniors 1995, con la tradicional franja amarilla sobre azul. Inspirada en los ídolos de los 90 y símbolo del espíritu xeneize.', precio: 30000, imagen: 'BOCA JUNIORS 1995.webp', disponible: true, categoria: 'Boca' },

  { id: 7, nombre: 'INTER 1998 SUPLENTE', descripcion: 'Camiseta suplente del Inter de Milán 1998, usada por Ronaldo Nazário en la temporada donde el club conquistó la Copa UEFA. Diseño blanco con detalles en azul y negro, una pieza legendaria del fútbol europeo.', precio: 30000, imagen: 'INTER 1998.webp', disponible: true, categoria: 'Resto del mundo' },

  { id: 8, nombre: 'RIVER PLATE 1997', descripcion: 'Camiseta mítica del River campeón de la Libertadores 1996. Modelo histórico usado por Francescoli y compañía, un clásico del fútbol argentino.', precio: 30000, imagen: 'river 97.webp', disponible: true, categoria: 'River' },

  { id: 9, nombre: 'MANCHESTER UNITED 2007 NEGRA', descripcion: 'Camiseta alternativa negra del Manchester United 2007. Usada por Cristiano Ronaldo y Rooney, una de las más buscadas del club inglés.', precio: 30000, imagen: 'man united negra.webp', disponible: true, categoria: 'Resto del mundo' },

  { id: 10, nombre: 'RIVER PLATE 2018', descripcion: 'Camiseta de River campeón de América 2018 en Madrid. Uno de los modelos más icónicos del club por su enorme valor histórico.', precio: 30000, imagen: 'river 2018.webp', disponible: true, categoria: 'River' },

  { id: 11, nombre: 'BRASIL 2002', descripcion: 'Camiseta de la Selección de Brasil campeona del mundo en 2002. Usada por Ronaldo, Rivaldo y Ronaldinho en un torneo inolvidable.', precio: 30000, imagen: 'brasil 2002.webp', disponible: true, categoria: 'Resto del mundo' },

  { id: 12, nombre: 'BOCA JUNIORS 2007', descripcion: 'Camiseta de Boca 2007, año en el que levantó la Copa Libertadores con Riquelme en un nivel espectacular.', precio: 30000, imagen: 'boca 2007.webp', disponible: true, categoria: 'Boca' },

  { id: 13, nombre: 'ARGENTINA 1994 BATISTUTA', descripcion: 'Camiseta albiceleste del Mundial 1994, recordada por los goles de Batistuta. Un clásico absoluto de la selección.', precio: 30000, imagen: 'ARGENTINA 1994 BATITSTUTA.webp', disponible: true, categoria: 'Argentina' },

  { id: 14, nombre: 'FRANCIA 1996', descripcion: 'Camiseta de la Selección de Francia 1996, previa a la generación que sería campeona del mundo en 1998. Diseño retro muy buscado.', precio: 30000, imagen: 'francia 96.webp', disponible: true, categoria: 'Resto del mundo' },

  { id: 15, nombre: 'ARGENTINA 2026', descripcion: 'Camiseta de la Selección Argentina 2026, diseño moderno con detalles inspirados en el tricampeonato del mundo.', precio: 30000, imagen: 'argentina 2026.webp', disponible: true, categoria: 'Argentina' },
];

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [FormsModule, NgFor, CommonModule, NgIf],
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.css']
})
export class ProductosComponent implements OnInit {

  // ============================================================
  // 🔹 PRODUCTOS
  // ============================================================
  productos: Producto[] = PRODUCTOS_DATA;
  productosFiltrados: Producto[] = PRODUCTOS_DATA;

  // ============================================================
  // 🔹 FILTROS
  // ============================================================
  busqueda: string = '';
  precioMin: number | null = null;
  precioMax: number | null = null;
  categoria: string = '';

  constructor(
    private productService: Product,
    private carritoService: CarritoService,
    private favoritoService: FavoritosService
  ) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.productService.obtenerProductos().subscribe({
      next: (res: any) => {
        this.productos = res || PRODUCTOS_DATA;
        this.productosFiltrados = this.productos;
      },
      error: () => {
        this.productos = PRODUCTOS_DATA;
        this.productosFiltrados = PRODUCTOS_DATA;
      }
    });
  }

  // ============================================================
  // 🔹 AGREGAR AL CARRITO
  // ============================================================
  agregarAlCarrito(producto: Producto): void {
    this.carritoService.agregarAlCarrito(producto);
    Swal.fire({
       title: '¡Producto agregado!',
       text: 'Se agregó correctamente al carrito',
       icon: 'success',
       confirmButtonText: 'Continuar',
     
       iconColor: '#4aff7a',
       confirmButtonColor: '#4a9cff',
     
       background: '#121212',  // Negro sólido
       color: '#fff',
     
       customClass: {
         popup: 'alert-solido',
         title: 'alert-title',
         htmlContainer: 'alert-text'
       },
     
       showClass: {
         popup: 'animate__animated animate__fadeInUp'
       },
       hideClass: {
         popup: 'animate__animated animate__fadeOutDown'
       }
     });
  }

  // ============================================================
  // 🔹 FAVORITOS
  // ============================================================
  agregarAFavoritos(producto: Producto): void {
    this.favoritoService.agregarfavoritos(producto);
     Swal.fire({
        title: '¡Agregado a favoritos!',
        text: 'Ahora está en tu lista ❤️',
        icon: 'success',
        confirmButtonText: 'Perfecto',
      
        iconColor: '#ff4d8d',
        confirmButtonColor: '#ff4d8d',
      
        background: '#121212',
        color: '#fff',
      
        customClass: {
          popup: 'alert-solido',
          title: 'alert-title',
          htmlContainer: 'alert-text'
        },
      
        showClass: {
          popup: 'animate__animated animate__fadeInUp'
        },
        hideClass: {
          popup: 'animate__animated animate__fadeOutDown'
        }
      });
  }

  // ============================================================
  // 🔹 FUNCIÓN DE FILTRO FINAL
  // ============================================================
  productosFiltradosFunc() {
    this.productosFiltrados = this.productos.filter(p => {
      const coincideNombre =
        p.nombre.toLowerCase().includes(this.busqueda.toLowerCase());

      const coincideMin =
        this.precioMin == null || p.precio >= this.precioMin;

      const coincideMax =
        this.precioMax == null || p.precio <= this.precioMax;

      const coincideCategoria =
        this.categoria === '' ||
        p.categoria.toLowerCase() === this.categoria.toLowerCase();

      return coincideNombre && coincideMin && coincideMax && coincideCategoria;
    });
  }

}
