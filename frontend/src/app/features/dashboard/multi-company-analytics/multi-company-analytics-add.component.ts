import { NotificationService } from '../../../core/services/notification.service';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Location, CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-multi-company-analytics-add',
  standalone: true,
  imports: [CommonModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-container">
      <div class="page-header">
        <div class="breadcrumb">
          <a routerLink="/">Gateway</a> › dashboard › <a routerLink="../">Multi-Company Analytics</a> › Add
        </div>
        <h2>{{ isEdit ? 'Edit' : 'Create' }} Multi-Company Analytics Record</h2>
      </div>
      <div class="page-content form-content">
        <div class="form-group">
          <label>ID</label>
          <input type="text" class="erp-input" [value]="item.id || 'AUTO-GEN-001'" readonly />
        </div>
        <div class="form-group">
          <label>Name / Description</label>
          <input type="text" class="erp-input" [value]="item.namedescription || ''" placeholder="Enter description..." />
        </div>
        <div class="form-group">
          <label>Date</label>
          <input type="date" class="erp-input" [value]="item.date || ''" />
        </div>
        <div class="form-group">
          <label>Status</label>
          <select class="erp-input">
            <option [selected]="item.status === 'Active'">Active</option>
            <option [selected]="item.status === 'Pending'">Pending</option>
          </select>
        </div>
        <div class="form-group">
          <label>Amount / Qty</label>
          <input type="text" class="erp-input" [value]="item.amountqty || ''" placeholder="0.00" />
        </div>
        
        <div class="form-actions">
          <button class="btn-primary" (click)="onSave()">Save (Ctrl+A)</button>
          <button class="btn-secondary" (click)="onCancel()">Cancel (Alt+X)</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-container { padding: var(--space-4); display: flex; flex-direction: column; gap: var(--space-4); height: 100%; overflow-y: auto; }
    .page-header { display: flex; flex-direction: column; gap: var(--space-2); }
    .breadcrumb { font-size: var(--font-size-xs); color: var(--clr-text-muted); }
    .breadcrumb a { color: var(--clr-text-accent); text-decoration: none; }
    .page-header h2 { font-size: var(--font-size-xl); color: var(--clr-text-primary); margin: 0; }
    .form-content { background: var(--clr-bg-panel); border: 1px solid var(--clr-border); padding: var(--space-6); border-radius: var(--radius-md); max-width: 600px; display: flex; flex-direction: column; gap: var(--space-4); }
    .form-group { display: flex; flex-direction: column; gap: var(--space-1); }
    .form-group label { font-size: var(--font-size-xs); color: var(--clr-text-muted); font-weight: 600; text-transform: uppercase; }
    .erp-input { background: var(--clr-bg-surface); border: 1px solid var(--clr-border); color: var(--clr-text-primary); padding: var(--space-2); border-radius: var(--radius-sm); font-family: inherit; font-size: var(--font-size-sm); }
    .erp-input:focus { outline: none; border-color: var(--clr-primary); }
    .form-actions { display: flex; gap: var(--space-3); margin-top: var(--space-4); }
    .btn-primary { background: var(--clr-primary); color: white; border: none; padding: var(--space-2) var(--space-4); border-radius: var(--radius-sm); cursor: pointer; font-size: var(--font-size-sm); }
    .btn-secondary { background: transparent; color: var(--clr-text-primary); border: 1px solid var(--clr-border); padding: var(--space-2) var(--space-4); border-radius: var(--radius-sm); cursor: pointer; font-size: var(--font-size-sm); text-decoration: none; text-align: center; }
  `]
})
export class MultiCompanyAnalyticsAddComponent {
  item: any = {};
  isEdit = false;

  constructor(
    private router: Router,
    private location: Location,
    private notificationService: NotificationService
  ) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state?.['data']) {
      this.item = navigation.extras.state['data'];
      this.isEdit = true;
    }
  }

  onSave() {
    this.notificationService.showSuccess(this.isEdit ? 'Record updated successfully.' : 'Record created successfully.');
    this.location.back();
  }

  onCancel() {
    this.location.back();
  }
}
