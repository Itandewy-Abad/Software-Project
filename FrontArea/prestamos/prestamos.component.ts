import { Component } from '@angular/core';

@Component({
  selector: 'app-prestamos',
  templateUrl: './prestamos.component.html',
  styleUrls: ['./prestamos.component.css']
})
export class PrestamosComponent {
  prestamo = {
    usuario: '',
    libro: '',
    diaPrestamo: '',
    diaDevolucion: '',
    estado: 'activo'
  };

  historial: any[] = [];

  guardarPrestamo() {
    // Agregar el préstamo actual al historial
    this.historial.push({ ...this.prestamo });

    // Limpiar el formulario
    this.prestamo = {
      usuario: '',
      libro: '',
      diaPrestamo: '',
      diaDevolucion: '',
      estado: 'activo'
    };

    alert('¡Préstamo guardado con éxito!');
  }
}
