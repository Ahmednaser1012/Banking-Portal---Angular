import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent, SidebarItem } from '@shared/components/sidebar/sidebar.component';
import { NavbarComponent } from '@shared/components/navbar/navbar.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, NavbarComponent],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss',
})
export class MainLayoutComponent {
  isMobileOpen = signal(false);

  readonly sidebarItems: SidebarItem[] = [
    { link: '/dashboard', title: 'Dashboard', icon: 'pi pi-home' },
    { link: '/customers', title: 'Customers', icon: 'pi pi-users' },
  ];

  toggleMobile() {
    this.isMobileOpen.set(!this.isMobileOpen());
  }
}
