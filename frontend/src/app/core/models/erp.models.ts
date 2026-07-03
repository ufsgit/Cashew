// ============================================================
// Cashew ERP — Core Models
// ============================================================

export interface Company {
  id: string;
  name: string;
  shortName: string;
  gstin: string;
  address: string;
  state: string;
  financialYear: string;
  currency: string;
}

export interface ErpDate {
  day: number;
  month: number;
  year: number;
}

export interface MasterItem {
  id: string;
  code: string;
  name: string;
  [key: string]: unknown;
}

export interface NavItem {
  key: string;
  label: string;
  route: string;
  layoutType: 'gateway' | 'voucher' | 'report' | 'master' | 'dashboard';
  shortcut?: string;
}

export interface NavSection {
  key: string;
  label: string;
  routePrefix: string;
  defaultRoute: string;
  items: NavItem[];
}

export interface RhsAction {
  fKey: string;         // e.g. 'F1', 'Alt+C', 'Ctrl+A'
  label: string;
  action: string;       // event name to emit
  separator?: boolean;  // visual divider before this item
  disabled?: boolean;
}

export interface ColumnDef {
  key: string;
  header: string;
  width?: string;
  align?: 'left' | 'right' | 'center';
  type?: 'text' | 'number' | 'date' | 'amount' | 'lookup' | 'select';
  editable?: boolean;
  options?: { label: string; value: string }[];
}

export interface GridRow {
  id: string;
  [key: string]: unknown;
}

export interface VoucherConfig {
  title: string;
  voucherType: string;
  numberPrefix: string;
  rhsActions: RhsAction[];
}
