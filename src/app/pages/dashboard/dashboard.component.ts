import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';

@Component({
  standalone: true,
  template: `
    <h2>Dashboard</h2>
    <p>Rol: {{ role }}</p>
    <button (click)="logout()">Çıkış</button>
  `
})
export class DashboardComponent {

  role = this.auth.getRole();

  constructor(private auth: AuthService) {}

  logout() {
    this.auth.logout();
  }
}