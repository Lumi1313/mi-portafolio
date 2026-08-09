// src/app/core/guards/auth.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '@core/services/auth';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Verificamos si el usuario está autenticado usando el Signal o método del servicio
  if (authService.isLoggedIn()) {
    return true; // Permite el acceso a la ruta
  }

  // Si no está autenticado, redirige a la página de login
  return router.createUrlTree(['/auth']);
};