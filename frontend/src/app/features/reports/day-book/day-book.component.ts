import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { dayBookData } from '../../../dummy-data/day-book.data';
import { DataListComponent } from '../../../shared/components/data-list/data-list.component';

@Component({
  selector: 'app-day-book',
  standalone: true,
  imports: [CommonModule, DataListComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-data-list 
      title="DayBook" 
      addRoute="add" 
      [columns]="cols" 
      [data]="items">
    </app-data-list>
  `,
  styles: [``]
})
export class DayBookComponent {
  items = dayBookData;
  cols = [{"header":"ID","field":"id"},{"header":"Name/Description","field":"namedescription"},{"header":"Date","field":"date"},{"header":"Status","field":"status"},{"header":"Amount/Qty","field":"amountqty"}];}
