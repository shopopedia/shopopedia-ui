import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="page-shell">
      <h2>Wishlist</h2>
      <p>Your wishlist is empty.</p>
      <p>Save favorite products from the shop for later.</p>
    </section>
  `
})
export class WishlistComponent {}
