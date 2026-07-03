import { Component, ChangeDetectionStrategy, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MultiCompanyService } from './multi-company.service';
import { ConsolidatedKpiComponent } from './components/consolidated-kpi.component';
import { CompanyComparisonChartComponent } from './components/company-comparison-chart.component';
import { EntityPerformanceCardComponent } from './components/entity-performance-card.component';

@Component({
  selector: 'app-multi-company-analytics',
  standalone: true,
  imports: [
    CommonModule,
    ConsolidatedKpiComponent,
    CompanyComparisonChartComponent,
    EntityPerformanceCardComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './multi-company-analytics.component.html',
  styleUrl: './multi-company-analytics.component.css'
})
export class MultiCompanyAnalyticsComponent implements OnInit {
  public dashboardService = inject(MultiCompanyService);
  public today = new Date();

  ngOnInit(): void {
    this.dashboardService.fetchDashboardData();
  }
}
