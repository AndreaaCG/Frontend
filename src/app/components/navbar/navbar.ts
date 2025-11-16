import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar {
 isOpen = false;

toggleMenu() {
  this.isOpen = !this.isOpen;
}

closeMenu() {
  this.isOpen = false;
}
}
