import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="page-shell">
      <h2>Shopping Cart</h2>
      <p>Your cart is currently empty.</p>
      <p>Visit the shop to add products to your cart.</p>
    </section>
  `
})
export class CartComponent {}
