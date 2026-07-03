import {
  Component, inject, ChangeDetectionStrategy, OnInit, OnDestroy
} from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { ToolbarComponent } from '../../shared/components/toolbar/toolbar.component';
import { RhsPanelComponent } from '../../shared/components/rhs-panel/rhs-panel.component';
import { SideMenuComponent } from '../../shared/components/side-menu/side-menu.component';
import { KeyboardService } from '../../core/services/keyboard.service';
import { RhsAction } from '../../core/models/erp.models';

@Component({
  selector: 'app-report-layout',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, ToolbarComponent, RhsPanelComponent, SideMenuComponent],
  template: `
    <div class="app-shell">
      <app-toolbar />

      <!-- Top Navigation Bar -->
      <div class="report-nav">
        <app-side-menu />
      </div>

      <div class="main-with-rhs">
        <div class="report-container">
          <router-outlet />
        </div>
        <app-rhs-panel [actions]="reportActions" (actionTriggered)="onAction($event)" />
      </div>

      <div class="status-bar">
        <span>Alt+P: Print · F12: Configure Columns · F4: Go To · Esc: Back</span>
        <span class="status-right">Report Mode</span>
      </div>
    </div>
  `,
  styles: [`
    .app-shell {
      display: grid;
      grid-template-rows: var(--toolbar-height) var(--gateway-nav-height) 1fr var(--statusbar-height);
      height: 100vh; width: 100vw; overflow: hidden;
    }
    .report-nav { overflow: visible; background: var(--clr-bg-header); border-bottom: 1px solid var(--clr-border); z-index: 200; }
    .main-with-rhs {
      display: grid;
      grid-template-columns: 1fr auto;
      overflow: hidden;
      background: var(--clr-bg-gateway);
    }
    .report-container {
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
    .status-right { margin-left: auto; color: var(--clr-text-accent); }
  `]
})
export class ReportLayoutComponent implements OnInit, OnDestroy {
  protected kb = inject(KeyboardService);
  private router = inject(Router);

  readonly reportActions: RhsAction[] = [
    { fKey: 'Alt+P',  label: 'Print',     action: 'print' },
    { fKey: 'Alt+E',  label: 'Export',    action: 'export', separator: true },
    { fKey: 'F12',    label: 'Configure', action: 'configure', separator: true },
    { fKey: 'F4',     label: 'Go To',     action: 'goTo' },
    { fKey: 'Escape', label: 'Back',      action: 'back', separator: true },
  ];

  ngOnInit(): void  { this.kb.pushContext('report'); }
  ngOnDestroy(): void { this.kb.popContext(); }

  onAction(action: string): void {
    if (action === 'back') window.history.back();
  }
}
