import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../servicio/auth';
import { HttpClientModule } from '@angular/common/http';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-inicio-sesion',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './inicio-sesion.component.html',
  styleUrls: ['./inicio-sesion.component.css']
})
export class InicioSesionComponent {
  usuario = { email: '', password: '' };
  error: string = '';
  remember: boolean = false;
  showPassword: boolean = false;

  constructor(private authService: Auth, private router: Router) { }

  iniciarSesion(): void {

    if (!this.usuario.email || !this.usuario.password) {
      Swal.fire({
        icon: 'warning',
        title: 'Faltan datos',
        text: 'Ingresá tu email y contraseña.',
        background: '#111',
        color: '#fff',
        confirmButtonColor: '#0f0', 
        iconColor: '#0f0',
        customClass: {
          popup: 'swal-dark-popup'
        }
      });
      return;
    }

    this.authService.login(this.usuario).subscribe({
      next: (respuesta) => {
        // Guardar sesión
        localStorage.setItem('usuario', JSON.stringify(respuesta.usuario));
        localStorage.setItem('token', respuesta.token);

        // Swal modo oscuro éxito
        Swal.fire({
          icon: 'success',
          title: 'Sesión iniciada 🎉',
          text: `Bienvenido/a, ${respuesta.usuario.nombre}!`,
          background: '#000',
          color: '#fff',
          iconColor: '#0f0',
          showConfirmButton: false,
          timer: 1500,
          customClass: {
            popup: 'swal-dark-popup'
          }
        });

        const rol = respuesta.usuario.rol;

        setTimeout(() => {
          if (rol === 'admin') {
            this.router.navigate(['/admin']);
          } else {
            this.router.navigate(['/home']);
          }
        }, 1500);
      },

      error: (err) => {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Correo o contraseña incorrectos.',
          background: '#111',
          color: '#fff',
          iconColor: '#f00',
          confirmButtonColor: '#f00',
          customClass: {
            popup: 'swal-dark-popup'
          }
        });
        console.log(err);
      }
    });
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }
}
