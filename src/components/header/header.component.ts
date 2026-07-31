import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  isMenuOpen = false;
  openSubmenu: string | null = null;

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
    if (!this.isMenuOpen) {
      this.openSubmenu = null;
    }
  }

  toggleSubmenu(event: Event, menu: string): void {
    event.preventDefault();
    event.stopPropagation();
    this.openSubmenu = this.openSubmenu === menu ? null : menu;
  }
}
