import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService, UserRegistrationPayload } from '../../core/services/user.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="page-shell">
      <h2>User Registration</h2>
      <form (ngSubmit)="register()">
        <label>
          First Name
          <input type="text" [(ngModel)]="model.firstName" name="firstName" required />
        </label>
        <label>
          Email
          <input type="email" [(ngModel)]="model.email" name="email" required />
        </label>
        <label>
          Contact
          <input type="tel" [(ngModel)]="model.contact" name="contact" required />
        </label>
        <label>
          Password
          <input type="password" [(ngModel)]="model.password" name="password" required />
        </label>
        <button type="submit" [disabled]="loading">Register</button>
      </form>
      <div class="status-message" *ngIf="message">{{ message }}</div>
    </section>
  `
})
export class RegisterComponent {
  model: UserRegistrationPayload = {
    firstName: '',
    email: '',
    contact: '',
    password: ''
  };
  loading = false;
  message = '';

  constructor(private userService: UserService) {}

  register(): void {
    if (!this.model.firstName || !this.model.email || !this.model.contact || !this.model.password) {
      this.message = 'Please fill in all fields.';
      return;
    }

    this.loading = true;
    this.message = '';
    this.userService.registerUser(this.model).subscribe({
      next: () => {
        this.message = 'Registration complete. You can now log in or begin shopping.';
        this.loading = false;
      },
      error: err => {
        console.error(err);
        const backendMessage = err?.error?.message || err?.message;
        this.message = backendMessage
          ? `Registration failed: ${backendMessage}`
          : 'Registration failed. Please try again.';
        this.loading = false;
      }
    });
  }
}
