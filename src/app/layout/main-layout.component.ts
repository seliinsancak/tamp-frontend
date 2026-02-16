import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { AuthService } from '../core/services/auth.service';

@Component({
  standalone: true,
  imports: [RouterOutlet, MatSidenavModule, MatToolbarModule, MatListModule],
  template: `
  <mat-sidenav-container fullscreen>

    <mat-sidenav mode="side" opened>
      <mat-nav-list>

        <a mat-list-item routerLink="/dashboard">Dashboard</a>
        <a mat-list-item routerLink="/afet">Afet</a>

        <a *ngIf="role==='ULUSAL_KOORDINATOR'"
           mat-list-item routerLink="/lojistik">Lojistik</a>

        <a mat-list-item routerLink="/map">Harita</a>
        <a mat-list-item (click)="logout()">Çıkış</a>

      </mat-nav-list>
    </mat-sidenav>

    <mat-sidenav-content>
      <mat-toolbar color="primary">
        TAMP Afet Yönetim Sistemi
      </mat-toolbar>

      <div style="padding:20px">
        <router-outlet></router-outlet>
      </div>
    </mat-sidenav-content>

  </mat-sidenav-container>
  `
})
export class MainLayoutComponent {

  role = this.auth.getRole();

  constructor(private auth: AuthService) {}

  logout() {
    this.auth.logout();
  }
}