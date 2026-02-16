import { Component } from '@angular/core';
import { LojistikService } from '../../core/services/lojistik.service';

@Component({
  standalone: true,
  template: `
  <h2>Lojistik Kaynakları</h2>

  <div *ngFor="let l of data">
    {{l.ad}} - {{l.miktar}}
  </div>
  `
})
export class LojistikComponent {

  data: any[] = [];

  constructor(service: LojistikService) {
    service.getAll().subscribe(res => this.data = res);
  }
}