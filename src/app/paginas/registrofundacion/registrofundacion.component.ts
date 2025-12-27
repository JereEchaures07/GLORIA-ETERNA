import { Component } from '@angular/core';

@Component({
  selector: 'app-registrofundacion',
  imports: [],
  templateUrl: './registrofundacion.component.html',
  styleUrl: './registrofundacion.component.css'
})
export class RegistrofundacionComponent {

  // Método que se llama al enviar el formulario
  onRegister(): void {
    console.log('Formulario de registro enviado');
    // Aquí puedes agregar lógica para enviar datos al servidor, validar, etc.
  }

}
