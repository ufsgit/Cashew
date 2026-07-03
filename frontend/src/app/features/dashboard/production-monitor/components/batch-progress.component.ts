import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductionBatch } from '../production.models';

@Component({
  selector: 'app-batch-progress',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="batch-row" *ngIf="batch">
      <div class="b-details">
        <div class="b-header">
          <span class="b-number">{{ batch.batchNumber }}</span>
          <span class="b-stage">{{ batch.stage }}</span>
        </div>
        <div class="b-product">{{ batch.product }}</div>
      </div>
      
      <div class="b-progress-section">
        <div class="progress-info">
          <span class="p-text">Progress: {{ batch.progressPercentage }}%</span>
          <span class="p-yield">Yield: {{ batch.yield }}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" [style.width.%]="batch.progressPercentage"></div>
        </div>
      </div>
      
      <div class="b-timing">
        <div class="time-block">
          <span class="t-label">Started</span>
          <span class="t-val">{{ batch.startTime }}</span>
        </div>
        <div class="time-block">
          <span class="t-label">Est. Completion</span>
          <span class="t-val">{{ batch.estimatedCompletion }}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .batch-row {
      display: grid;
      grid-template-columns: 2fr 3fr 1.5fr;
      gap: 24px;
      align-items: center;
      padding: 16px;
      background: #f8fafc;
      border-radius: 12px;
      border: 1px solid #e2e8f0;
    }
    
    .b-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 4px;
    }
    
    .b-number {
      font-weight: 600;
      color: #1e293b;
      font-size: 14px;
    }
    
    .b-stage {
      font-size: 11px;
      font-weight: 600;
      background: #e2e8f0;
      color: #475569;
      padding: 3px 8px;
      border-radius: 12px;
    }
    
    .b-product {
      font-size: 13px;
      color: #64748b;
    }
    
    .b-progress-section {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    
    .progress-info {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      font-weight: 500;
    }
    
    .p-text { color: #1e293b; }
    .p-yield { color: #cda683; font-weight: 600; }
    
    .progress-track {
      width: 100%;
      height: 8px;
      background: #e2e8f0;
      border-radius: 4px;
      overflow: hidden;
    }
    
    .progress-fill {
      height: 100%;
      background: #cda683;
      border-radius: 4px;
      transition: width 1s ease-out;
    }
    
    .b-timing {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    
    .time-block {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
    }
    
    .t-label { color: #64748b; }
    .t-val { color: #1e293b; font-weight: 500; }
    
    @media (max-width: 992px) {
      .batch-row {
        grid-template-columns: 1fr;
        gap: 16px;
      }
    }
  `]
})
export class BatchProgressComponent {
  @Input() batch!: ProductionBatch;
}
