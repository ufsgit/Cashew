import { Routes } from '@angular/router';
import { StockLedgerComponent } from './stock-ledger/stock-ledger.component';
import { StockOnHandComponent } from './stock-on-hand/stock-on-hand.component';
import { DayBookComponent } from './day-book/day-book.component';
import { ProductionReportComponent } from './production-report/production-report.component';
import { PurchaseReportComponent } from './purchase-report/purchase-report.component';
import { SalesReportComponent } from './sales-report/sales-report.component';
import { ContractorLedgerComponent } from './contractor-ledger/contractor-ledger.component';
import { InventoryMovementComponent } from './inventory-movement/inventory-movement.component';
import { TrialBalanceComponent } from './trial-balance/trial-balance.component';
import { ProfitLossComponent } from './profit-loss/profit-loss.component';
import { BalanceSheetComponent } from './balance-sheet/balance-sheet.component';

export const REPORTS_ROUTES: Routes = [
  { path: 'inventory', component: InventoryMovementComponent },
  { path: 'stock-on-hand', component: StockOnHandComponent },
  { path: 'accounting', component: TrialBalanceComponent },
  { path: 'ledger', component: StockLedgerComponent },
  { path: 'daybook', component: DayBookComponent },
  { path: 'tax', component: ProfitLossComponent },
  { path: 'purchase-tax', component: PurchaseReportComponent },
  { path: 'sales-tax', component: SalesReportComponent },
  { path: 'sales', component: SalesReportComponent },
  { path: 'production', component: ProductionReportComponent },
  { path: 'production-completion', component: ProductionReportComponent },
  { path: 'process-wise-stock', component: StockLedgerComponent },
  { path: 'lot-tracking', component: StockLedgerComponent },
  { path: 'production-analysis', component: ProductionReportComponent },
  { path: 'job-work', component: ContractorLedgerComponent },
  { path: 'pending-job-works', component: ContractorLedgerComponent },
  { path: 'job-work-expiry', component: ContractorLedgerComponent },
  
  // Keep original paths just in case
  { path: 'stock-ledger', component: StockLedgerComponent },
  { path: 'day-book', component: DayBookComponent },
  { path: 'production-report', component: ProductionReportComponent },
  { path: 'purchase-report', component: PurchaseReportComponent },
  { path: 'sales-report', component: SalesReportComponent },
  { path: 'contractor-ledger', component: ContractorLedgerComponent },
  { path: 'inventory-movement', component: InventoryMovementComponent },
  { path: 'trial-balance', component: TrialBalanceComponent },
  { path: 'profit-loss', component: ProfitLossComponent },
  { path: 'balance-sheet', component: BalanceSheetComponent },
];
