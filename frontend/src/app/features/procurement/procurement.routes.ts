import { Routes } from '@angular/router';
import { PurchaseOrdersComponent } from './purchase-orders/purchase-orders.component';
import { PurchaseOrdersAddComponent } from './purchase-orders/purchase-orders-add.component';
import { GrnComponent } from './grn/grn.component';
import { GrnAddComponent } from './grn/grn-add.component';
import { PurchaseReportComponent } from './purchase-report/purchase-report.component';

export const PROCUREMENT_ROUTES: Routes = [
  { path: 'purchase-orders', component: PurchaseOrdersComponent },
  { path: 'purchase-orders/add', component: PurchaseOrdersAddComponent },
  { path: 'grn', component: GrnComponent },
  { path: 'grn/add', component: GrnAddComponent },
  { path: 'purchase-report', component: PurchaseReportComponent },
];
