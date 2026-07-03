import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { journalData } from '../../../dummy-data/journal.data';
import { DataListComponent } from '../../../shared/components/data-list/data-list.component';

@Component({
  selector: 'app-journal',
  standalone: true,
  imports: [CommonModule, DataListComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-data-list 
      title="Journal" 
      addRoute="add" 
      [columns]="cols" 
      [data]="items">
    </app-data-list>
  `,
  styles: [``]
})
export class JournalComponent {
  items = journalData;
  cols = [{"header":"ID","field":"id"},{"header":"Name/Description","field":"namedescription"},{"header":"Date","field":"date"},{"header":"Status","field":"status"},{"header":"Amount/Qty","field":"amountqty"}];}
