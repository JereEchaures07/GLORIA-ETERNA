import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { CarritoService } from '../../servicio/carrito';
import { Compris } from '../../servicio/compris';
import jsPDF from 'jspdf';
import { Auth } from '../../servicio/auth';

@Component({
  selector: 'app-compra',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './compras.component.html',
  styleUrl: './compras.component.css'
})
export class ComprasComponent implements OnInit {

  formularioCompra!: FormGroup;
  envio = 1500;
  total = 0;

  factura: any;
  mostrarModal = false;
  pdfSrc?: SafeResourceUrl;

  constructor(
    private fb: FormBuilder,
    private carritoService: CarritoService,
    private comprisService: Compris,
    private sanitizer: DomSanitizer,
    private auth: Auth
  ) {}

  ngOnInit(): void {
    this.formularioCompra = this.fb.group({
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      telefono: ['', Validators.required],
      correo: ['', [Validators.required, Validators.email]],
      direccion: ['', Validators.required],
      ciudad: ['', Validators.required],
      provincia: ['', Validators.required],
      codigopostal: ['', Validators.required],
      metodoPago: ['', Validators.required],
    });
  }

  generarNumeroOrden(): string {
    return `ORD-${Date.now()}-${Math.floor(Math.random() * 9000 + 1000)}`;
  }

  calcularTotal(): number {
    this.total = this.carritoService.obtenerTotal() + this.envio;
    return this.total;
  }

  emitirFactura(): void {
    this.factura = {
      orden: this.generarNumeroOrden(),
      fecha: new Date(),
      cliente: this.formularioCompra.value,
      productos: this.carritoService.obtenerProductos(),
      envio: this.envio,
      total: this.calcularTotal()
    };
  }

  finalizarCompra(): void {
    if (this.formularioCompra.invalid) {
      this.formularioCompra.markAllAsTouched();
      return;
    }

    this.emitirFactura();

    const usuario = this.auth.getUsuario();

    const payload = {
      id_usuario: usuario.id,
      products: this.factura.productos.map((p: any) => ({
        id_productos: p.producto.id,
        cantidad: p.cantidad,
        precio: p.producto.precio
      }))
    };

    this.comprisService.finalizarCompra(payload).subscribe({
      next: () => this.generarPDFModal(),
      error: (err) => {
        console.error(err);
        alert(err.error?.error || 'Error al procesar la compra');
      }
    });
  }

  generarPDFModal(): void {
    const doc = new jsPDF();
    let y = 20;

    // TITULO
    doc.setFontSize(18);
    doc.text('Factura / Orden de Compra', 14, y);
    y += 10;

    doc.setFontSize(12);
    doc.text(`Orden: ${this.factura.orden}`, 14, y); y += 6;
    doc.text(`Fecha: ${this.factura.fecha.toLocaleString()}`, 14, y); y += 6;
    doc.text(`Método de pago: ${this.factura.cliente.metodoPago}`, 14, y); y += 10;

    // DATOS CLIENTE
    doc.setFontSize(14);
    doc.text('Datos del cliente', 14, y);
    y += 8;

    doc.setFontSize(12);
    const c = this.factura.cliente;

    doc.text(`Nombre: ${c.nombre} ${c.apellido}`, 14, y); y += 6;
    doc.text(`Correo: ${c.correo}`, 14, y); y += 6;
    doc.text(`Teléfono: ${c.telefono}`, 14, y); y += 6;
    doc.text(`Dirección: ${c.direccion}`, 14, y); y += 6;
    doc.text(`Ciudad: ${c.ciudad}`, 14, y); y += 6;
    doc.text(`Provincia: ${c.provincia}`, 14, y); y += 6;
    doc.text(`Código Postal: ${c.codigopostal}`, 14, y); y += 10;

    // PRODUCTOS
    doc.setFontSize(14);
    doc.text('Detalle de productos', 14, y);
    y += 8;

    doc.setFontSize(12);
    this.factura.productos.forEach((item: any, i: number) => {
      doc.text(
        `${i + 1}. ${item.producto.nombre} - ${item.cantidad} x $${item.producto.precio}`,
        14,
        y
      );
      y += 6;
    });

    y += 6;
    doc.text(`Envío: $${this.envio}`, 14, y); y += 6;
    doc.text(`TOTAL: $${this.total}`, 14, y);

    const pdfBlob = doc.output('blob');
    this.pdfSrc = this.sanitizer.bypassSecurityTrustResourceUrl(
      URL.createObjectURL(pdfBlob)
    );

    this.mostrarModal = true;
  }

  cerrarModal(): void {
    this.mostrarModal = false;
    this.pdfSrc = undefined;
    this.carritoService.vaciarCarrito();
  }

  imprimirPDF(): void {
    const iframe = document.getElementById('pdfFrame') as HTMLIFrameElement;
    iframe?.contentWindow?.print();
  }
}
