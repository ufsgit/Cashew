import {
  Component, input, output, inject, ChangeDetectionStrategy, signal
} from '@angular/core';
import { RhsAction } from '../../../core/models/erp.models';

import { KeyboardService } from '../../../core/services/keyboard.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-rhs-panel',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="rhs-panel" [class.closed]="!isOpen()">
      <div class="rhs-title">
        @if (isOpen()) {
          <span>Actions</span>
        }
        <button class="toggle-btn" (click)="togglePanel()" [title]="isOpen() ? 'Collapse' : 'Expand'">
          {{ isOpen() ? '»' : '«' }}
        </button>
      </div>
      <div class="rhs-list">
        @for (action of actions(); track action.fKey) {
          @if (action.separator) {
            <div class="rhs-separator"></div>
          }
          <button
            class="rhs-item"
            [class.disabled]="action.disabled"
            (click)="onAction(action)"
            [disabled]="action.disabled ?? false"
            [title]="!isOpen() ? action.label : ''">
            <span class="rhs-key">{{ action.fKey }}</span>
            @if (isOpen()) {
              <span class="rhs-label">{{ action.label }}</span>
            }
          </button>
        }
      </div>
    </div>
  `,
  styles: [`
    .rhs-panel { width: var(--rhs-panel-width); background: var(--clr-rhs-bg); border-left: 1px solid var(--clr-rhs-border); display: flex; flex-direction: column; overflow: hidden; flex-shrink: 0; transition: width 0.3s ease; }
    .rhs-panel.closed { width: 44px; }
    .rhs-title { font-size: var(--font-size-xs); font-weight: var(--font-weight-semi); color: var(--clr-text-muted); text-transform: uppercase; letter-spacing: 0.8px; padding: var(--space-3) var(--space-4); border-bottom: 1px solid var(--clr-rhs-border); display: flex; justify-content: space-between; align-items: center; min-height: 40px; }
    .rhs-panel.closed .rhs-title { padding: var(--space-3) 0; justify-content: center; }
    .toggle-btn { background: none; border: none; cursor: pointer; color: var(--clr-text-muted); font-size: 16px; padding: 2px 6px; border-radius: 4px; transition: background 0.2s; }
    .toggle-btn:hover { background: var(--clr-rhs-key-bg); color: var(--clr-text-primary); }
    .rhs-list { display: flex; flex-direction: column; padding: var(--space-2) 0; overflow-y: auto; flex: 1; overflow-x: hidden; }
    .rhs-item { display: flex; align-items: center; gap: var(--space-3); padding: var(--space-2) var(--space-4); background: transparent; border: none; cursor: pointer; text-align: left; transition: background var(--transition-fast); min-height: 28px; width: 100%; }
    .rhs-panel.closed .rhs-item { padding: var(--space-2) 2px; justify-content: center; }
    .rhs-item:hover:not(.disabled) { background: var(--clr-rhs-key-bg); }
    .rhs-item.disabled { opacity: 0.35; cursor: not-allowed; }
    .rhs-key { font-family: var(--font-mono); font-size: var(--font-size-xs); font-weight: var(--font-weight-semi); color: var(--clr-rhs-key-label); background: var(--clr-rhs-key-bg); border: 1px solid var(--clr-rhs-border); border-radius: var(--radius-sm); padding: 1px 4px; min-width: 36px; text-align: center; white-space: nowrap; flex-shrink: 0; }
    .rhs-label { font-size: var(--font-size-sm); color: var(--clr-text-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .rhs-separator { height: 1px; background: var(--clr-rhs-border); margin: var(--space-2) var(--space-4); }
    .rhs-panel.closed .rhs-separator { margin: var(--space-2) 8px; }
  `]
})
export class RhsPanelComponent {
  actions = input.required<RhsAction[]>();
  actionTriggered = output<string>();
  
  isOpen = signal<boolean>(true);
  
  private kb = inject(KeyboardService);

  constructor() {
    this.kb.hotkey$.pipe(takeUntilDestroyed()).subscribe((e: import('../../../core/services/keyboard.service').HotkeyEvent) => {
      // Find a matching action that isn't disabled
      const matchedAction = this.actions().find(a => a.fKey === e.combo && !a.disabled);
      if (matchedAction) {
        this.onAction(matchedAction);
      }
    });
  }

  togglePanel(): void {
    this.isOpen.update(v => !v);
  }

  onAction(action: RhsAction): void {
    if (!action.disabled) this.actionTriggered.emit(action.action);
  }
}
