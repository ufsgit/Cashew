import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConsolidatedMetric } from '../multi-company.models';

@Component({
  selector: 'app-consolidated-kpi',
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
          <span class="trend-value">{{ metric.trendValue }} vs Last Qtr</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .kpi-card {
      background: #ffffff;
      border-radius: 16px;
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      position: relative;
      overflow: hidden;
    }
    
    .kpi-card::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 4px;
      background: #cda683;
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
      font-size: 15px;
      font-weight: 600;
      color: #475569;
    }
    
    .kpi-icon-wrapper {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      background: rgba(205, 166, 131, 0.15);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .kpi-icon {
      color: #cda683;
      font-size: 16px;
    }
    
    .kpi-value {
      font-size: 32px;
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
      gap: 6px;
      font-size: 13px;
      font-weight: 600;
    }
    
    .trend.up { color: #10b981; }
    .trend.down { color: #ef4444; }
    .trend.neutral { color: #64748b; }
  `]
})
export class ConsolidatedKpiComponent {
  @Input() metric!: ConsolidatedMetric;
}
