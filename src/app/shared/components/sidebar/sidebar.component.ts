import { Component, signal, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

export interface SidebarItem {
  link: string;
  title: string;
  icon: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  @Input() sidebarItems: SidebarItem[] = [];
  @Input() isMobileOpen: boolean = false;
  @Output() onToggleMobile = new EventEmitter<void>();

  isCollapsed = signal(false);

  toggleCollapse() {
    this.isCollapsed.set(!this.isCollapsed());
  }

  toggleMobile() {
    this.onToggleMobile.emit();
  }
}
