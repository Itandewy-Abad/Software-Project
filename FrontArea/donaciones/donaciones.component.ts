import { Component } from '@angular/core';

@Component({
  selector: 'app-donaciones',
  templateUrl: './donaciones.component.html',
  styleUrls: ['./donaciones.component.css']
})
export class DonacionesComponent {
  donacion = {
    donante: '',
    tipoDonacion: 'libro',
    descripcion: '',
    fechaDonacion: ''
  };

  historial: any[] = [];

  guardarDonacion() {
    // Agregar la donación actual al historial
    this.historial.push({ ...this.donacion });

    // Limpiar el formulario
    this.donacion = {
      donante: '',
      tipoDonacion: 'libro',
      descripcion: '',
      fechaDonacion: ''
    };

    alert('¡Donación registrada con éxito!');
  }
}
