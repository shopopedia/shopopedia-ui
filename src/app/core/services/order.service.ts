import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../../app.config';

export interface OrderPayload {
  items: Array<{ productId: number; quantity: number }>;
  shippingAddress: string;
}

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private readonly apiUrl = API_CONFIG.order;

  constructor(private http: HttpClient) {}

  placeOrder(payload: OrderPayload): Observable<unknown> {
    return this.http.post(this.apiUrl, payload);
  }
}
