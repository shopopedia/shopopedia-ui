import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrderService, OrderPayload } from '../../core/services/order.service';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="page-shell">
      <h2>Place Order</h2>
      <form (ngSubmit)="placeOrder()">
        <label>
          Shipping Address
          <textarea [(ngModel)]="address" name="address" required></textarea>
        </label>
        <label>
          Order Notes
          <textarea [(ngModel)]="notes" name="notes"></textarea>
        </label>
        <button type="submit" [disabled]="loading">Place Order</button>
      </form>
      <div class="status-message" *ngIf="message">{{ message }}</div>
    </section>
  `
})
export class OrderComponent {
  address = '';
  notes = '';
  loading = false;
  message = '';

  constructor(private orderService: OrderService) {}

  placeOrder(): void {
    if (!this.address.trim()) {
      this.message = 'Please enter a shipping address.';
      return;
    }

    this.loading = true;
    this.message = '';

    const payload: OrderPayload = {
      items: [],
      shippingAddress: this.address.trim()
    };

    this.orderService.placeOrder(payload).subscribe({
      next: () => {
        this.message = 'Order placed successfully. Thank you!';
        this.loading = false;
        this.address = '';
        this.notes = '';
      },
      error: err => {
        this.message = 'Unable to place your order at this time.';
        console.error(err);
        this.loading = false;
      }
    });
  }
}
