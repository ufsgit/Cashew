import {
  Component, inject, signal, ChangeDetectionStrategy, ViewChild, ElementRef
} from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ToolbarComponent } from '../../shared/components/toolbar/toolbar.component';
import { RhsPanelComponent } from '../../shared/components/rhs-panel/rhs-panel.component';
import { SideMenuComponent } from '../../shared/components/side-menu/side-menu.component';
import { KeyboardService } from '../../core/services/keyboard.service';
import { CompanyService } from '../../core/services/company.service';
import { DateService } from '../../core/services/date.service';
import { RhsAction, Company } from '../../core/models/erp.models';

@Component({
  selector: 'app-gateway-layout',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, ToolbarComponent, RhsPanelComponent, SideMenuComponent, FormsModule],
  template: `
    <div class="app-shell">
      <app-toolbar />

      <!-- Top Navigation Bar -->
      <div class="gateway-nav">
        <app-side-menu />
      </div>

      <div class="gateway-body">
        <!-- Center: Router outlet / Welcome -->
        <div class="gateway-center">
          <router-outlet />
          @if (showWelcome()) {
            <div class="gateway-welcome">
              <div class="welcome-logo">🥜</div>
              <div class="welcome-title">Cashew ERP</div>
              <div class="welcome-sub">TallyPrime-inspired Manufacturing ERP · Angular 21 · Zoneless Signals</div>
              <div class="welcome-hint">
                <span>Press a key to navigate</span>
                <span class="hint-sep">·</span>
                <span><kbd>F4</kbd> Go To</span>
                <span class="hint-sep">·</span>
                <span><kbd>Esc</kbd> Back</span>
              </div>
              <div class="welcome-stats">
                <div class="stat-card">
                  <div class="stat-value">10</div>
                  <div class="stat-label">Modules</div>
                </div>
                <div class="stat-card">
                  <div class="stat-value">{{ date.formatToday() }}</div>
                  <div class="stat-label">Active Date</div>
                </div>
                <div class="stat-card">
                  <div class="stat-value">{{ company.activeCompany().financialYear }}</div>
                  <div class="stat-label">Financial Year</div>
                </div>
              </div>
            </div>
          }
        </div>

        <!-- Right: RHS Panel -->
        <app-rhs-panel [actions]="rhsActions" (actionTriggered)="onRhsAction($event)" />
      </div>

      <div class="status-bar">
        <span>{{ company.activeCompany().gstin }}</span>
        <span class="status-sep">|</span>
        <span>{{ company.activeCompany().state }}</span>
        <span class="status-sep">|</span>
        <span>Angular 21 · Zoneless</span>
        <span class="status-right">Press key to navigate · F4 Go To · Esc Back</span>
      </div>
    </div>

    <!-- ── F2: Change Date Popup ── -->
    @if (showDatePopup()) {
      <div class="overlay" (click)="closeDatePopup()">
        <div class="popup" (click)="$event.stopPropagation()">
          <div class="popup-title">Change Date <span class="popup-key">F2</span></div>
          <div class="popup-body">
            <div class="popup-field">
              <label>Current Date</label>
              <div class="current-val">{{ date.formatToday() }}</div>
            </div>
            <div class="popup-field">
              <label>New Date (DD-MM-YYYY)</label>
              <input #dateInput class="popup-input" [(ngModel)]="dateInputValue"
                placeholder="05-06-2026"
                (keydown.enter)="applyDate()"
                (keydown.escape)="closeDatePopup()" />
            </div>
            <div class="popup-hint">Enter date in DD-MM-YYYY format and press Enter</div>
          </div>
          <div class="popup-actions">
            <button class="popup-btn primary" (click)="applyDate()">Accept (Enter)</button>
            <button class="popup-btn" (click)="closeDatePopup()">Cancel (Esc)</button>
          </div>
        </div>
      </div>
    }

    <!-- ── F3: Change Company Popup ── -->
    @if (showCompanyPopup()) {
      <div class="overlay" (click)="closeCompanyPopup()">
        <div class="popup" (click)="$event.stopPropagation()">
          <div class="popup-title">Change Company <span class="popup-key">F3</span></div>
          <div class="popup-body">
            @for (c of company.companies(); track c.id) {
              <button class="company-item"
                [class.active]="c.id === company.activeCompany().id"
                (click)="selectCompany(c)"
                (keydown.escape)="closeCompanyPopup()">
                <div class="company-name">{{ c.name }}</div>
                <div class="company-meta">{{ c.state }} · {{ c.financialYear }}</div>
                @if (c.id === company.activeCompany().id) {
                  <span class="company-active-badge">Active</span>
                }
              </button>
            }
          </div>
          <div class="popup-actions">
            <button class="popup-btn" (click)="closeCompanyPopup()">Cancel (Esc)</button>
          </div>
        </div>
      </div>
    }

    <!-- ── F4: Go To Popup ── -->
    @if (showGoToPopup()) {
      <div class="overlay" (click)="closeGoToPopup()">
        <div class="popup goto-popup" (click)="$event.stopPropagation()">
          <div class="popup-title">Go To <span class="popup-key">F4</span></div>
          <div class="popup-body">
            <input #goToInput class="popup-input" [(ngModel)]="goToQuery"
              placeholder="Type a module or screen name..."
              (input)="filterGoTo()"
              (keydown.enter)="acceptGoTo()"
              (keydown.escape)="closeGoToPopup()" />
            <div class="goto-results">
              @for (r of goToResults(); track r.route) {
                <button class="goto-item" (click)="goToRoute(r.route)">
                  <span class="goto-module">{{ r.module }}</span>
                  <span class="goto-label">{{ r.label }}</span>
                </button>
              }
              @if (goToResults().length === 0 && goToQuery.length > 0) {
                <div class="goto-empty">No results found</div>
              }
            </div>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .app-shell { display:grid; grid-template-rows:var(--toolbar-height) var(--gateway-nav-height, 36px) 1fr var(--statusbar-height); height:100vh; width:100vw; overflow:hidden; }
    .gateway-nav { overflow:visible; background:var(--clr-bg-header); border-bottom:1px solid var(--clr-border); z-index:200; }
    .gateway-body { display:grid; grid-template-columns:1fr auto; overflow:hidden; background:var(--clr-bg-gateway); }
    .gateway-center { overflow:auto; display:flex; flex-direction:column; }
    .gateway-welcome { display:flex; flex-direction:column; align-items:center; justify-content:center; height:100%; gap:var(--space-6); text-align:center; padding:var(--space-12); }
    .welcome-logo { font-size:48px; }
    .welcome-title { font-size:var(--font-size-2xl); font-weight:var(--font-weight-bold); color:var(--clr-text-accent); letter-spacing:2px; }
    .welcome-sub { font-size:var(--font-size-base); color:var(--clr-text-muted); }
    .welcome-hint { display:flex; align-items:center; gap:var(--space-4); font-size:var(--font-size-sm); color:var(--clr-text-secondary); background:var(--clr-bg-surface); padding:var(--space-3) var(--space-8); border-radius:var(--radius-lg); box-shadow:var(--shadow-sm); }
    .hint-sep { color:var(--clr-border-light); }
    kbd { font-family:var(--font-mono); font-size:11px; background:var(--clr-bg-surface); box-shadow: 0 1px 2px rgba(0,0,0,0.1); border-radius:4px; padding:1px 5px; color:var(--clr-text-accent); font-weight:600; }
    .welcome-stats { display:flex; gap:var(--space-8); }
    .stat-card { background:var(--clr-bg-surface); box-shadow:var(--shadow-md); border-radius:var(--radius-md); padding:var(--space-6) var(--space-10); text-align:center; transition: transform 0.2s ease, box-shadow 0.2s ease; cursor: default; }
    .stat-card:hover { transform: translateY(-2px); box-shadow:var(--shadow-lg); }
    .stat-value { font-size:var(--font-size-lg); font-weight:var(--font-weight-bold); color:var(--clr-text-accent); font-family:var(--font-mono); }
    .stat-label { font-size:var(--font-size-xs); color:var(--clr-text-muted); text-transform:uppercase; letter-spacing:0.6px; margin-top:var(--space-1); }
    .status-bar { display:flex; align-items:center; gap:var(--space-4); padding:0 var(--space-6); height:var(--statusbar-height); background:var(--clr-primary-dark); border-top:1px solid var(--clr-border); font-size:var(--font-size-xs); color:var(--clr-text-white); }
    .status-sep { color:var(--clr-primary-light); }
    .status-right { margin-left:auto; color:var(--clr-text-white); opacity:0.8; }

    /* Overlay & Popup */
    .overlay { position:fixed; inset:0; background:rgba(0,0,0,0.55); z-index:1000; display:flex; align-items:center; justify-content:center; }
    .popup { background:var(--clr-bg-surface); border:1px solid var(--clr-border); border-radius:var(--radius-md); min-width:380px; max-width:520px; width:100%; box-shadow:0 8px 32px rgba(0,0,0,0.4); }
    .popup-title { display:flex; align-items:center; justify-content:space-between; padding:var(--space-4) var(--space-6); background:var(--clr-bg-header); border-bottom:1px solid var(--clr-border); font-size:var(--font-size-sm); font-weight:var(--font-weight-semi); color:var(--clr-text-primary); border-radius:var(--radius-md) var(--radius-md) 0 0; }
    .popup-key { font-family:var(--font-mono); font-size:var(--font-size-xs); background:var(--clr-rhs-key-bg); border:1px solid var(--clr-border); border-radius:3px; padding:1px 6px; color:var(--clr-text-accent); }
    .popup-body { padding:var(--space-6); display:flex; flex-direction:column; gap:var(--space-4); }
    .popup-field { display:flex; flex-direction:column; gap:var(--space-1); }
    .popup-field label { font-size:var(--font-size-xs); color:var(--clr-text-muted); text-transform:uppercase; font-weight:600; }
    .current-val { font-family:var(--font-mono); font-size:var(--font-size-lg); color:var(--clr-text-accent); font-weight:bold; }
    .popup-input { background:var(--clr-bg-panel); border:1px solid var(--clr-primary); color:var(--clr-text-primary); padding:var(--space-3) var(--space-4); border-radius:var(--radius-sm); font-family:var(--font-mono); font-size:var(--font-size-base); width:100%; outline:none; }
    .popup-hint { font-size:var(--font-size-xs); color:var(--clr-text-muted); }
    .popup-actions { display:flex; gap:var(--space-3); padding:var(--space-4) var(--space-6); border-top:1px solid var(--clr-border); }
    .popup-btn { padding:var(--space-2) var(--space-4); border:1px solid var(--clr-border); background:transparent; color:var(--clr-text-primary); border-radius:var(--radius-sm); cursor:pointer; font-size:var(--font-size-sm); }
    .popup-btn.primary { background:var(--clr-primary); color:white; border-color:var(--clr-primary); }
    .popup-btn:hover { background:var(--clr-bg-selected); }
    .popup-btn.primary:hover { background:var(--clr-primary-dark); }

    /* Company switcher */
    .company-item { display:flex; flex-direction:column; gap:2px; padding:var(--space-3) var(--space-4); background:var(--clr-bg-panel); border:1px solid var(--clr-border); border-radius:var(--radius-sm); cursor:pointer; text-align:left; position:relative; width:100%; transition:background var(--transition-fast); }
    .company-item:hover { background:var(--clr-bg-selected); border-color:var(--clr-primary); }
    .company-item.active { border-color:var(--clr-primary); background:rgba(58,130,246,0.08); }
    .company-name { font-size:var(--font-size-sm); font-weight:var(--font-weight-semi); color:var(--clr-text-primary); }
    .company-meta { font-size:var(--font-size-xs); color:var(--clr-text-muted); }
    .company-active-badge { position:absolute; top:var(--space-2); right:var(--space-3); font-size:9px; background:var(--clr-primary); color:white; padding:1px 6px; border-radius:10px; text-transform:uppercase; font-weight:bold; }

    /* Go To popup */
    .goto-popup { min-width:480px; }
    .goto-results { display:flex; flex-direction:column; gap:2px; max-height:280px; overflow-y:auto; margin-top:var(--space-2); }
    .goto-item { display:flex; align-items:center; gap:var(--space-4); padding:var(--space-2) var(--space-3); background:transparent; border:none; border-radius:var(--radius-sm); cursor:pointer; text-align:left; width:100%; }
    .goto-item:hover { background:var(--clr-bg-selected); }
    .goto-module { font-size:var(--font-size-xs); color:var(--clr-text-accent); background:var(--clr-rhs-key-bg); border:1px solid var(--clr-border); border-radius:3px; padding:1px 6px; min-width:70px; text-align:center; flex-shrink:0; }
    .goto-label { font-size:var(--font-size-sm); color:var(--clr-text-primary); }
    .goto-empty { font-size:var(--font-size-sm); color:var(--clr-text-muted); text-align:center; padding:var(--space-6); }
  `]
})
export class GatewayLayoutComponent {
  protected company = inject(CompanyService);
  protected date    = inject(DateService);
  private   kb      = inject(KeyboardService);
  private   router  = inject(Router);

