import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MachineStatus } from '../production.models';

@Component({
  selector: 'app-machine-status-card',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="machine-card" *ngIf="machine" [ngClass]="machine.state.toLowerCase()">
      <div class="card-header">
        <div class="machine-info">
          <h4 class="m-name">{{ machine.name }}</h4>
          <span class="m-type">{{ machine.type }}</span>
        </div>
        <div class="status-badge">{{ machine.state }}</div>
      </div>
      
      <div class="card-body">
        <div class="metric-row">
          <span class="m-label">Efficiency</span>
          <div class="efficiency-bar-container">
            <div class="efficiency-bar" [style.width.%]="machine.efficiency" [ngClass]="getEfficiencyClass(machine.efficiency)"></div>
            <span class="e-value">{{ machine.efficiency }}%</span>
          </div>
        </div>
        
        <div class="metric-row">
          <span class="m-label">Uptime</span>
          <span class="m-value">{{ machine.uptime }}</span>
        </div>
        
        <div class="metric-row">
          <span class="m-label">Last Maintained</span>
          <span class="m-value">{{ machine.lastMaintained }}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .machine-card {
      background: #ffffff;
      border-radius: 12px;
      padding: 16px;
      border-left: 4px solid #cbd5e1;
      box-shadow: 0 2px 8px rgba(0,0,0,0.02);
      display: flex;
      flex-direction: column;
      gap: 16px;
      transition: transform 0.2s;
    }
    
    .machine-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
    }
    
    .machine-card.running { border-left-color: #10b981; }
    .machine-card.idle { border-left-color: #f59e0b; }
    .machine-card.maintenance { border-left-color: #ef4444; }
    
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }
    
    .m-name {
      margin: 0 0 4px 0;
      font-size: 15px;
      font-weight: 600;
      color: #1e293b;
    }
    
    .m-type {
      font-size: 12px;
      color: #64748b;
    }
    
    .status-badge {
      font-size: 11px;
      font-weight: 600;
      padding: 4px 8px;
      border-radius: 12px;
      background: #f1f5f9;
      color: #475569;
    }
    
    .running .status-badge { background: #dcfce7; color: #16a34a; }
    .idle .status-badge { background: #fef3c7; color: #d97706; }
    .maintenance .status-badge { background: #fee2e2; color: #dc2626; }
    
    .card-body {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    
    .metric-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 13px;
    }
    
    .m-label { color: #64748b; }
    .m-value { color: #1e293b; font-weight: 500; }
    
    .efficiency-bar-container {
      flex: 1;
      margin: 0 12px;
      height: 6px;
      background: #e2e8f0;
      border-radius: 3px;
      position: relative;
      display: flex;
      align-items: center;
    }
    
    .efficiency-bar {
      height: 100%;
      border-radius: 3px;
      background: #94a3b8;
    }
    
    .efficiency-bar.high { background: #10b981; }
    .efficiency-bar.med { background: #f59e0b; }
    .efficiency-bar.low { background: #ef4444; }
    
    .e-value {
      position: absolute;
      right: -35px;
      font-size: 12px;
      font-weight: 600;
      color: #1e293b;
    }
  `]
})
export class MachineStatusCardComponent {
  @Input() machine!: MachineStatus;

  getEfficiencyClass(eff: number): string {
    if (eff === 0) return '';
    if (eff >= 90) return 'high';
    if (eff >= 75) return 'med';
    return 'low';
  }
}
