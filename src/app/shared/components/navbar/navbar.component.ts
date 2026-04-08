import { Component, Output, EventEmitter, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  @Output() onMenuToggle = new EventEmitter<void>();

  toggleMenu() {
    this.onMenuToggle.emit();
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
