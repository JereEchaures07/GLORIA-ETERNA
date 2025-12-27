import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';
import Swal from 'sweetalert2';
import { Producto } from '../../model/producto.model';
import { Product } from '../../servicio/product';

@Component({
  selector: 'app-crud',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './crud.component.html',
  styleUrls: ['./crud.component.css']
})
export class CrudComponent implements OnInit {

  productos: Producto[] = [];
  productoForm!: FormGroup;
  editMode: boolean = false;
  productoEditId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private productService: Product
  ) {}

  ngOnInit(): void {
    this.productoForm = this.fb.group({
      nombre: ['', Validators.required],
      descripcion: ['', Validators.required],
      precio: [null, Validators.required],
      imagen: ['', Validators.required],
      categoria: ['', Validators.required],
      destacado: [false],
      oferta: [false],
      novedades: [false],
      disponible: [true]
    });

    this.cargarProductos();
  }

  // ================================
  // ESTILO SWEET DARK MODE GLOBAL
  // ================================

  private darkAlert(options: any) {
    return Swal.fire({
      background: '#000',
      color: '#fff',
      iconColor: '#fff',
      confirmButtonColor: '#111',
      cancelButtonColor: '#444',
      showClass: { popup: 'swal2-show' },
      hideClass: { popup: 'swal2-hide' },
      customClass: {
        popup: 'swal-dark-popup',
        confirmButton: 'swal-dark-button',
        cancelButton: 'swal-dark-button'
      },
      ...options
    });
  }

  cargarProductos() {
    this.productService.obtenerProductos().subscribe({
      next: (data) => this.productos = data,
      error: (err) => console.error(err)
    });
  }

  enviarFormulario() {
    const formValue = { ...this.productoForm.value };

    formValue.destacado = formValue.destacado ? 1 : 0;
    formValue.oferta = formValue.oferta ? 1 : 0;
    formValue.novedades = formValue.novedades ? 1 : 0;
    formValue.disponible = formValue.disponible ? 1 : 0;

    // EDITAR
    if (this.editMode && this.productoEditId !== null) {
      this.productService.actualizarProducto(this.productoEditId, formValue).subscribe(() => {

        this.darkAlert({
          icon: 'success',
          title: 'Producto actualizado',
          text: 'Los cambios fueron guardados correctamente'
        });

        this.cargarProductos();
        this.cancelarEdicion();
      });

      return;
    }

    // CREAR
    this.productService.crearProducto(formValue).subscribe(() => {

      this.darkAlert({
        icon: 'success',
        title: 'Producto agregado',
        text: 'Producto agregado con éxito en la sección de casacas'
      });

      this.cargarProductos();

      this.productoForm.reset({
        destacado: false,
        oferta: false,
        novedades: false,
        disponible: true
      });
    });
  }

  editarProducto(item: Producto) {
    this.editMode = true;
    this.productoEditId = item.id;

    this.productoForm.patchValue({
      nombre: item.nombre,
      descripcion: item.descripcion,
      precio: item.precio,
      imagen: item.imagen,
      categoria: item.categoria,
      destacado: item.destacado === 1,
      oferta: item.oferta === 1,
      novedades: item.novedades === 1,
      disponible: !!item.disponible
    });
  }

  eliminarProducto(id: number) {
    this.darkAlert({
      title: '¿Eliminar producto?',
      text: 'Esta acción no se puede deshacer',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#d33',
    }).then((res) => {
      if (res.isConfirmed) {

        this.productService.eliminarProducto(id).subscribe(() => {
          this.cargarProductos();

          this.darkAlert({
            icon: 'success',
            title: 'Eliminado',
            text: 'El producto fue eliminado correctamente'
          });
        });
      }
    });
  }

  cancelarEdicion() {
    this.editMode = false;
    this.productoEditId = null;

    this.productoForm.reset({
      nombre: '',
      descripcion: '',
      precio: null,
      imagen: '',
      categoria: '',
      destacado: false,
      oferta: false,
      novedades: false,
      disponible: true
    });
  }
}
