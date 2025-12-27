import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CarritoService } from '../../servicio/carrito';
import { Producto } from '../../model/producto.model';
import { Auth } from '../../servicio/auth';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, CommonModule, FormsModule, RouterLink],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
})
export class NavbarComponent implements OnInit {

  cantidadProductos: number = 0;
isMenuOpen = false;

  constructor(
    private carritoService: CarritoService,
    public auth: Auth
  ) {}

  ngOnInit(): void {

    // 🛒 Actualizar cantidad del carrito
    this.carritoService.carrito$
      .subscribe((productos: { producto: Producto, cantidad: number }[]) => {
        this.cantidadProductos = productos
          .reduce((total, item) => total + item.cantidad, 0);
      });

    // 🔐 Escuchar eventos de login
    this.auth.loginEvent.subscribe(() => {
      // No asigno nada porque el HTML usa auth.xxx
    });
  }

  // 🛒 CLICK EN EL CARRITO
  onCarritoClick() {
    console.log('carrito clicked');
  }

  // 🔐 LOGOUT
  logout() {
    this.auth.logout();
  }
  esAdmin(): boolean {
  const rol = localStorage.getItem('rol');
  return rol === 'admin';
}

  // 🌙/☀️ CAMBIAR MODO OSCURO
  cambiarFondo() {
    const toggle = document.getElementById('toggle') as HTMLInputElement;
    const labelToggle = document.getElementById('label-toggle');

    if (toggle) {
      const checked = toggle.checked;
      document.body.classList.toggle('dark', checked);

      if (labelToggle) {
        labelToggle.innerHTML = checked
          ? '<i class="fa-solid fa-sun"></i>'
          : '<i class="fa-solid fa-moon"></i>';
      }
    }
  }
}
