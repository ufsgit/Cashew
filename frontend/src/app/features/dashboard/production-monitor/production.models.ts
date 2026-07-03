export interface ProductionKpi {
  id: string;
  label: string;
  value: string;
  subText: string;
  status: 'good' | 'warning' | 'critical' | 'neutral';
}

export interface MachineStatus {
  id: string;
  name: string;
  type: string;
  state: 'Running' | 'Idle' | 'Maintenance';
  efficiency: number;
  uptime: string;
  lastMaintained: string;
}

export interface ProductionBatch {
  id: string;
  batchNumber: string;
  product: string;
  stage: 'Boiling' | 'Cutting' | 'Peeling' | 'Grading' | 'Packing';
  progressPercentage: number;
  startTime: string;
  estimatedCompletion: string;
  yield: number; // percentage
}

export interface ProductionDashboard {
  kpis: ProductionKpi[];
  machines: MachineStatus[];
  activeBatches: ProductionBatch[];
}
