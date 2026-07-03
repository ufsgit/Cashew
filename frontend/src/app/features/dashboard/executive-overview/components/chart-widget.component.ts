import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartData } from '../executive-dashboard.models';

@Component({
  selector: 'app-chart-widget',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="chart-wrapper">
      <div class="chart-title" *ngIf="title">{{ title }}</div>
      
      <div class="bar-chart" *ngIf="data && data.datasets.length > 0">
        <div class="bars-container">
          <div class="bar-group" *ngFor="let label of data.labels; let i = index">
            <!-- Using the first dataset for the bar chart -->
            <div class="bar-track">
              <div 
                class="bar-fill" 
                [style.height.%]="getPercentage(data.datasets[0].data[i], data.datasets[0].data)"
                [style.backgroundColor]="getBarColor(data.datasets[0].backgroundColor, i)">
                <span class="bar-tooltip">{{ data.datasets[0].data[i] }}</span>
              </div>
            </div>
            <span class="bar-label">{{ label }}</span>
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
    
    .chart-title {
      font-size: 16px;
      font-weight: 600;
      color: #1e293b;
      margin-bottom: 24px;
    }
    
    .bar-chart {
      flex: 1;
      display: flex;
      align-items: flex-end;
      padding-top: 20px;
    }
    
    .bars-container {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      width: 100%;
      height: 200px;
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
      flex: 1;
    }
    
    .bar-track {
      height: calc(100% - 24px);
      width: 32px;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      border-radius: 6px 6px 0 0;
      transition: background 0.2s;
    }
    
    .bar-track:hover {
      background: #f8fafc;
    }
    
    .bar-fill {
      width: 100%;
      background: #cda683;
      border-radius: 6px 6px 0 0;
      min-height: 4px;
      transition: height 1s ease-out, background-color 0.2s;
      position: relative;
      cursor: pointer;
    }
    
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
    
    .bar-fill:hover {
      filter: brightness(0.9);
    }
    
    .bar-fill:hover .bar-tooltip {
      opacity: 1;
      top: -35px;
    }
    
    .bar-label {
      font-size: 12px;
      color: #64748b;
      font-weight: 500;
    }
    
    @media (max-width: 768px) {
      .bar-track { width: 16px; }
      .bar-label { font-size: 10px; }
    }
  `]
})
export class ChartWidgetComponent {
  @Input() title: string = '';
  @Input() data!: ChartData;
  
  getPercentage(value: number, allValues: number[]): number {
    if (!allValues || allValues.length === 0) return 0;
    const max = Math.max(...allValues);
    return max > 0 ? (value / max) * 100 : 0;
  }
  
  getBarColor(colorDef: any, index: number): string {
    if (!colorDef) return '#cda683';
    if (Array.isArray(colorDef)) {
      return colorDef[index % colorDef.length];
    }
    return colorDef;
  }
}
