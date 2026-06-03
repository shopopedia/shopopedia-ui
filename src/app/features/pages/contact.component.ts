import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="page-shell">
      <h2>Contact Us</h2>
      <p>Have questions? Reach out and we will get back to you quickly.</p>
      <p>Email: support&#64;shopopedia.local</p>
    </section>
  `
})
export class ContactComponent {}
