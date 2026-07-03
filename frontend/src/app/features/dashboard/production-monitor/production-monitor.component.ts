import { Component, ChangeDetectionStrategy, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductionService } from './production.service';
import { MachineStatusCardComponent } from './components/machine-status-card.component';
import { BatchProgressComponent } from './components/batch-progress.component';
import { ProductionKpiComponent } from './components/production-kpi.component';

@Component({
  selector: 'app-production-monitor',
  standalone: true,
  imports: [
    CommonModule,
    MachineStatusCardComponent,
    BatchProgressComponent,
    ProductionKpiComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './production-monitor.component.html',
  styleUrl: './production-monitor.component.css'
})
export class ProductionMonitorComponent implements OnInit {
  public dashboardService = inject(ProductionService);
  public autoRefresh = false;

  ngOnInit(): void {
    this.dashboardService.fetchDashboardData();
  }

  toggleAutoRefresh(): void {
    this.autoRefresh = !this.autoRefresh;
    // In a real app, this would start/stop an interval observable
  }
}
