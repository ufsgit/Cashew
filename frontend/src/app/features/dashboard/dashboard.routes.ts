import { Routes } from '@angular/router';
import { ExecutiveOverviewComponent } from './executive-overview/executive-overview.component';
import { ExecutiveOverviewAddComponent } from './executive-overview/executive-overview-add.component';
import { MultiCompanyAnalyticsComponent } from './multi-company-analytics/multi-company-analytics.component';
import { MultiCompanyAnalyticsAddComponent } from './multi-company-analytics/multi-company-analytics-add.component';
import { ProductionMonitorComponent } from './production-monitor/production-monitor.component';
import { ProductionMonitorAddComponent } from './production-monitor/production-monitor-add.component';
import { InventoryAlertsComponent } from './inventory-alerts/inventory-alerts.component';
import { InventoryAlertsAddComponent } from './inventory-alerts/inventory-alerts-add.component';
import { AccountAlertsComponent } from './account-alerts/account-alerts.component';
import { AccountAlertsAddComponent } from './account-alerts/account-alerts-add.component';
import { JobWorkAlertsComponent } from './job-work-alerts/job-work-alerts.component';
import { JobWorkAlertsAddComponent } from './job-work-alerts/job-work-alerts-add.component';

export const DASHBOARD_ROUTES: Routes = [
  { path: 'executive-overview', component: ExecutiveOverviewComponent },
  { path: 'executive-overview/add', component: ExecutiveOverviewAddComponent },
  
  { path: 'multi-company-analytics', component: MultiCompanyAnalyticsComponent },
  { path: 'multi-company-analytics/add', component: MultiCompanyAnalyticsAddComponent },
  
  { path: 'production-monitor', component: ProductionMonitorComponent },
  { path: 'production-monitor/add', component: ProductionMonitorAddComponent },
  
  { path: 'inventory-alerts', component: InventoryAlertsComponent },
  { path: 'inventory-alerts/add', component: InventoryAlertsAddComponent },
  
  { path: 'account-alerts', component: AccountAlertsComponent },
  { path: 'account-alerts/add', component: AccountAlertsAddComponent },
  
  { path: 'job-work-alerts', component: JobWorkAlertsComponent },
  { path: 'job-work-alerts/add', component: JobWorkAlertsAddComponent },
];