  readonly showWelcome      = signal(true);
  readonly showDatePopup    = signal(false);
  readonly showCompanyPopup = signal(false);
  readonly showGoToPopup    = signal(false);
  readonly goToResults      = signal<{ module: string; label: string; route: string }[]>([]);

  dateInputValue = '';
  goToQuery = '';

  // All navigable routes for Go To search
  private readonly allRoutes: { module: string; label: string; route: string }[] = [
    { module: 'Dashboard', label: 'Executive Overview',      route: '/dashboard/executive-overview' },
    { module: 'Dashboard', label: 'Production Monitor',      route: '/dashboard/production-monitor' },
    { module: 'Dashboard', label: 'Inventory Alerts',        route: '/dashboard/inventory-alerts' },
    { module: 'Masters',   label: 'Company Management',      route: '/masters/company' },
    { module: 'Masters',   label: 'Warehouse',               route: '/masters/warehouse' },
    { module: 'Masters',   label: 'Item Group',              route: '/masters/item-group' },
    { module: 'Masters',   label: 'Item',                    route: '/masters/item' },
    { module: 'Procure',   label: 'Purchase Orders',         route: '/procurement/purchase-orders' },
    { module: 'Procure',   label: 'GRN',                     route: '/procurement/grn' },
    { module: 'Prod',      label: 'Batch Creation',          route: '/production/batch-creation' },
    { module: 'Job Work',  label: 'External Job Work',       route: '/job-work/external-job-work' },
    { module: 'Job Work',  label: 'Job Work Receipt',        route: '/job-work/receipt' },
    { module: 'Inventory', label: 'Stock Transfer',          route: '/inventory/stock-transfer' },
    { module: 'Inventory', label: 'Stock Adjustment',        route: '/inventory/stock-adjustment' },
    { module: 'Sales',     label: 'Sales Orders',            route: '/sales/sales-orders' },
    { module: 'Sales',     label: 'Tax Invoicing',           route: '/sales/tax-invoicing' },
    { module: 'HR',        label: 'Employee Directory',      route: '/hr/employee-directory' },
    { module: 'Finance',   label: 'Journal',                 route: '/finance/journal' },
    { module: 'Finance',   label: 'Receipt',                 route: '/finance/receipt' },
    { module: 'Finance',   label: 'Payment',                 route: '/finance/payment' },
    { module: 'Reports',   label: 'Stock Ledger',            route: '/reports/ledger' },
    { module: 'Reports',   label: 'Trial Balance',           route: '/reports/accounting' },
    { module: 'Reports',   label: 'Profit & Loss',           route: '/reports/tax' },
  ];

