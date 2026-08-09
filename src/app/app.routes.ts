// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'auth', pathMatch: 'full' },
  { 
    path: 'auth', 
    loadComponent: () => import('./pages/auth/auth').then(m => m.AuthComponent) 
  },
  { 
    path: 'portfolio', 
    loadComponent: () => import('./pages/portfolio/portfolio').then(m => m.PortfolioComponent),
    canActivate: [authGuard]
  },
  { 
    path: 'dashboard', 
    loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.DashboardComponent),
    canActivate: [authGuard]
  },
  { path: '**', redirectTo: 'auth' }
];