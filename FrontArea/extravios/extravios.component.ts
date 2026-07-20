import { Component } from '@angular/core';

@Component({
  selector: 'app-extravios',
  templateUrl: './extravios.component.html',
  styleUrls: ['./extravios.component.css']
})
export class ExtraviosComponent {
  extravio = {
    usuario: '',
    libro: '',
    fechaExtravio: '',
    estado: 'pendiente'
  };

  historial: any[] = [];

  guardarExtravio() {
    // Agregar el extravío actual al historial
    this.historial.push({ ...this.extravio });

    // Limpiar el formulario
    this.extravio = {
      usuario: '',
      libro: '',
      fechaExtravio: '',
      estado: 'pendiente'
    };

    alert('¡Extravío registrado con éxito!');
  }
}