  readonly rhsActions: RhsAction[] = [
    { fKey: 'F2',     label: 'Change Date',    action: 'changeDate' },
    { fKey: 'F3',     label: 'Change Company', action: 'changeCompany' },
    { fKey: 'F4',     label: 'Go To',          action: 'goTo', separator: true },
  ];

  constructor() {
    this.kb.setContext('side-menu');
    this.router.events.subscribe(() => {
      this.showWelcome.set(this.router.url === '/');
    });

    // Handle keyboard shortcuts from hotkey$ stream
    this.kb.hotkey$.pipe(takeUntilDestroyed()).subscribe(e => {
      if (e.combo === 'Escape') {
        if (this.showDatePopup())    { this.closeDatePopup();    return; }
        if (this.showCompanyPopup()) { this.closeCompanyPopup(); return; }
        if (this.showGoToPopup())    { this.closeGoToPopup();    return; }
      }
      if (e.combo === 'F2')     { this.onRhsAction('changeDate');    return; }
      if (e.combo === 'F3')     { this.onRhsAction('changeCompany'); return; }
      if (e.combo === 'F4')     { this.onRhsAction('goTo');          return; }
    });
  }

  onRhsAction(action: string): void {
    switch (action) {
      case 'changeDate':
        const d = this.date.activeDate();
        this.dateInputValue = `${String(d.day).padStart(2,'0')}-${String(d.month).padStart(2,'0')}-${d.year}`;
        this.showDatePopup.set(true);
        this.kb.pushContext('modal');
        setTimeout(() => (document.querySelector('.popup-input') as HTMLInputElement)?.focus(), 50);
        break;
      case 'changeCompany':
        this.showCompanyPopup.set(true);
        this.kb.pushContext('modal');
        break;
      case 'goTo':
        this.goToQuery = '';
        this.goToResults.set(this.allRoutes.slice(0, 10));
        this.showGoToPopup.set(true);
        this.kb.pushContext('modal');
        setTimeout(() => (document.querySelector('.goto-popup .popup-input') as HTMLInputElement)?.focus(), 50);
        break;
    }
  }

