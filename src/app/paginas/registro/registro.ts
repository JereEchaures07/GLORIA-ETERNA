import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../servicio/auth';
import { HttpClientModule } from '@angular/common/http';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.css',
})
export class Registro {
  
  nuevoUsuario = {
    nombre: '',
    email: '',
    apellido: '',
    password: '',
    direccion: '',
    telefono: '',
    provincia: '',
    codigoPostal: '',
    ciudad: '',
    usuario: '',
  };

  error: string = '';

  constructor(private authService: Auth, private router: Router) {}

  registrar(): void {

    // Validación
    if (
      !this.nuevoUsuario.nombre ||
      !this.nuevoUsuario.email ||
      !this.nuevoUsuario.password
    ) {
      Swal.fire({
        icon: 'warning',
        title: 'Campos incompletos',
        text: 'Todos los campos son obligatorios.',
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

    // Enviar al backend
    this.authService.register(this.nuevoUsuario).subscribe({

      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Registro exitoso 🎉',
          text: 'Tu cuenta fue creada correctamente.',
          background: '#000',
          color: '#fff',
          iconColor: '#0f0',
          showConfirmButton: false,
          timer: 1500,
          customClass: {
            popup: 'swal-dark-popup'
          }
        });

        setTimeout(() => {
          this.router.navigate(['/inicio-sesion']);
        }, 1500);
      },

      error: (err) => {
        console.error('Error en el registro', err);

        Swal.fire({
          icon: 'error',
          title: 'Error en el registro',
          text: 'Ocurrió un problema al crear tu cuenta.',
          background: '#111',
          color: '#fff',
          iconColor: '#f00',
          confirmButtonColor: '#f00',
          customClass: {
            popup: 'swal-dark-popup'
          }
        });
      }
    });
  }
}
