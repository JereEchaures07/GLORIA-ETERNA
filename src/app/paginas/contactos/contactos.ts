import { Component } from '@angular/core';
import { NgForm, FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contacto',
   imports: [FormsModule],
templateUrl: './contactos.component.html',
  styleUrls: ['./contactos.component.css']
})
export class ContactoComponent {
  // Puedes guardar los datos acá si querés usarlos después
  contacto = {
    nombre: '',
    email: '',
    mensaje: ''
  };

  // Función que se llama al enviar el formulario
  enviarFormulario(form: NgForm) {
  if (form.valid) {
    const datos = form.value;

    // Llamar al PHP
    fetch("http://TU-DOMINIO/enviarCorreo.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(datos)
    })
    .then(res => res.json())
    .then(respuesta => {
      if (respuesta.status === "success") {
        alert("Mensaje enviado correctamente.");
        form.reset();
      } else {
        alert("Error al enviar el mensaje.");
      }
    })
    .catch(() => alert("Error de conexión con el servidor."));
  } else {
    alert("Completá todos los campos correctamente.");
  }
}

}
