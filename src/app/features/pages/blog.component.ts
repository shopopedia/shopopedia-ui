import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="page-shell">
      <h2>Blog</h2>
      <p>Read the latest news, promotions, and product updates from Shopopedia.</p>
      <p>More blog content will be added here soon.</p>
    </section>
  `
})
export class BlogComponent {}
