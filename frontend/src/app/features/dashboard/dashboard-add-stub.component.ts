import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard-add-stub',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="stub-screen">
      <div class="stub-icon">➕</div>
      <div class="stub-title">Add Dashboard Alert/Widget</div>
      <div class="stub-desc">This is a placeholder for adding or configuring items for this dashboard.</div>
      <a routerLink="../" class="btn">Go Back</a>
    </div>
  `,
  styles: [`
    .stub-screen {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100%;
      padding: var(--space-8);
      text-align: center;
      background: var(--clr-bg-surface);
      border-radius: var(--radius-lg);
    }
    .stub-icon { font-size: 64px; margin-bottom: var(--space-4); }
    .stub-title { font-size: var(--font-size-2xl); font-weight: bold; color: var(--clr-text-primary); margin-bottom: var(--space-2); }
    .stub-desc { font-size: var(--font-size-base); color: var(--clr-text-muted); margin-bottom: var(--space-6); max-width: 400px; }
    .btn {
      padding: var(--space-2) var(--space-6);
      background: var(--clr-primary);
      color: white;
      text-decoration: none;
      border-radius: var(--radius-sm);
      font-weight: 500;
    }
    .btn:hover { background: var(--clr-primary-dark); }
  `]
})
export class DashboardAddStubComponent {}
