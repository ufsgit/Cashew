export interface ConsolidatedMetric {
  id: string;
  label: string;
  value: string;
  trend: 'up' | 'down' | 'neutral';
  trendValue: string;
}

export interface CompanyPerformance {
  id: string;
  name: string;
  revenue: number;
  revenueFormatted: string;
  profit: number;
  profitFormatted: string;
  contributionPercentage: number;
  status: 'excellent' | 'good' | 'warning';
}

export interface InterCompanyTransfer {
  id: string;
  fromEntity: string;
  toEntity: string;
  amount: string;
  status: 'Completed' | 'Pending' | 'In Transit';
  date: string;
}

export interface MultiCompanyDashboard {
  consolidatedMetrics: ConsolidatedMetric[];
  companyPerformance: CompanyPerformance[];
  recentTransfers: InterCompanyTransfer[];
}
