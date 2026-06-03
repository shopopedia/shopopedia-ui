import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="page-shell">
      <h2>About Shopopedia</h2>
      <p>Shopopedia is a modern demo storefront built with Angular.</p>
      <p>Browse the shop, manage your cart, and discover featured products.</p>
    </section>
  `
})
export class AboutComponent {}
