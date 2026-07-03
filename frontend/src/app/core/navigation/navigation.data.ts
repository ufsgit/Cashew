import { NavSection } from '../models/erp.models';

export const navigationSections: NavSection[] = [
  {
    key: 'D',
    label: 'Dashboard',
    routePrefix: '/dashboard',
    defaultRoute: '/dashboard/executive-overview',
    items: [
      { key: 'E', label: 'Executive Overview',      route: '/dashboard/executive-overview',      layoutType: 'dashboard' },
      { key: 'M', label: 'Multi-Company Analytics', route: '/dashboard/multi-company-analytics', layoutType: 'dashboard' },
      { key: 'P', label: 'Production Monitor',      route: '/dashboard/production-monitor',      layoutType: 'dashboard' },
      { key: 'I', label: 'Inventory Alerts',        route: '/dashboard/inventory-alerts',        layoutType: 'dashboard' },
      { key: 'A', label: 'Account Alerts',          route: '/dashboard/account-alerts',          layoutType: 'dashboard' },
      { key: 'J', label: 'Job Work Alerts',         route: '/dashboard/job-work-alerts',         layoutType: 'dashboard' },
    ]
  },
  {
    key: 'M',
    label: 'Masters',
    routePrefix: '/masters',
    defaultRoute: '/masters/company',
    items: [
      { key: 'C', label: 'Company Management',   route: '/masters/company',          layoutType: 'master' },
      { key: 'W', label: 'Warehouse',            route: '/masters/warehouse',        layoutType: 'master' },
      { key: 'G', label: 'Item Group',           route: '/masters/item-group',       layoutType: 'master' },
      { key: 'I', label: 'Item',                 route: '/masters/item',             layoutType: 'master' },
      { key: 'P', label: 'Production Process',   route: '/masters/production-process', layoutType: 'master' },
      { key: 'A', label: 'Account Groups',       route: '/masters/account-groups',   layoutType: 'master' },
      { key: 'H', label: 'Chart of Accounts',    route: '/masters/chart-of-accounts', layoutType: 'master' },
      { key: 'U', label: 'User / Admin Mgmt',    route: '/masters/users',            layoutType: 'master' },
    ]
  },
  {
    key: 'P',
    label: 'Procurement',
    routePrefix: '/procurement',
    defaultRoute: '/procurement/purchase-orders',
    items: [
      { key: 'O', label: 'Purchase Orders',  route: '/procurement/purchase-orders', layoutType: 'voucher' },
      { key: 'G', label: 'Goods Receipt (GRN)', route: '/procurement/grn',          layoutType: 'voucher' },
      { key: 'R', label: 'Purchase Report',  route: '/procurement/purchase-report', layoutType: 'report' },
    ]
  },
  {
    key: 'R',
    label: 'Production',
    routePrefix: '/production',
    defaultRoute: '/production/batch-creation',
    items: [
      { key: 'B', label: 'Batch Creation',      route: '/production/batch-creation',    layoutType: 'voucher' },
      { key: 'P', label: 'Production Planning',  route: '/production/production-planning', layoutType: 'voucher' },
    ]
  },
  {
    key: 'J',
    label: 'Job Work',
    routePrefix: '/job-work',
    defaultRoute: '/job-work/external-jobwork',
    items: [
      { key: 'E', label: 'External Jobwork',        route: '/job-work/external-job-work',       layoutType: 'voucher' },
      { key: 'I', label: 'Job Work Issue',           route: '/job-work/issue',                  layoutType: 'voucher' },
      { key: 'R', label: 'Job Work Receipt',         route: '/job-work/receipt',                layoutType: 'voucher' },
      { key: 'C', label: 'Contractor Stock Ledger',  route: '/job-work/contractor-stock-ledger', layoutType: 'report' },
      { key: 'N', label: 'Internal Job Work',        route: '/job-work/internal',               layoutType: 'voucher' },
      { key: 'T', label: 'Internal Transfer',        route: '/job-work/internal-transfer',      layoutType: 'voucher' },
      { key: 'S', label: 'Job Work Sales',           route: '/job-work/sales',                  layoutType: 'voucher' },
    ]
  },
  {
    key: 'V',
    label: 'Inventory',
    routePrefix: '/inventory',
    defaultRoute: '/inventory/stock-transfer',
    items: [
      { key: 'T', label: 'Stock Transfer',    route: '/inventory/stock-transfer',   layoutType: 'voucher' },
      { key: 'L', label: 'Lot Generation',    route: '/inventory/lot-generation',   layoutType: 'voucher' },
      { key: 'D', label: 'Damage',            route: '/inventory/damage',           layoutType: 'voucher' },
      { key: 'A', label: 'Stock Adjustment',  route: '/inventory/stock-adjustment', layoutType: 'voucher' },
      { key: 'P', label: 'Packaging',         route: '/inventory/packaging',        layoutType: 'voucher' },
      { key: 'S', label: 'Dispatch',          route: '/inventory/dispatch',         layoutType: 'voucher' },
      { key: 'E', label: 'Delivery',          route: '/inventory/delivery',         layoutType: 'voucher' },
    ]
  },
  {
    key: 'S',
    label: 'Sales',
    routePrefix: '/sales',
    defaultRoute: '/sales/sales-orders',
    items: [
      { key: 'O', label: 'Sales Orders',   route: '/sales/sales-orders',  layoutType: 'voucher' },
      { key: 'T', label: 'Tax Invoicing',  route: '/sales/tax-invoicing', layoutType: 'voucher' },
    ]
  },
  {
    key: 'H',
    label: 'HR & Payroll',
    routePrefix: '/hr',
    defaultRoute: '/hr/employee-directory',
    items: [
      { key: 'E', label: 'Employee Directory',       route: '/hr/employee-directory',       layoutType: 'master' },
      { key: 'A', label: 'Attendance & Shift Mgmt',  route: '/hr/attendance',               layoutType: 'voucher' },
      { key: 'W', label: 'Piece-Rate Work Logs',     route: '/hr/piece-rate-logs',          layoutType: 'voucher' },
      { key: 'S', label: 'Salary Calculation',       route: '/hr/salary-calculation',       layoutType: 'voucher' },
      { key: 'P', label: 'Pay Slip Generation',      route: '/hr/pay-slip',                 layoutType: 'report' },
    ]
  },
  {
    key: 'F',
    label: 'Finance',
    routePrefix: '/finance',
    defaultRoute: '/finance/journal',
    items: [
      { key: 'J', label: 'Journal',                  route: '/finance/journal',              layoutType: 'voucher' },
      { key: 'R', label: 'Receipt',                  route: '/finance/receipt',              layoutType: 'voucher' },
      { key: 'P', label: 'Payment',                  route: '/finance/payment',              layoutType: 'voucher' },
      { key: 'C', label: 'Contra',                   route: '/finance/contra',               layoutType: 'voucher' },
      { key: 'L', label: 'Ledger',                   route: '/finance/ledger',               layoutType: 'report' },
      { key: 'G', label: 'Group Wise Balance',       route: '/finance/group-wise-balance',   layoutType: 'report' },
    ]
  },
  {
    key: 'T',
    label: 'Reports',
    routePrefix: '/reports',
    defaultRoute: '/reports/inventory',
    items: [
      { key: 'I', label: 'Inventory Reports',         route: '/reports/inventory',                layoutType: 'report' },
      { key: 'S', label: 'Stock on Hand',             route: '/reports/stock-on-hand',            layoutType: 'report' },
      { key: 'A', label: 'Accounting Reports',        route: '/reports/accounting',               layoutType: 'report' },
      { key: 'L', label: 'Ledger',                    route: '/reports/ledger',                   layoutType: 'report' },
      { key: 'D', label: 'Daybook',                   route: '/reports/daybook',                  layoutType: 'report' },
      { key: 'X', label: 'Tax Reports',               route: '/reports/tax',                      layoutType: 'report' },
      { key: 'P', label: 'Purchase Tax Reports',      route: '/reports/purchase-tax',             layoutType: 'report' },
      { key: 'T', label: 'Sales Tax Reports',         route: '/reports/sales-tax',                layoutType: 'report' },
      { key: 'R', label: 'Sales Reports',             route: '/reports/sales',                    layoutType: 'report' },
      { key: 'M', label: 'Production Report',         route: '/reports/production',               layoutType: 'report' },
      { key: 'C', label: 'Production Completion',     route: '/reports/production-completion',    layoutType: 'report' },
      { key: 'W', label: 'Process Wise Stock',        route: '/reports/process-wise-stock',       layoutType: 'report' },
      { key: 'O', label: 'Lot Tracking Report',       route: '/reports/lot-tracking',             layoutType: 'report' },
      { key: 'N', label: 'Production Analysis',       route: '/reports/production-analysis',      layoutType: 'report' },
      { key: 'J', label: 'Job Work Report',           route: '/reports/job-work',                 layoutType: 'report' },
      { key: 'Q', label: 'Pending Job Works',         route: '/reports/pending-job-works',        layoutType: 'report' },
      { key: 'E', label: 'Job Work Expiry Reports',   route: '/reports/job-work-expiry',          layoutType: 'report' },
    ]
  }
];
