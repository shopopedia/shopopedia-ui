import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../../app.config';

export interface CartItemPayload {
  productId: number;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly apiUrl = API_CONFIG.cart;

  constructor(private http: HttpClient) {}

  addToCart(item: CartItemPayload): Observable<unknown> {
    return this.http.post(this.apiUrl, item);
  }
}
