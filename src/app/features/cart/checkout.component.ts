import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="page-shell">
      <h2>Checkout</h2>
      <p>Checkout will be available once items are added to your cart.</p>
      <p>Use the shop page to add products and then return here.</p>
    </section>
  `
})
export class CheckoutComponent {}
