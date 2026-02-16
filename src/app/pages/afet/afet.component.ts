import { Component } from '@angular/core';
import { AfetService } from '../../core/services/afet.service';
import { MatTableModule } from '@angular/material/table';

@Component({
  standalone: true,
  imports: [MatTableModule],
  template: `
  <h2>Afetler</h2>

  <table mat-table [dataSource]="data">

    <ng-container matColumnDef="ad">
      <th mat-header-cell *matHeaderCellDef>Ad</th>
      <td mat-cell *matCellDef="let e">{{e.ad}}</td>
    </ng-container>

    <tr mat-header-row *matHeaderRowDef="['ad']"></tr>
    <tr mat-row *matRowDef="let row; columns:['ad'];"></tr>

  </table>
  `
})
export class AfetComponent {

  data: any[] = [];

  constructor(private service: AfetService) {
    service.getAll().subscribe(res => this.data = res);
  }
}