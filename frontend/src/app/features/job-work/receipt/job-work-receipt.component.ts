import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { jobWorkReceiptData } from '../../../dummy-data/job-work-receipt.data';
import { DataListComponent } from '../../../shared/components/data-list/data-list.component';

@Component({
  selector: 'app-job-work-receipt',
  standalone: true,
  imports: [CommonModule, DataListComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-data-list 
      title="Job Work Receipt" 
      addRoute="add" 
      [columns]="cols" 
      [data]="items">
    </app-data-list>
  `,
  styles: [``]
})
export class JobWorkReceiptComponent {
  items = jobWorkReceiptData;
  cols = [{"header":"Receipt No","field":"receiptno"},{"header":"Contractor Name","field":"contractorname"},{"header":"Process","field":"process"},{"header":"Receipt Date","field":"receiptdate"},{"header":"Received Qty","field":"receivedqty"},{"header":"Yield %","field":"yield"}];}
