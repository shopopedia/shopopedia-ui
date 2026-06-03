import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductListComponent } from './product-list.component';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CommonModule, ProductListComponent],
  template: `
    <section class="page-shell">
      <h2>Shop</h2>
      <app-product-list></app-product-list>
    </section>
  `
})
export class ShopComponent {}
