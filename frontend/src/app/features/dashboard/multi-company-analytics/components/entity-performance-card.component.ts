import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CompanyPerformance } from '../multi-company.models';

@Component({
  selector: 'app-entity-performance-card',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="entity-card" *ngIf="entity">
      <div class="entity-header">
        <div class="entity-title-group">
          <div class="status-indicator" [ngClass]="entity.status"></div>
          <h4 class="entity-name">{{ entity.name }}</h4>
        </div>
        <div class="contribution-badge">
          {{ entity.contributionPercentage }}% of Group
        </div>
      </div>
      
      <div class="entity-body">
        <div class="metric">
          <span class="m-label">Total Revenue</span>
          <span class="m-value">{{ entity.revenueFormatted }}</span>
        </div>
        <div class="divider"></div>
        <div class="metric">
          <span class="m-label">Net Profit</span>
          <span class="m-value highlight">{{ entity.profitFormatted }}</span>
        </div>
      </div>
      
      <div class="entity-footer">
        <button class="view-btn">View Detailed Ledger →</button>
      </div>
    </div>
  `,
  styles: [`
    .entity-card {
      background: #ffffff;
      border-radius: 12px;
      padding: 20px;
      border: 1px solid #e2e8f0;
      transition: all 0.2s ease;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    
    .entity-card:hover {
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
      border-color: #cbd5e1;
    }
    
    .entity-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }
    
    .entity-title-group {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    
    .status-indicator {
      width: 10px;
      height: 10px;
      border-radius: 50%;
    }
    .status-indicator.excellent { background: #10b981; }
    .status-indicator.good { background: #3b82f6; }
    .status-indicator.warning { background: #f59e0b; }
    
    .entity-name {
      margin: 0;
      font-size: 15px;
      font-weight: 600;
      color: #1e293b;
    }
    
    .contribution-badge {
      font-size: 11px;
      font-weight: 600;
      background: #f1f5f9;
      color: #64748b;
      padding: 4px 8px;
      border-radius: 12px;
    }
    
    .entity-body {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #f8fafc;
      padding: 12px 16px;
      border-radius: 8px;
    }
    
    .metric {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    
    .m-label {
      font-size: 12px;
      color: #64748b;
      font-weight: 500;
    }
    
    .m-value {
      font-size: 16px;
      font-weight: 700;
      color: #1e293b;
    }
    
    .m-value.highlight {
      color: #cda683;
    }
    
    .divider {
      width: 1px;
      height: 30px;
      background: #e2e8f0;
    }
    
    .entity-footer {
      display: flex;
      justify-content: flex-end;
    }
    
    .view-btn {
      background: transparent;
      border: none;
      color: #3b82f6;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      padding: 0;
      transition: color 0.2s;
    }
    
    .view-btn:hover {
      color: #2563eb;
      text-decoration: underline;
    }
  `]
})
export class EntityPerformanceCardComponent {
  @Input() entity!: CompanyPerformance;
}
