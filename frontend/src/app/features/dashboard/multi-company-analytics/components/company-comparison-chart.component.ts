import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CompanyPerformance } from '../multi-company.models';

@Component({
  selector: 'app-company-comparison-chart',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="chart-wrapper">
      <div class="chart-header">
        <div class="chart-title">Revenue Comparison by Entity</div>
        <div class="legend">
          <span class="legend-item"><span class="color-box rev"></span> Revenue</span>
        </div>
      </div>
      
      <div class="bar-chart" *ngIf="data && data.length > 0">
        <div class="bars-container">
          <div class="bar-group" *ngFor="let company of data">
            <div class="bar-track">
              <div 
                class="bar-fill rev-bar" 
                [style.height.%]="getPercentage(company.revenue)">
                <span class="bar-tooltip">{{ company.revenueFormatted }}</span>
              </div>
            </div>
            <span class="bar-label">{{ company.name.split(' ')[0] }}</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .chart-wrapper {
      background: #ffffff;
      border-radius: 16px;
      padding: 24px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
      height: 100%;
      display: flex;
      flex-direction: column;
    }
    
    .chart-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }
    
    .chart-title {
      font-size: 16px;
      font-weight: 600;
      color: #1e293b;
    }
    
    .legend {
      display: flex;
      gap: 16px;
    }
    
    .legend-item {
      font-size: 13px;
      color: #64748b;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    
    .color-box {
      width: 12px;
      height: 12px;
      border-radius: 3px;
    }
    
    .color-box.rev { background: #cda683; }
    
    .bar-chart {
      flex: 1;
      display: flex;
      align-items: flex-end;
      padding-top: 20px;
    }
    
    .bars-container {
      display: flex;
      justify-content: space-around;
      align-items: flex-end;
      width: 100%;
      height: 250px;
      position: relative;
    }
    
    .bars-container::before {
      content: '';
      position: absolute;
      bottom: 24px;
      left: 0;
      right: 0;
      height: 1px;
      background: #e2e8f0;
      z-index: 0;
    }
    
    .bar-group {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      height: 100%;
      justify-content: flex-end;
      z-index: 1;
      width: 25%;
    }
    
    .bar-track {
      height: calc(100% - 24px);
      width: 48px;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      border-radius: 6px 6px 0 0;
      background: #f8fafc;
    }
    
    .bar-fill {
      width: 100%;
      border-radius: 6px 6px 0 0;
      min-height: 4px;
      transition: height 1s ease-out;
      position: relative;
      cursor: pointer;
    }
    
    .rev-bar { background: #cda683; }
    
    .bar-tooltip {
      position: absolute;
      top: -30px;
      left: 50%;
      transform: translateX(-50%);
      background: #1e293b;
      color: white;
      font-size: 11px;
      padding: 4px 8px;
      border-radius: 4px;
      opacity: 0;
      transition: opacity 0.2s, top 0.2s;
      pointer-events: none;
      white-space: nowrap;
    }
    
    .bar-tooltip::after {
      content: '';
      position: absolute;
      bottom: -4px;
      left: 50%;
      transform: translateX(-50%);
      border-width: 4px 4px 0;
      border-style: solid;
      border-color: #1e293b transparent transparent transparent;
    }
    
    .bar-fill:hover { filter: brightness(0.9); }
    
    .bar-fill:hover .bar-tooltip {
      opacity: 1;
      top: -35px;
    }
    
    .bar-label {
      font-size: 13px;
      color: #475569;
      font-weight: 600;
    }
  `]
})
export class CompanyComparisonChartComponent {
  @Input() data: CompanyPerformance[] = [];
  
  getPercentage(value: number): number {
    if (!this.data || this.data.length === 0) return 0;
    const max = Math.max(...this.data.map(d => d.revenue));
    return max > 0 ? (value / max) * 100 : 0;
  }
}
