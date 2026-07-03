import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { externalJobWorkData } from '../../../dummy-data/external-job-work.data';
import { DataListComponent } from '../../../shared/components/data-list/data-list.component';

@Component({
  selector: 'app-external-job-work',
  standalone: true,
  imports: [CommonModule, DataListComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-data-list 
      title="External Job Work" 
      addRoute="add" 
      [columns]="cols" 
      [data]="items">
    </app-data-list>
  `,
  styles: [``]
})
export class ExternalJobWorkComponent {
  items = externalJobWorkData;
  cols = [{"header":"Order No","field":"orderno"},{"header":"Contractor Name","field":"contractorname"},{"header":"Process","field":"process"},{"header":"Issue Date","field":"issuedate"},{"header":"Pending Qty","field":"pendingqty"},{"header":"Status","field":"status"}];}
