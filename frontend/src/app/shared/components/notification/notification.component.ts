import { Component, ChangeDetectionStrategy, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService, NotificationState } from '../../../core/services/notification.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="modal-overlay" *ngIf="state$ | async as state" [style.display]="state.show ? 'flex' : 'none'" (click)="closeIfAllowed(state)">
      <div class="modal-content notification-modal" [ngClass]="state.type" (click)="$event.stopPropagation()">
        <h3 *ngIf="state.type === 'success'">Success</h3>
        <h3 *ngIf="state.type === 'error'">Error</h3>
        <p>{{ state.message }}</p>
        <div class="modal-actions">
          <button 
            #okButton
            class="btn" 
            [ngClass]="{'btn-success': state.type === 'success', 'btn-danger': state.type === 'error'}" 
            (click)="close()">
            OK
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .modal-overlay { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.5); align-items: center; justify-content: center; z-index: 9999; }
    .modal-content { background: var(--clr-bg-panel, #ffffff); padding: 24px; border-radius: 8px; width: 400px; max-width: 90vw; box-shadow: 0 10px 25px rgba(0,0,0,0.2); }
    .modal-content h3 { margin-top: 0; margin-bottom: 16px; font-size: 18px; color: var(--clr-text-primary, #333333); }
    .modal-content p { color: var(--clr-text-secondary, #666666); margin-bottom: 24px; line-height: 1.5; }
    .modal-actions { display: flex; justify-content: flex-end; gap: 12px; }
    
    .btn { padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer; font-size: 14px; font-weight: 500; }
    .btn:focus { outline: 2px solid #000; outline-offset: 2px; }
    .btn-danger { background: #dc2626; color: white; }
    .btn-danger:hover { background: #b91c1c; }
    .btn-success { background: #16a34a; color: white; }
    .btn-success:hover { background: #15803d; }

    .notification-modal.success { border-top: 4px solid #16a34a; }
    .notification-modal.success h3 { color: #16a34a; }
    .notification-modal.error { border-top: 4px solid #dc2626; }
    .notification-modal.error h3 { color: #dc2626; }
  `]
})
export class NotificationComponent implements AfterViewChecked {
  state$: Observable<NotificationState>;
  
  @ViewChild('okButton') okButton?: ElementRef<HTMLButtonElement>;

  private wasShowing = false;

  constructor(private notificationService: NotificationService) {
    this.state$ = this.notificationService.notification$;
  }

  ngAfterViewChecked() {
    // Determine if the modal just appeared
    let isShowing = !!this.okButton?.nativeElement;
    
    // Auto-focus if it just appeared
    if (isShowing && !this.wasShowing) {
      this.okButton?.nativeElement.focus();
    }
    
    this.wasShowing = isShowing;
  }

  close() {
    this.notificationService.hide();
  }

  closeIfAllowed(state: NotificationState) {
    if (state.type !== 'error') {
      this.close();
    }
  }
}
