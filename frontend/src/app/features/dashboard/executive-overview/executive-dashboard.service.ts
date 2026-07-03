import { Injectable, signal, computed } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { ExecutiveDashboard } from './executive-dashboard.models';

@Injectable({
  providedIn: 'root'
})
export class ExecutiveDashboardService {
  private dashboardData = signal<ExecutiveDashboard | null>(null);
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
        this.error.set('Failed to load dashboard data');
        this.loading.set(false);
      }
    });
  }

  refresh(): void {
    this.fetchDashboardData();
  }

  private getMockData(): Observable<ExecutiveDashboard> {
    const mock: ExecutiveDashboard = {
      kpis: [
        { id: 'revenue', label: 'Total Revenue (MTD)', value: '₹42,50,000', trend: 'up', trendValue: '+12%', icon: 'chart-line' },
        { id: 'profit', label: 'Net Profit Margin', value: '18.4%', trend: 'up', trendValue: '+2.1%', icon: 'chart-pie' },
        { id: 'cashflow', label: 'Operating Cash Flow', value: '₹15,20,000', trend: 'down', trendValue: '-5%', icon: 'wallet' },
        { id: 'inventory', label: 'Total Inventory Value', value: '₹1.24 Cr', trend: 'neutral', trendValue: '0%', icon: 'boxes' }
      ],
      revenueChart: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
          {
            label: 'Revenue (in Lakhs)',
            data: [45, 52, 38, 65, 72, 85],
            backgroundColor: 'rgba(205, 166, 131, 0.2)',
            borderColor: '#cda683',
            borderWidth: 2,
            fill: true,
            tension: 0.4
          }
        ]
      },
      salesByCategory: {
        labels: ['Premium Cashews', 'Split Cashews', 'Roasted', 'Flavored'],
        datasets: [
          {
            label: 'Sales Breakdown',
            data: [45, 25, 15, 15],
            backgroundColor: ['#cda683', '#a87e5b', '#e8d2bf', '#735740'],
            borderWidth: 0
          }
        ]
      },
      topPerformingRegions: [
        { region: 'Maharashtra', sales: '₹22.5L' },
        { region: 'Gujarat', sales: '₹18.2L' },
        { region: 'Karnataka', sales: '₹14.8L' },
        { region: 'Delhi NCR', sales: '₹12.0L' }
      ],
      alerts: [
        { id: 'a1', title: 'Cash Flow Warning', time: '2 hours ago', type: 'Warning', description: 'Receivables aging > 90 days exceeded threshold.' },
        { id: 'a2', title: 'Production Halt', time: '5 hours ago', type: 'Critical', description: 'Factory Unit B experiencing power failure.' },
        { id: 'a3', title: 'New Major Order', time: 'Yesterday', type: 'Information', description: 'Reliance Retail placed order for ₹5.5L' }
      ]
    };
    
    return of(mock).pipe(delay(800));
  }
}
