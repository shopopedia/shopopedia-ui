import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';
import { API_CONFIG } from '../../app.config';

@Injectable({
  providedIn: 'root'
})
export class SearchService {
  private readonly apiUrl = API_CONFIG.search;

  constructor(private http: HttpClient) {}

  searchProducts(query: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}?q=${encodeURIComponent(query)}`);
  }
}
