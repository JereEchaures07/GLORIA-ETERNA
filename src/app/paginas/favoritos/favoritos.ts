import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FavoritosService } from '../../servicio/favoritos';
import { CarritoService } from '../../servicio/carrito';
import { Producto } from '../../model/producto.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-favoritos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './favoritos.component.html',
  styleUrls: ['./favoritos.component.css']
})
export class FavoritosComponent implements OnInit {

  productosEnFavorito: { producto: Producto; cantidad: number }[] = [];

  constructor(
    private favoritoService: FavoritosService,
    private carritoService: CarritoService
  ) {}

  ngOnInit(): void {
    this.favoritoService.favoritos$.subscribe(
      (favs: { producto: Producto; cantidad: number }[]) => {
        this.productosEnFavorito = favs;
      }
    );
  }

  eliminarDeFavoritos(productoId: number): void {
    this.favoritoService.eliminarDeFavoritos(productoId);
  }

  agregarAlCarrito(producto: Producto): void {
    this.carritoService.agregarAlCarrito(producto);

    Swal.fire({
      title: '¡Producto agregado!',
      html: `El artículo <b>${producto.nombre}</b> fue añadido al carrito.`,
      icon: 'success',
      confirmButtonText: 'OK'
    });

    this.eliminarDeFavoritos(producto.id);
  }
}
