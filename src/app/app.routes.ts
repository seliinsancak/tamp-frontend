import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [

  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.component')
      .then(m => m.LoginComponent)
  },

  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/dashboard/dashboard.component')
      .then(m => m.DashboardComponent)
  },

  {
    path: 'afet',
    canActivate: [authGuard],
    data: { role: 'ULUSAL_KOORDINATOR' },
    loadComponent: () =>
      import('./pages/afet/afet.component')
      .then(m => m.AfetComponent)
  },

  { path: '', redirectTo: 'login', pathMatch: 'full' }
];