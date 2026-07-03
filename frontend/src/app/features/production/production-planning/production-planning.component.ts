import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { productionPlanningData } from '../../../dummy-data/production-planning.data';
import { DataListComponent } from '../../../shared/components/data-list/data-list.component';

@Component({
  selector: 'app-production-planning',
  standalone: true,
  imports: [CommonModule, DataListComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-data-list 
      title="ProductionPlanning" 
      addRoute="add" 
      [columns]="cols" 
      [data]="items">
    </app-data-list>
  `,
  styles: [``]
})
export class ProductionPlanningComponent {
  items = productionPlanningData;
  cols = [{"header":"ID","field":"id"},{"header":"Name/Description","field":"namedescription"},{"header":"Date","field":"date"},{"header":"Status","field":"status"},{"header":"Amount/Qty","field":"amountqty"}];}
