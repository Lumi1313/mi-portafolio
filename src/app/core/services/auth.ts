// src/app/core/services/auth.service.ts
import { Injectable, signal } from '@angular/core';

export interface User {
  username: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Especificamos explícitamente el tipo de Signal para evitar el tipo 'unknown'
  currentUser = signal<User | null>(null);

  login(credentials: { email: string; pass: string }): boolean {
    if (credentials.email && credentials.pass) {
      this.currentUser.set({
        username: credentials.email.split('@')[0], // Nombre basado en el correo
        email: credentials.email
      });
      return true;
    }
    return false;
  }

  logout(): void {
    this.currentUser.set(null);
  }

  isLoggedIn(): boolean {
    return this.currentUser() !== null;
  }
}