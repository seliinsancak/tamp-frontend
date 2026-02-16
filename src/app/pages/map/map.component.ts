import { Component, AfterViewInit } from '@angular/core';
import * as L from 'leaflet';

@Component({
  standalone: true,
  template: `<div id="map" style="height:500px"></div>`
})
export class MapComponent implements AfterViewInit {

  ngAfterViewInit() {

    const map = L.map('map').setView([39.925533, 32.866287], 6);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: ''
    }).addTo(map);

    L.marker([39.925533, 32.866287])
      .addTo(map)
      .bindPopup("AFAD Merkez");
  }
}