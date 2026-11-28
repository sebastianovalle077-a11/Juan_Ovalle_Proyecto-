
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


interface Implemento {
  nombre: string;
  categoria: string;
  disponibles: number;
}

interface Prestamo {
  id: number;
  nombre: string;
  implemento: string;
  cantidad: number;
  estado: string;
}

@Component({
  selector: 'app-prestamos',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './prestamos.html',
  styleUrl: './prestamos.css'
})
export class Prestamos {

  implementos: Implemento[] = [
    { nombre: 'Balón de fútbol', categoria: 'Deportes de equipo', disponibles: 3 },
    { nombre: 'Balón de baloncesto', categoria: 'Deportes de equipo', disponibles: 2 },
    { nombre: 'Raqueta de tenis', categoria: 'Deportes individuales', disponibles: 4 },
    { nombre: 'Cuerda de salto', categoria: 'Acondicionamiento físico', disponibles: 5 }
  ];

  prestamos: Prestamo[] = [];

  nombreAprendiz = '';
  implementoSeleccionado = '';
  cantidadSolicitada: number | null = 1;

  mensajeError = '';
  siguienteId = 1;

  registrarPrestamo() {
    const nombre = this.nombreAprendiz.trim();
    const cantidad = this.cantidadSolicitada;

    if (!nombre || !this.implementoSeleccionado ||
        cantidad === null || !Number.isInteger(cantidad) ||
        cantidad < 1 || cantidad > 2) {
      this.mensajeError = 'Verifique los datos del formulario.';
      return;
    }

    const implemento = this.implementos.find(
      item => item.nombre === this.implementoSeleccionado
    );

    if (!implemento || cantidad > implemento.disponibles) {
      this.mensajeError = 'No hay suficientes unidades disponibles.';
      return;
    }

    this.prestamos.push({
      id: this.siguienteId++,
      nombre,
      implemento: implemento.nombre,
      cantidad,
      estado: 'Prestado'
    });

    implemento.disponibles -= cantidad;

    this.nombreAprendiz = '';
    this.implementoSeleccionado = '';
    this.cantidadSolicitada = 1;
    this.mensajeError = '';
  }

  registrarDevolucion(prestamo: Prestamo) {
    if (prestamo.estado === 'Devuelto') {
      return;
    }

    prestamo.estado = 'Devuelto';

    const implemento = this.implementos.find(
      item => item.nombre === prestamo.implemento
    );

    if (implemento) {
      implemento.disponibles += prestamo.cantidad;
    }
  }

  get totalPrestamos() {
    return this.prestamos.length;
  }

  get pendientes() {
    return this.prestamos.filter(p => p.estado === 'Prestado').length;
  }

  get devueltos() {
    return this.prestamos.filter(p => p.estado === 'Devuelto').length;
  }
}