  // ── Date popup ──
  applyDate(): void {
    const parsed = this.date.parse(this.dateInputValue);
    if (parsed) {
      this.date.setDate(parsed);
    }
    this.closeDatePopup();
  }

  closeDatePopup(): void {
    this.showDatePopup.set(false);
    this.kb.popContext();
  }

  // ── Company popup ──
  selectCompany(c: Company): void {
    this.company.switchCompany(c.id);
    this.closeCompanyPopup();
  }

  closeCompanyPopup(): void {
    this.showCompanyPopup.set(false);
    this.kb.popContext();
  }

  // ── Go To popup ──
  filterGoTo(): void {
    const q = this.goToQuery.toLowerCase().trim();
    if (!q) {
      this.goToResults.set(this.allRoutes.slice(0, 10));
    } else {
      this.goToResults.set(
        this.allRoutes.filter(r =>
          r.label.toLowerCase().includes(q) || r.module.toLowerCase().includes(q)
        )
      );
    }
  }

  acceptGoTo(): void {
    const first = this.goToResults()[0];
    if (first) this.goToRoute(first.route);
  }

  goToRoute(route: string): void {
    this.closeGoToPopup();
    this.router.navigateByUrl(route);
  }

  closeGoToPopup(): void {
    this.showGoToPopup.set(false);
    this.kb.popContext();
  }
}
