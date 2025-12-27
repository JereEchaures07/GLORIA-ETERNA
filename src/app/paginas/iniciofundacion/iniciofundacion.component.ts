import { Component } from '@angular/core';

@Component({
  selector: 'app-iniciofundacion',
  imports: [],
  templateUrl: './iniciofundacion.component.html',
  styleUrl: './iniciofundacion.component.css'
})
export class IniciofundacionComponent {
onLogin(): void {
    console.log('Inicio de sesión enviado');
    // Aquí podrías conectar con tu servicio de autenticación
  }
}
