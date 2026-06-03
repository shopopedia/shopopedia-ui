import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../../core/models/product.model';
import { ProductService } from '../../core/services/product.service';
import { SearchService } from '../../core/services/search.service';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css'],
  providers: [ProductService, SearchService, CartService]
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  searchTerm = '';
  loading = false;
  error = '';
  cartMessage = '';
  addingToCart = false;

  constructor(
    private productService: ProductService,
    private searchService: SearchService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.error = '';
    this.productService.getProducts().subscribe({
      next: products => {
        this.products = products;
        this.loading = false;
      },
      error: err => {
        this.error = 'Unable to load products. Please try again later.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  searchProducts(): void {
    const query = this.searchTerm.trim();
    if (!query) {
      this.loadProducts();
      return;
    }

    this.loading = true;
    this.error = '';
    this.searchService.searchProducts(query).subscribe({
      next: products => {
        this.products = products;
        this.loading = false;
      },
      error: err => {
        this.error = 'Search failed. Please check your connection and try again.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  addToCart(product: Product): void {
    this.addingToCart = true;
    this.cartMessage = '';

    this.cartService.addToCart({ productId: product.id, quantity: 1 }).subscribe({
      next: () => {
        this.cartMessage = `${product.name} was added to your cart.`;
        this.addingToCart = false;
      },
      error: err => {
        this.cartMessage = 'Unable to add item to cart right now.';
        this.addingToCart = false;
        console.error(err);
      }
    });
  }
}
