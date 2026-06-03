import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-single',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="page-shell">
      <h2>Product Detail</h2>
      <p *ngIf="productId">Viewing product {{ productId }}.</p>
      <p *ngIf="!productId">Product not found.</p>
    </section>
  `
})
export class ProductSingleComponent {
  productId = this.route.snapshot.paramMap.get('id');

  constructor(private route: ActivatedRoute) {}
}
