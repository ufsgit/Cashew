import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductionKpi } from '../production.models';

@Component({
  selector: 'app-production-kpi',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="kpi-box" *ngIf="kpi">
      <div class="k-label">{{ kpi.label }}</div>
      <div class="k-value" [ngClass]="kpi.status">{{ kpi.value }}</div>
      <div class="k-sub">{{ kpi.subText }}</div>
    </div>
  `,
  styles: [`
    .kpi-box {
      background: #ffffff;
      border-radius: 12px;
      padding: 20px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.03);
      display: flex;
      flex-direction: column;
      gap: 8px;
      border: 1px solid #f1f5f9;
    }
    
    .k-label {
      font-size: 14px;
      font-weight: 500;
      color: #64748b;
    }
    
    .k-value {
      font-size: 28px;
      font-weight: 700;
      color: #1e293b;
    }
    
    .k-value.good { color: #10b981; }
    .k-value.warning { color: #f59e0b; }
    .k-value.critical { color: #ef4444; }
    
    .k-sub {
      font-size: 12px;
      color: #94a3b8;
    }
  `]
})
export class ProductionKpiComponent {
  @Input() kpi!: ProductionKpi;
}
