import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { UserService, UserLoginPayload } from '../../core/services/user.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <section class="auth-shell">
      <div class="auth-card">
        <h2>Login to Shopopedia</h2>
        <p>Enter your email and password to continue shopping.</p>
        <form (ngSubmit)="login()">
          <label>
            Email
            <input type="email" name="email" [(ngModel)]="model.email" required />
          </label>
          <label>
            Password
            <input type="password" name="password" [(ngModel)]="model.password" required />
          </label>
          <button type="submit" [disabled]="loading">Login</button>
        </form>
        <p class="small-text">
          Don’t have an account? <a routerLink="/register">Register here</a>.
        </p>
        <div class="status" *ngIf="message">{{ message }}</div>
      </div>
    </section>
  `,
  styles: [
    `
      .auth-shell {
        min-height: calc(100vh - 96px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 2rem;
        background: #f8fafc;
      }
      .auth-card {
        width: min(520px, 100%);
        background: #fff;
        padding: 2rem;
        border-radius: 1.25rem;
        box-shadow: 0 24px 60px rgba(15, 23, 42, 0.08);
      }
      .auth-card h2 {
        margin: 0 0 0.75rem;
        font-size: 2rem;
      }
      .auth-card p {
        margin: 0 0 1.5rem;
        color: #475569;
        line-height: 1.75;
      }
      form {
        display: grid;
        gap: 1rem;
      }
      label {
        display: grid;
        gap: 0.55rem;
        color: #334155;
        font-weight: 600;
      }
      input {
        width: 100%;
        padding: 0.95rem 1rem;
        border-radius: 0.85rem;
        border: 1px solid rgba(148, 163, 184, 0.35);
        font-size: 1rem;
      }
      button {
        width: 100%;
        padding: 0.95rem 1rem;
        border: none;
        border-radius: 999px;
        background: #2563eb;
        color: #fff;
        font-weight: 700;
        cursor: pointer;
      }
      button:disabled {
        opacity: 0.7;
        cursor: not-allowed;
      }
      .small-text {
        margin: 1rem 0 0;
        color: #64748b;
      }
      .small-text a {
        color: #2563eb;
        text-decoration: none;
      }
      .status {
        margin-top: 1rem;
        color: #334155;
      }
    `
  ]
})
export class LoginComponent {
  model: UserLoginPayload = { email: '', password: '' };
  loading = false;
  message = '';

  constructor(private userService: UserService, private router: Router) {}

  login(): void {
    if (!this.model.email || !this.model.password) {
      this.message = 'Please enter both email and password.';
      return;
    }

    this.loading = true;
    this.message = '';

    this.userService.loginUser(this.model).subscribe({
      next: () => {
        this.message = 'Login successful. Redirecting to shop...';
        this.router.navigate(['/shop']);
      },
      error: err => {
        console.error(err);
        this.message = 'Login failed. Please check your credentials and try again.';
        this.loading = false;
      }
    });
  }
}
