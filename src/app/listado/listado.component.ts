import { Component, HostBinding } from '@angular/core';

// Interfaz TypeScript para definir la estructura de un producto
interface Producto {
  nombre: string;
  descripcion: string;
  precio: number;
}

@Component({
  selector: 'app-listado',
  templateUrl: './listado.component.html',
  styleUrls: ['./listado.component.css']
})
export class ListadoComponent {

  // @HostBinding: enlaza la clase CSS directamente al elemento host del componente
  @HostBinding('class') hostClass = 'd-block';

  // Variable con título del componente (usada con {{ }} en el template)
  tituloListado: string = 'Listado de Productos';

  // Array de objetos (elementos del listado) — iterado con *ngFor
  productos: Producto[] = [
    { nombre: 'Laptop Gaming', descripcion: 'Procesador i7, 16GB RAM', precio: 1200 },
    { nombre: 'Teclado Mecánico', descripcion: 'RGB, switches Cherry MX', precio: 85 },
    { nombre: 'Monitor 4K', descripcion: '27 pulgadas, 144Hz', precio: 350 },
    { nombre: 'Mouse Inalámbrico', descripcion: 'DPI ajustable, ergonómico', precio: 45 },
    { nombre: 'Auriculares', descripcion: 'Cancelación de ruido activa', precio: 120 }
  ];

  // Función que agrega un nuevo producto al array — actualiza la UI de forma reactiva
  agregarProducto(nombreRef: HTMLInputElement, descRef: HTMLInputElement, precioRef: HTMLInputElement): void {
    const nombre = nombreRef.value.trim();
    const descripcion = descRef.value.trim();
    const precio = parseFloat(precioRef.value);

    // Validación básica
    if (!nombre || !descripcion || isNaN(precio) || precio <= 0) {
      alert('Por favor completa todos los campos correctamente.');
      return;
    }

    // Se agrega al array — Angular actualiza la vista de forma reactiva
    this.productos.push({ nombre, descripcion, precio });

    // Limpiar los campos del formulario
    nombreRef.value = '';
    descRef.value = '';
    precioRef.value = '';
  }
}
