import {
  Component, inject, signal, ChangeDetectionStrategy, output
} from '@angular/core';
import { Router } from '@angular/router';
import { CompanyService } from '../../../core/services/company.service';
import { DateService } from '../../../core/services/date.service';
import { Company } from '../../../core/models/erp.models';

@Component({
  selector: 'app-toolbar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="toolbar">
      <div class="toolbar-left">
        <span class="brand" (click)="onBrandClick()" style="cursor: pointer;">CASHEW ERP</span>
        <span class="divider-v"></span>
        <button class="company-btn" (click)="onCompanyClick()">
          <span class="company-icon">🏢</span>
          <span class="company-name">{{ activeCompany().shortName }}</span>
          <span class="company-fy">{{ activeCompany().financialYear }}</span>
        </button>
      </div>
      <div class="toolbar-center">
        <span class="breadcrumb">{{ breadcrumb() }}</span>
      </div>
      <div class="toolbar-right">
        <button class="date-btn" (click)="onDateClick()" title="F2: Change Date">
          <span class="date-label">Date:</span>
          <span class="date-value">{{ date.formatToday() }}</span>
        </button>
        <button class="search-btn" (click)="onSearch()" title="F4: Go To">
          <span>⌕</span>
          <span class="search-hint">F4</span>
        </button>
      </div>
    </div>
  `,
  styles: [`
    .toolbar {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
      height: var(--toolbar-height);
      background: var(--clr-bg-header);
      border-bottom: 1px solid var(--clr-border);
      padding: 0 var(--space-6);
      flex-shrink: 0;
    }
    .toolbar-left  { display: flex; align-items: center; gap: var(--space-4); }
    .toolbar-center { display: flex; justify-content: center; }
    .toolbar-right { display: flex; align-items: center; gap: var(--space-4); justify-content: flex-end; }
    .brand { font-size: var(--font-size-sm); font-weight: var(--font-weight-bold); color: var(--clr-text-accent); letter-spacing: 1.5px; }
    .divider-v { width: 1px; height: 18px; background: var(--clr-border); display: inline-block; }
    .company-btn {
      display: flex; align-items: center; gap: var(--space-2);
      background: var(--clr-rhs-key-bg); border: 1px solid var(--clr-border);
      border-radius: var(--radius-sm); padding: var(--space-1) var(--space-4);
      cursor: pointer; color: var(--clr-text-primary); font-size: var(--font-size-sm);
      transition: background var(--transition-fast); max-width: 260px;
    }
    .company-btn:hover { background: var(--clr-bg-hover); }
    .company-name { color: var(--clr-text-primary); font-weight: var(--font-weight-medium); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .company-fy   { color: var(--clr-text-muted); font-size: var(--font-size-xs); }
    .company-icon { font-size: 12px; }
    .breadcrumb { font-size: var(--font-size-sm); color: var(--clr-text-on-header); opacity: 0.8; }
    .date-btn {
      display: flex; align-items: center; gap: var(--space-2);
      background: var(--clr-rhs-key-bg); border: 1px solid var(--clr-border);
      border-radius: var(--radius-sm); padding: var(--space-1) var(--space-4);
      cursor: pointer; color: var(--clr-text-primary); font-size: var(--font-size-sm);
    }
    .date-btn:hover { background: var(--clr-bg-hover); }
    .date-label { color: var(--clr-text-muted); font-size: var(--font-size-xs); }
    .date-value { color: var(--clr-text-accent); font-family: var(--font-mono); font-weight: var(--font-weight-medium); }
    .search-btn {
      display: flex; align-items: center; gap: var(--space-2);
      background: var(--clr-primary); border: 1px solid var(--clr-primary-light);
      border-radius: var(--radius-sm); padding: var(--space-1) var(--space-4);
      cursor: pointer; color: var(--clr-text-white); font-size: var(--font-size-sm);
    }
    .search-btn:hover { background: var(--clr-primary-light); }
    .search-hint { font-size: var(--font-size-xs); color: rgba(255,255,255,0.6); }
  `]
})
export class ToolbarComponent {
  private companyService = inject(CompanyService);
  private router = inject(Router);
  protected date = inject(DateService);

  readonly breadcrumb = signal('Gateway');

  companyClick = output<void>();
  dateClick    = output<void>();
  searchClick  = output<void>();

  activeCompany(): Company { return this.companyService.activeCompany(); }
  setBreadcrumb(crumb: string): void { this.breadcrumb.set(crumb); }
  onBrandClick(): void { this.router.navigate(['/']); }
  onCompanyClick(): void { this.companyClick.emit(); }
  onDateClick():   void { this.dateClick.emit(); }
  onSearch():      void { this.searchClick.emit(); }
}
