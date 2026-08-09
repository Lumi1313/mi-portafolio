import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '@core/services/auth';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class FooterComponent {
  private authService = inject(AuthService);
  
  // Exponemos el Signal directamente
  currentUser = this.authService.currentUser;
  currentYear = new Date().getFullYear();
}