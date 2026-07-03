import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { jobWorkSalesData } from '../../../dummy-data/job-work-sales.data';
import { DataListComponent } from '../../../shared/components/data-list/data-list.component';

@Component({
  selector: 'app-job-work-sales',
  standalone: true,
  imports: [CommonModule, DataListComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-data-list 
      title="JobWorkSales" 
      addRoute="add" 
      [columns]="cols" 
      [data]="items">
    </app-data-list>
  `,
  styles: [``]
})
export class JobWorkSalesComponent {
  items = jobWorkSalesData;
  cols = [{"header":"ID","field":"id"},{"header":"Name/Description","field":"namedescription"},{"header":"Date","field":"date"},{"header":"Status","field":"status"},{"header":"Amount/Qty","field":"amountqty"}];}
