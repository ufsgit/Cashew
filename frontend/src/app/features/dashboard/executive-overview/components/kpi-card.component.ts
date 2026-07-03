import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KpiMetric } from '../executive-dashboard.models';

@Component({
  selector: 'app-kpi-card',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="kpi-card" *ngIf="metric">
      <div class="kpi-header">
        <span class="kpi-label">{{ metric.label }}</span>
        <div class="kpi-icon-wrapper">
          <span class="kpi-icon">●</span>
        </div>
      </div>
      
      <div class="kpi-body">
        <div class="kpi-value">{{ metric.value }}</div>
      </div>
      
      <div class="kpi-footer">
        <div class="trend" [ngClass]="metric.trend">
          <span class="trend-arrow" *ngIf="metric.trend === 'up'">↑</span>
          <span class="trend-arrow" *ngIf="metric.trend === 'down'">↓</span>
          <span class="trend-arrow" *ngIf="metric.trend === 'neutral'">→</span>
          <span class="trend-value">{{ metric.trendValue }}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .kpi-card {
      background: #ffffff;
      border-radius: 16px;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    
    .kpi-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
    }
    
    .kpi-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .kpi-label {
      font-size: 14px;
      font-weight: 500;
      color: #64748b;
    }
    
    .kpi-icon-wrapper {
      width: 32px;
      height: 32px;
      border-radius: 8px;
      background: rgba(205, 166, 131, 0.15);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .kpi-icon {
      color: #cda683;
      font-size: 14px;
    }
    
    .kpi-value {
      font-size: 28px;
      font-weight: 700;
      color: #1e293b;
      line-height: 1.2;
    }
    
    .kpi-footer {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      margin-top: auto;
    }
    
    .trend {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 13px;
      font-weight: 600;
    }
    
    .trend.up { color: #10b981; }
    .trend.down { color: #ef4444; }
    .trend.neutral { color: #64748b; }
  `]
})
export class KpiCardComponent {
  @Input() metric!: KpiMetric;
}
