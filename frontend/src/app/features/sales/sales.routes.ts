import { Routes } from '@angular/router';
import { SalesOrdersComponent } from './sales-orders/sales-orders.component';
import { SalesOrdersAddComponent } from './sales-orders/sales-orders-add.component';
import { TaxInvoicingComponent } from './tax-invoicing/tax-invoicing.component';
import { TaxInvoicingAddComponent } from './tax-invoicing/tax-invoicing-add.component';

export const SALES_ROUTES: Routes = [
  { path: 'sales-orders', component: SalesOrdersComponent },
  { path: 'sales-orders/add', component: SalesOrdersAddComponent },
  { path: 'tax-invoicing', component: TaxInvoicingComponent },
  { path: 'tax-invoicing/add', component: TaxInvoicingAddComponent },
];
