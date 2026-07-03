import { Injectable, signal, computed } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { MultiCompanyDashboard } from './multi-company.models';

@Injectable({
  providedIn: 'root'
})
export class MultiCompanyService {
  private dashboardData = signal<MultiCompanyDashboard | null>(null);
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
        this.error.set('Failed to load multi-company data');
        this.loading.set(false);
      }
    });
  }

  refresh(): void {
    this.fetchDashboardData();
  }

  private getMockData(): Observable<MultiCompanyDashboard> {
    const mock: MultiCompanyDashboard = {
      consolidatedMetrics: [
        { id: 'group-revenue', label: 'Global Group Revenue', value: '₹1.85 Cr', trend: 'up', trendValue: '+8.5%' },
        { id: 'group-profit', label: 'Consolidated Profit', value: '₹34.2 L', trend: 'up', trendValue: '+4.2%' },
        { id: 'group-assets', label: 'Total Group Assets', value: '₹5.40 Cr', trend: 'neutral', trendValue: '0%' }
      ],
      companyPerformance: [
        {
          id: 'hq',
          name: 'Cashew HQ (Mumbai)',
          revenue: 8500000,
          revenueFormatted: '₹85.0 L',
          profit: 1800000,
          profitFormatted: '₹18.0 L',
          contributionPercentage: 46,
          status: 'excellent'
        },
        {
          id: 'processing',
          name: 'Cashew Processing Unit (Goa)',
          revenue: 6000000,
          revenueFormatted: '₹60.0 L',
          profit: 1000000,
          profitFormatted: '₹10.0 L',
          contributionPercentage: 32,
          status: 'good'
        },
        {
          id: 'retail',
          name: 'Cashew Retail (Delhi)',
          revenue: 4000000,
          revenueFormatted: '₹40.0 L',
          profit: 620000,
          profitFormatted: '₹6.2 L',
          contributionPercentage: 22,
          status: 'warning'
        }
      ],
      recentTransfers: [
        { id: 'tr-001', fromEntity: 'Processing Unit (Goa)', toEntity: 'Cashew HQ (Mumbai)', amount: '₹12.5 L', status: 'Completed', date: '2026-07-01' },
        { id: 'tr-002', fromEntity: 'Cashew HQ (Mumbai)', toEntity: 'Cashew Retail (Delhi)', amount: '₹5.0 L', status: 'In Transit', date: '2026-07-02' },
        { id: 'tr-003', fromEntity: 'Cashew HQ (Mumbai)', toEntity: 'Processing Unit (Goa)', amount: '₹8.0 L', status: 'Pending', date: '2026-07-03' }
      ]
    };
    
    return of(mock).pipe(delay(800));
  }
}
