import { Component, ChangeDetectionStrategy, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExecutiveDashboardService } from './executive-dashboard.service';
import { KpiCardComponent } from './components/kpi-card.component';
import { ChartWidgetComponent } from './components/chart-widget.component';

@Component({
  selector: 'app-executive-overview',
  standalone: true,
  imports: [
    CommonModule, 
    KpiCardComponent, 
    ChartWidgetComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './executive-overview.component.html',
  styleUrl: './executive-overview.component.css'
})
export class ExecutiveOverviewComponent implements OnInit {
  public dashboardService = inject(ExecutiveDashboardService);
  public today = new Date();

  ngOnInit(): void {
    this.dashboardService.fetchDashboardData();
  }
}
