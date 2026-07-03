import {
  Component, inject, input, output, signal,
  ChangeDetectionStrategy, OnInit, OnDestroy
} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToolbarComponent } from '../../shared/components/toolbar/toolbar.component';
import { RhsPanelComponent } from '../../shared/components/rhs-panel/rhs-panel.component';
import { SideMenuComponent } from '../../shared/components/side-menu/side-menu.component';
import { KeyboardService } from '../../core/services/keyboard.service';
import { RhsAction } from '../../core/models/erp.models';

@Component({
  selector: 'app-voucher-layout',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, ToolbarComponent, RhsPanelComponent, SideMenuComponent],
  template: `
    <div class="app-shell">
      <app-toolbar />

      <!-- Top Navigation Bar -->
      <div class="voucher-nav">
        <app-side-menu />
      </div>

      <div class="main-with-rhs">
        <!-- Main voucher area -->
        <div class="voucher-container">
          <router-outlet />
        </div>

        <!-- RHS panel -->
        <app-rhs-panel [actions]="defaultActions" (actionTriggered)="onAction($event)" />
      </div>

      <div class="status-bar">
        <span class="status-hint">Ctrl+A: Accept · Alt+X: Cancel · Alt+D: Delete · Alt+P: Print · F4: Go To · Esc: Back</span>
        <span class="status-right">Voucher Mode</span>
      </div>
    </div>
  `,
  styles: [`
    .app-shell {
      display: grid;
      grid-template-rows: var(--toolbar-height) var(--gateway-nav-height) 1fr var(--statusbar-height);
      height: 100vh; width: 100vw; overflow: hidden;
    }
    .voucher-nav { overflow: visible; background: var(--clr-bg-header); border-bottom: 1px solid var(--clr-border); z-index: 200; }
    .main-with-rhs {
      display: grid;
      grid-template-columns: 1fr auto;
      overflow: hidden;
      background: var(--clr-bg-gateway);
    }
    .voucher-container {
      overflow: hidden;
      display: flex;
      flex-direction: column;
      background: var(--clr-bg-surface);
    }
    .status-bar {
      display: flex;
      align-items: center;
      padding: 0 var(--space-6);
      height: var(--statusbar-height);
      background: var(--clr-primary-dark);
      border-top: 1px solid var(--clr-border);
      font-size: var(--font-size-xs);
      color: var(--clr-text-muted);
    }
    .status-hint { color: var(--clr-text-muted); }
    .status-right { margin-left: auto; color: var(--clr-text-accent); }
  `]
})
export class VoucherLayoutComponent implements OnInit, OnDestroy {
  protected kb = inject(KeyboardService);

  readonly defaultActions: RhsAction[] = [
    { fKey: 'Ctrl+A', label: 'Accept',  action: 'accept' },
    { fKey: 'Alt+X',  label: 'Cancel',  action: 'cancel', separator: true },
    { fKey: 'Alt+D',  label: 'Delete',  action: 'delete' },
    { fKey: 'Alt+P',  label: 'Print',   action: 'print',  separator: true },
    { fKey: 'Alt+C',  label: 'Create Master', action: 'createMaster', separator: true },
    { fKey: 'F12',    label: 'Configure', action: 'configure' },
  ];

  actionTriggered = output<string>();

  ngOnInit(): void  { this.kb.pushContext('voucher'); }
  ngOnDestroy(): void { this.kb.popContext(); }

  onAction(action: string): void {
    this.actionTriggered.emit(action);
  }
}
