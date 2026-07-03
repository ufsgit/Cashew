import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { accountGroupsData } from '../../../dummy-data/account-groups.data';
import { DataListComponent } from '../../../shared/components/data-list/data-list.component';

@Component({
  selector: 'app-account-groups',
  standalone: true,
  imports: [CommonModule, DataListComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-data-list 
      title="AccountGroups" 
      addRoute="add" 
      [columns]="cols" 
      [data]="items">
    </app-data-list>
  `,
  styles: [``]
})
export class AccountGroupsComponent {
  items = accountGroupsData;
  cols = [{"header":"ID","field":"id"},{"header":"Name/Description","field":"namedescription"},{"header":"Date","field":"date"},{"header":"Status","field":"status"},{"header":"Amount/Qty","field":"amountqty"}];}
