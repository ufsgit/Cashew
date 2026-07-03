export interface KpiMetric {
  id: string;
  label: string;
  value: string;
  trend: 'up' | 'down' | 'neutral';
  trendValue: string;
  icon: string;
}

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string | string[];
    borderColor?: string | string[];
    borderWidth?: number;
    fill?: boolean;
    tension?: number;
  }[];
}

export interface AlertItem {
  id: string;
  title: string;
  time: string;
  type: 'Critical' | 'Warning' | 'Information';
  description: string;
}

export interface ExecutiveDashboard {
  kpis: KpiMetric[];
  revenueChart: ChartData;
  salesByCategory: ChartData;
  topPerformingRegions: { region: string; sales: string }[];
  alerts: AlertItem[];
}
