const fs = require('fs');
const path = require('path');

const base = path.join(__dirname, 'src/app/features');

const STUB_STYLES = `.stub-screen{display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:16px;text-align:center;padding:32px;background:var(--clr-bg-surface)}.stub-icon{font-size:40px}.stub-title{font-size:var(--font-size-xl);font-weight:var(--font-weight-semi);color:var(--clr-text-accent)}.stub-desc{font-size:var(--font-size-base);color:var(--clr-text-muted);max-width:400px}`;

function stub(selector, className, icon, title, desc) {
  return `import { Component, ChangeDetectionStrategy } from '@angular/core';
@Component({
  selector: '${selector}',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`<div class="stub-screen"><div class="stub-icon">${icon}</div><div class="stub-title">${title}</div><div class="stub-desc">${desc}</div></div>\`,
  styles: [\`${STUB_STYLES}\`]
})
export class ${className} {}
`;
}

const files = [
  // Masters
  ['masters/item/item-master.component.ts','app-item-master','ItemMasterComponent','🥜','Item Master','Define cashew items, grades, units, HSN codes and reorder levels.'],
  ['masters/production-process/production-process.component.ts','app-production-process','ProductionProcessComponent','⚙️','Production Process','Configure steaming, shelling, peeling, grading and drying processes.'],
  ['masters/account-groups/account-groups.component.ts','app-account-groups','AccountGroupsComponent','📊','Account Groups','Manage account group hierarchy for financial reporting.'],
  ['masters/chart-of-accounts/chart-of-accounts.component.ts','app-chart-of-accounts','ChartOfAccountsComponent','📋','Chart of Accounts','Manage ledger accounts, opening balances and account types.'],
  ['masters/users/users-master.component.ts','app-users-master','UsersMasterComponent','👥','User Management','Manage ERP users, roles and access permissions.'],
  // Procurement
  ['procurement/purchase-orders/purchase-order-list.component.ts','app-po-list','PurchaseOrderListComponent','📝','Purchase Orders','View and manage all purchase orders for raw cashew procurement.'],
  ['procurement/purchase-orders/purchase-order-entry.component.ts','app-po-entry','PurchaseOrderEntryComponent','📝','Purchase Order Entry','Create new purchase orders with item, quantity and rate details.'],
  ['procurement/grn/grn-list.component.ts','app-grn-list','GrnListComponent','📥','GRN List','View all Goods Receipt Notes and their approval status.'],
  ['procurement/grn/grn-entry.component.ts','app-grn-entry','GrnEntryComponent','📥','Goods Receipt (GRN)','Record goods received against purchase orders with grading matrix.'],
  ['procurement/purchase-report/purchase-report.component.ts','app-purchase-report','PurchaseReportComponent','📊','Purchase Report','Consolidated purchase analysis by party, item and period.'],
  // Production
  ['production/batch-creation/batch-creation.component.ts','app-batch-creation','BatchCreationComponent','🏭','Batch Creation','Create production batches with raw input and expected output grading.'],
  ['production/production-planning/production-planning.component.ts','app-production-planning','ProductionPlanningComponent','📅','Production Planning','Plan daily production targets by process and shift.'],
  // Job Work
  ['job-work/external-jobwork/external-jobwork.component.ts','app-external-jobwork','ExternalJobworkComponent','🤝','External Job Work','Manage external contractor job work assignments and tracking.'],
  ['job-work/issue/job-work-issue.component.ts','app-job-work-issue','JobWorkIssueComponent','📤','Job Work Issue','Issue raw/semi-processed cashew to external contractors.'],
  ['job-work/receipt/job-work-receipt.component.ts','app-job-work-receipt','JobWorkReceiptComponent','📥','Job Work Receipt','Receive processed cashew back from contractors with quantity reconciliation.'],
  ['job-work/contractor-stock-ledger/contractor-stock-ledger.component.ts','app-contractor-ledger','ContractorStockLedgerComponent','📒','Contractor Stock Ledger','View material movement ledger for each contractor.'],
  ['job-work/internal/internal-job-work.component.ts','app-internal-job-work','InternalJobWorkComponent','🔄','Internal Job Work','Track inter-department processing assignments within the factory.'],
  ['job-work/internal-transfer/internal-transfer.component.ts','app-internal-transfer','InternalTransferComponent','🔀','Internal Transfer','Transfer work-in-progress between internal production stages.'],
  ['job-work/sales/job-work-sales.component.ts','app-job-work-sales','JobWorkSalesComponent','💼','Job Work Sales','Sales billing for job work services rendered to external parties.'],
  // Inventory
  ['inventory/stock-transfer/stock-transfer.component.ts','app-stock-transfer','StockTransferComponent','🔄','Stock Transfer','Transfer stock between warehouses and godowns.'],
  ['inventory/lot-generation/lot-generation.component.ts','app-lot-generation','LotGenerationComponent','🏷️','Lot Generation','Generate lot numbers for cashew batches for traceability.'],
  ['inventory/damage/damage.component.ts','app-damage','DamageComponent','⚠️','Damage Entry','Record damaged or rejected cashew stock with reason codes.'],
  ['inventory/stock-adjustment/stock-adjustment.component.ts','app-stock-adjustment','StockAdjustmentComponent','⚖️','Stock Adjustment','Adjust physical stock discrepancies after counting.'],
  ['inventory/packaging/packaging.component.ts','app-packaging','PackagingComponent','📦','Packaging','Record cashew packaging into retail or export units.'],
  ['inventory/dispatch/dispatch.component.ts','app-dispatch','DispatchComponent','🚚','Dispatch','Create dispatch orders for export or local delivery.'],
  ['inventory/delivery/delivery.component.ts','app-delivery','DeliveryComponent','✅','Delivery','Confirm delivery completion and update customer records.'],
  // Sales
  ['sales/sales-orders/sales-order-list.component.ts','app-so-list','SalesOrderListComponent','🛒','Sales Orders','View all sales orders, their status and delivery schedules.'],
  ['sales/sales-orders/sales-order-entry.component.ts','app-so-entry','SalesOrderEntryComponent','🛒','Sales Order Entry','Create sales orders with item, quantity, price and buyer details.'],
  ['sales/tax-invoicing/tax-invoicing.component.ts','app-tax-invoicing','TaxInvoicingComponent','🧾','Tax Invoicing','Generate GST-compliant tax invoices for domestic and export sales.'],
  // Finance
  ['finance/journal/journal.component.ts','app-journal','JournalComponent','📒','Journal Voucher','Pass general journal entries with debit and credit ledgers.'],
  ['finance/receipt/receipt.component.ts','app-receipt','ReceiptComponent','💰','Receipt Voucher','Record cash or bank receipts from customers.'],
  ['finance/payment/payment.component.ts','app-payment','PaymentComponent','💳','Payment Voucher','Record payments made to suppliers and other parties.'],
  ['finance/contra/contra.component.ts','app-contra','ContraComponent','↔️','Contra Voucher','Record fund transfers between cash and bank accounts.'],
  ['finance/ledger/ledger-view.component.ts','app-ledger-view','LedgerViewComponent','📖','Ledger View','View account-wise transaction ledger with running balance.'],
  ['finance/group-wise-balance/group-wise-balance.component.ts','app-group-wise-balance','GroupWiseBalanceComponent','📊','Group Wise Balance','View account group-wise balance summary.'],
  // HR
  ['hr/employee-directory/employee-directory.component.ts','app-employee-directory','EmployeeDirectoryComponent','👤','Employee Directory','Manage employee records, designations, departments and bank details.'],
  ['hr/attendance/attendance.component.ts','app-attendance','AttendanceComponent','🕐','Attendance & Shift Management','Record daily attendance and shift assignments for factory workers.'],
  ['hr/piece-rate-logs/piece-rate-logs.component.ts','app-piece-rate-logs','PieceRateLogsComponent','📊','Piece-Rate Work Logs','Record piece-rate production output per worker for wage calculation.'],
  ['hr/salary-calculation/salary-calculation.component.ts','app-salary-calculation','SalaryCalculationComponent','💵','Salary Calculation','Calculate monthly salaries based on attendance, piece-rate and deductions.'],
  ['hr/pay-slip/pay-slip.component.ts','app-pay-slip','PaySlipComponent','🧾','Pay Slip Generation','Generate and print employee pay slips for the selected month.'],
  // Reports
  ['reports/inventory/inventory-report.component.ts','app-inventory-report','InventoryReportComponent','📦','Inventory Report','Comprehensive inventory status and movement report.'],
  ['reports/stock-on-hand/stock-on-hand.component.ts','app-stock-on-hand','StockOnHandComponent','📊','Stock on Hand Report','Current stock position across all warehouses and grades.'],
  ['reports/accounting/accounting-report.component.ts','app-accounting-report','AccountingReportComponent','📒','Accounting Reports','Trial balance, P&L and balance sheet reports.'],
  ['reports/ledger/ledger-report.component.ts','app-ledger-report','LedgerReportComponent','📖','Ledger Report','Account ledger with drill-down to individual vouchers.'],
  ['reports/daybook/daybook.component.ts','app-daybook','DaybookComponent','📅','Daybook','All voucher entries for a selected date or range.'],
  ['reports/tax/tax-report.component.ts','app-tax-report','TaxReportComponent','🧾','Tax Reports','GST summary and GSTR report data.'],
  ['reports/purchase-tax/purchase-tax-report.component.ts','app-purchase-tax-report','PurchaseTaxReportComponent','🧾','Purchase Tax Reports','Input tax credit summary from purchase transactions.'],
  ['reports/sales-tax/sales-tax-report.component.ts','app-sales-tax-report','SalesTaxReportComponent','🧾','Sales Tax Reports','Output tax liability from sales transactions.'],
  ['reports/sales/sales-report.component.ts','app-sales-report','SalesReportComponent','📈','Sales Reports','Sales analysis by customer, item, period and region.'],
  ['reports/production/production-report.component.ts','app-production-report','ProductionReportComponent','🏭','Production Report','Batch-wise production input/output and yield analysis.'],
  ['reports/production-completion/production-completion.component.ts','app-production-completion','ProductionCompletionComponent','✅','Production Completion Report','Completed batches with grade-wise output quantities.'],
  ['reports/process-wise-stock/process-wise-stock.component.ts','app-process-wise-stock','ProcessWiseStockComponent','⚙️','Process Wise Stock','Stock at each production stage across all active batches.'],
  ['reports/lot-tracking/lot-tracking.component.ts','app-lot-tracking','LotTrackingComponent','🏷️','Lot Tracking Report','Full traceability from raw cashew intake to final dispatch by lot.'],
  ['reports/production-analysis/production-analysis.component.ts','app-production-analysis','ProductionAnalysisComponent','📊','Production Analysis','Yield efficiency and process loss analysis across batches.'],
  ['reports/job-work/job-work-report.component.ts','app-job-work-report','JobWorkReportComponent','🤝','Job Work Report','Summary of all job work issued, received and pending.'],
  ['reports/pending-job-works/pending-job-works.component.ts','app-pending-job-works','PendingJobWorksComponent','⏳','Pending Job Works','Outstanding job work with contractor, quantity and due dates.'],
  ['reports/job-work-expiry/job-work-expiry.component.ts','app-job-work-expiry','JobWorkExpiryComponent','⚠️','Job Work Expiry Reports','Job works approaching or past their due date for follow-up.'],
];

let count = 0;
for (const [filePath, sel, cls, icon, title, desc] of files) {
  const fullPath = path.join(base, filePath);
  const dir = path.dirname(fullPath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(fullPath, stub(sel, cls, icon, title, desc), 'utf8');
  console.log('Created:', filePath);
  count++;
}
console.log(`\nDONE: ${count} stub components created.`);
