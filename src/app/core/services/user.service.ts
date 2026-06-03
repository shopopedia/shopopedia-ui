import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../../app.config';

export interface UserRegistrationPayload {
  firstName: string;
  email: string;
  contact: string;
  password: string;
}

export interface UserLoginPayload {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly apiUrl = API_CONFIG.user;

  constructor(private http: HttpClient) {}

  registerUser(payload: UserRegistrationPayload): Observable<unknown> {
    return this.http.post(this.apiUrl, {
      name: payload.firstName,
      email: payload.email,
      contact: payload.contact,
      password: payload.password
    });
  }

  loginUser(payload: UserLoginPayload): Observable<unknown> {
    return this.http.post(`${this.apiUrl}/login`, payload);
  }
}
