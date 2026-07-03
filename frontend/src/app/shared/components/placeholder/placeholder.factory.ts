import { Component, ChangeDetectionStrategy } from '@angular/core';

function createPlaceholderComponent(title: string, icon: string, description: string) {
  @Component({
    selector: 'app-placeholder',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
      <div class="placeholder-screen">
        <div class="placeholder-icon">{{ icon }}</div>
        <div class="placeholder-title">{{ title }}</div>
        <div class="placeholder-desc">{{ description }}</div>
        <div class="placeholder-badge">Sprint Implementation Pending</div>
      </div>
    `,
    styles: [`
      .placeholder-screen {
        display: flex; flex-direction: column;
        align-items: center; justify-content: center;
        height: 100%; gap: var(--space-6);
        text-align: center; padding: var(--space-16);
        background: var(--clr-bg-surface);
      }
      .placeholder-icon { font-size: 40px; }
      .placeholder-title {
        font-size: var(--font-size-xl); font-weight: var(--font-weight-semi);
        color: var(--clr-text-accent);
      }
      .placeholder-desc { font-size: var(--font-size-base); color: var(--clr-text-muted); max-width: 400px; }
      .placeholder-badge {
        font-size: var(--font-size-xs); color: var(--clr-text-muted);
        background: var(--clr-bg-panel); border: 1px solid var(--clr-border);
        border-radius: 12px; padding: var(--space-2) var(--space-6);
        text-transform: uppercase; letter-spacing: 0.8px;
      }
    `]
  })
  class PlaceholderComponent {
    protected title = title;
    protected icon = icon;
    protected description = description;
  }
  return PlaceholderComponent;
}
