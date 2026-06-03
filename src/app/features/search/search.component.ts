import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductListComponent } from '../products/product-list.component';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, ProductListComponent],
  template: `
    <section class="page-shell">
      <h2>Search Products</h2>
      <app-product-list></app-product-list>
    </section>
  `
})
export class SearchComponent {}
