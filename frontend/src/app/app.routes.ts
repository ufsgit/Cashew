import { Routes } from '@angular/router';
import { GatewayLayoutComponent } from './layouts/gateway/gateway-layout.component';
import { VoucherLayoutComponent } from './layouts/voucher/voucher-layout.component';
import { ReportLayoutComponent } from './layouts/report/report-layout.component';

export const routes: Routes = [
  // ── Gateway Shell (default) ──────────────────────────────
  {
    path: '',
    component: GatewayLayoutComponent,
    children: [
      {
        path: 'tally-menu',
        loadComponent: () => import('./features/tally-menu/tally-menu.component').then(m => m.TallyMenuComponent),
      },
      {
        path: 'dashboard',
        loadChildren: () => import('./features/dashboard/dashboard.routes').then(m => m.DASHBOARD_ROUTES),
      },
      {
        path: 'masters',
        loadChildren: () => import('./features/masters/masters.routes').then(m => m.MASTERS_ROUTES),
      },
    ]
  },

  // ── Voucher Shell (data entry) ───────────────────────────
  {
    path: '',
    component: VoucherLayoutComponent,
    children: [
      {
        path: 'procurement',
        loadChildren: () => import('./features/procurement/procurement.routes').then(m => m.PROCUREMENT_ROUTES),
      },
      {
        path: 'production',
        loadChildren: () => import('./features/production/production.routes').then(m => m.PRODUCTION_ROUTES),
      },
      {
        path: 'job-work',
        loadChildren: () => import('./features/job-work/job-work.routes').then(m => m.JOB_WORK_ROUTES),
      },
      {
        path: 'inventory',
        loadChildren: () => import('./features/inventory/inventory.routes').then(m => m.INVENTORY_ROUTES),
      },
      {
        path: 'sales',
        loadChildren: () => import('./features/sales/sales.routes').then(m => m.SALES_ROUTES),
      },
      {
        path: 'finance',
        loadChildren: () => import('./features/finance/finance.routes').then(m => m.FINANCE_ROUTES),
      },
      {
        path: 'hr',
        loadChildren: () => import('./features/hr/hr.routes').then(m => m.HR_ROUTES),
      },
    ]
  },

  // ── Report Shell ─────────────────────────────────────────
  {
    path: '',
    component: ReportLayoutComponent,
    children: [
      {
        path: 'reports',
        loadChildren: () => import('./features/reports/reports.routes').then(m => m.REPORTS_ROUTES),
      },
    ]
  },

  { path: '**', redirectTo: '' },
];
