import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { NotificationService } from '../../../core/services/notification.service';

export interface ColumnDef {
  header: string;
  field: string;
}

@Component({
  selector: 'app-data-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-container">
      <div class="page-header">
        <div class="breadcrumb">
          <a routerLink="/">Gateway</a> <span *ngFor="let crumb of breadcrumbs; let last = last">
            › <ng-container *ngIf="!last"><a [routerLink]="crumb.route">{{ crumb.label }}</a></ng-container>
            <ng-container *ngIf="last">{{ crumb.label }}</ng-container>
          </span>
        </div>
        <h2>{{ title }}</h2>
        <a [routerLink]="addRoute" class="add-btn">Add New</a>
      </div>
      <div class="page-content">
        <div class="kpi-row">
          <div class="kpi-card">
            <div class="kpi-value">{{ data.length }}</div>
            <div class="kpi-label">Total Records</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-value">Active</div>
            <div class="kpi-label">System Status</div>
          </div>
        </div>
        <table class="erp-table">
          <thead>
            <tr>
              <th *ngFor="let col of columns">{{ col.header }}</th>
              <th class="actions-header" style="text-align: right;">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let item of data">
              <td *ngFor="let col of columns">
                <ng-container *ngIf="col.field === 'status'">
                  <span class="badge" [ngClass]="{'success': item[col.field] === 'Active' || item[col.field] === 'Completed', 'warning': item[col.field] === 'Pending'}">{{item[col.field]}}</span>
                </ng-container>
                <ng-container *ngIf="col.field !== 'status'">
                  {{ item[col.field] }}
                </ng-container>
              </td>
              <td class="actions-cell">
                <div class="actions-container">
                  <button class="action-btn edit-btn" (click)="onEdit(item)" title="Edit">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></svg>
                  </button>
                  <button class="action-btn delete-btn" (click)="onDelete(item)" title="Delete">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <!-- Confirmation Modal -->
    <div class="modal-overlay" *ngIf="showConfirmModal" (click)="closeConfirm()">
      <div class="modal-content confirm-modal" (click)="$event.stopPropagation()">
        <h3>Confirm Deletion</h3>
        <p>Are you sure you want to delete this record?</p>
        <div class="modal-actions">
          <button class="btn btn-cancel" (click)="closeConfirm()">Cancel</button>
          <button class="btn btn-danger" (click)="confirmDelete()">OK</button>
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
    .add-btn { align-self: flex-start; padding: var(--space-2) var(--space-4); background: var(--clr-primary); color: white; border: none; border-radius: var(--radius-sm); cursor: pointer; text-decoration: none; font-size: var(--font-size-sm); }
    .add-btn:hover { background: var(--clr-primary-dark); }
    .kpi-row { display: flex; gap: var(--space-4); margin-bottom: var(--space-4); }
    .kpi-card { background: var(--clr-bg-panel); border: 1px solid var(--clr-border); border-radius: var(--radius-md); padding: var(--space-4); flex: 1; }
    .kpi-value { font-size: var(--font-size-xl); font-weight: bold; color: var(--clr-text-accent); }
    .kpi-label { font-size: var(--font-size-xs); color: var(--clr-text-muted); text-transform: uppercase; margin-top: var(--space-1); }
    .erp-table { width: 100%; border-collapse: collapse; background: var(--clr-bg-panel); border: 1px solid var(--clr-border); }
    .erp-table th, .erp-table td { padding: var(--space-2) var(--space-4); text-align: left; border-bottom: 1px solid var(--clr-border); font-size: var(--font-size-sm); color: var(--clr-text-primary); }
    .erp-table th { background: var(--clr-bg-header); font-weight: 600; color: var(--clr-text-muted); text-transform: uppercase; font-size: var(--font-size-xs); }
    .badge { padding: 2px 6px; border-radius: 4px; font-size: 10px; font-weight: bold; text-transform: uppercase; }
    .badge.success { background: #1a3a1a; color: #4caf50; border: 1px solid #4caf50; }
    .badge.warning { background: #3a2a00; color: #ff9800; border: 1px solid #ff9800; }
    .actions-header { width: 60px; text-align: center; }
    .actions-cell { vertical-align: middle; }
    .actions-container { display: flex; flex-direction: column; gap: 8px; align-items: center; justify-content: center; }
    .action-btn { width: 28px; height: 28px; padding: 0; border: none; border-radius: 4px; cursor: pointer; display: flex; align-items: center; justify-content: center; }
    .edit-btn { background: #e0f2fe; color: #0284c7; }
    .edit-btn:hover { background: #bae6fd; }
    .delete-btn { background: #fee2e2; color: #dc2626; }
    .delete-btn:hover { background: #fecaca; }

    /* Modals */
    .modal-overlay { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.5); display: flex; align-items: center; justify-content: center; z-index: 1000; }
    .modal-content { background: var(--clr-bg-panel); padding: var(--space-6); border-radius: var(--radius-md); width: 400px; max-width: 90vw; box-shadow: 0 10px 25px rgba(0,0,0,0.2); }
    .modal-content h3 { margin-top: 0; margin-bottom: var(--space-4); font-size: var(--font-size-lg); color: var(--clr-text-primary); }
    .modal-content p { color: var(--clr-text-secondary); margin-bottom: var(--space-6); line-height: 1.5; }
    .modal-actions { display: flex; justify-content: flex-end; gap: var(--space-3); }
    
    .btn { padding: var(--space-2) var(--space-4); border: none; border-radius: var(--radius-sm); cursor: pointer; font-size: var(--font-size-sm); font-weight: 500; }
    .btn-cancel { background: var(--clr-bg-alt); color: var(--clr-text-primary); border: 1px solid var(--clr-border); }
    .btn-cancel:hover { background: var(--clr-border); }
    .btn-danger { background: #dc2626; color: white; }
    .btn-danger:hover { background: #b91c1c; }
  `]
})
export class DataListComponent {
  @Input() title: string = 'Records';
  @Input() addRoute: string = 'add';
  @Input() columns: ColumnDef[] = [];
  @Input() data: any[] = [];
  @Input() breadcrumbs: {label: string, route?: string}[] = [];

  // Modal State
  showConfirmModal = false;
  itemToDelete: any = null;

  constructor(private router: Router, private notificationService: NotificationService) {}

  onEdit(item: any) {
    const currentUrl = this.router.url;
    this.router.navigate([currentUrl, this.addRoute], {
      state: { data: item }
    });
  }

  onDelete(item: any) {
    this.itemToDelete = item;
    this.showConfirmModal = true;
  }

  closeConfirm() {
    this.showConfirmModal = false;
    this.itemToDelete = null;
  }

  confirmDelete() {
    this.showConfirmModal = false;
    
    // Mock deletion logic - randomly succeed or fail for demo purposes
    // In a real app, this would be an API call
    const isSuccess = Math.random() > 0.3; // 70% success rate
    
    if (isSuccess) {
      this.notificationService.showSuccess('Record deleted successfully.');
    } else {
      this.notificationService.showError('Failed to delete the record. Please try again.');
    }
    
    this.itemToDelete = null;
  }
}
