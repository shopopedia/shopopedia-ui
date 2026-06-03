import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-product-add',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="page-shell">
      <h2>Add a Product</h2>
      <form (ngSubmit)="createProduct()">
        <label>
          Name
          <input type="text" [(ngModel)]="product.name" name="name" required />
        </label>
        <label>
          Description
          <textarea [(ngModel)]="product.description" name="description"></textarea>
        </label>
        <label>
          Price
          <input type="number" [(ngModel)]="product.price" name="price" required min="0" />
        </label>
        <label>
          Image URL
          <input type="text" [(ngModel)]="product.imageUrl" name="imageUrl" />
        </label>
        <button type="submit" [disabled]="loading">Create Product</button>
      </form>
      <div class="status-message" *ngIf="message">{{ message }}</div>
    </section>
  `
})
export class ProductAddComponent {
  product: Partial<Product> = {
    name: '',
    description: '',
    price: 0,
    imageUrl: ''
  };
  loading = false;
  message = '';

  constructor(private productService: ProductService) {}

  createProduct(): void {
    if (!this.product.name || this.product.price == null) {
      this.message = 'Name and price are required.';
      return;
    }

    this.loading = true;
    this.message = '';
    this.productService.addProduct(this.product as Product).subscribe({
      next: () => {
        this.message = 'Product added successfully.';
        this.loading = false;
        this.product = { name: '', description: '', price: 0, imageUrl: '' };
      },
      error: err => {
        this.message = 'Unable to add product right now.';
        console.error(err);
        this.loading = false;
      }
    });
  }
}
