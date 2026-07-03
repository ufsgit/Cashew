import { Injectable, signal, computed } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { ProductionDashboard } from './production.models';

@Injectable({
  providedIn: 'root'
})
export class ProductionService {
  private dashboardData = signal<ProductionDashboard | null>(null);
  private loading = signal<boolean>(false);
  private error = signal<string | null>(null);

  readonly data = computed(() => this.dashboardData());
  readonly isLoading = computed(() => this.loading());
  readonly hasError = computed(() => this.error());

  constructor() {}

  fetchDashboardData(): void {
    this.loading.set(true);
    this.error.set(null);
    
    this.getMockData().subscribe({
      next: (data) => {
        this.dashboardData.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load production data');
        this.loading.set(false);
      }
    });
  }

  refresh(): void {
    this.fetchDashboardData();
  }

  private getMockData(): Observable<ProductionDashboard> {
    const mock: ProductionDashboard = {
      kpis: [
        { id: 'kpi-yield', label: 'Overall Factory Yield', value: '88.5%', subText: '+1.2% vs target (87%)', status: 'good' },
        { id: 'kpi-output', label: 'Total Output (Today)', value: '1,450 kg', subText: 'Target: 2,000 kg', status: 'neutral' },
        { id: 'kpi-defects', label: 'Defect Rate', value: '4.2%', subText: 'Threshold: 3.5%', status: 'warning' },
        { id: 'kpi-active', label: 'Active Batches', value: '12', subText: 'Across all stages', status: 'neutral' }
      ],
      machines: [
        { id: 'm-01', name: 'Boiler Unit A', type: 'Boiler', state: 'Running', efficiency: 95, uptime: '14h 20m', lastMaintained: '2 days ago' },
        { id: 'm-02', name: 'Boiler Unit B', type: 'Boiler', state: 'Idle', efficiency: 0, uptime: '0h 0m', lastMaintained: '1 week ago' },
        { id: 'm-03', name: 'Auto Cutter 1', type: 'Cutter', state: 'Running', efficiency: 82, uptime: '6h 15m', lastMaintained: '5 days ago' },
        { id: 'm-04', name: 'Auto Cutter 2', type: 'Cutter', state: 'Maintenance', efficiency: 0, uptime: 'Offline', lastMaintained: 'Currently under repair' },
        { id: 'm-05', name: 'Peeling Line A', type: 'Peeler', state: 'Running', efficiency: 91, uptime: '8h 45m', lastMaintained: '1 month ago' },
        { id: 'm-06', name: 'Laser Grader', type: 'Grader', state: 'Running', efficiency: 98, uptime: '22h 10m', lastMaintained: '3 weeks ago' }
      ],
      activeBatches: [
        { id: 'b-1001', batchNumber: 'BATCH-W320-1001', product: 'W320 Premium Cashews', stage: 'Grading', progressPercentage: 85, startTime: '06:00 AM', estimatedCompletion: '02:30 PM', yield: 89 },
        { id: 'b-1002', batchNumber: 'BATCH-W240-1002', product: 'W240 Jumbo Cashews', stage: 'Peeling', progressPercentage: 60, startTime: '08:15 AM', estimatedCompletion: '04:00 PM', yield: 87.5 },
        { id: 'b-1003', batchNumber: 'BATCH-SPLIT-1003', product: 'Split Cashews', stage: 'Cutting', progressPercentage: 40, startTime: '10:00 AM', estimatedCompletion: '05:30 PM', yield: 85 },
        { id: 'b-1004', batchNumber: 'BATCH-LWP-1004', product: 'Large White Pieces', stage: 'Boiling', progressPercentage: 15, startTime: '11:45 AM', estimatedCompletion: 'Tomorrow 08:00 AM', yield: 92 }
      ]
    };
    
    return of(mock).pipe(delay(600));
  }
}
