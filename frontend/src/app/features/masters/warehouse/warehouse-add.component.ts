import { NotificationService } from '../../../core/services/notification.service';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Location, CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-warehouse-add',
  standalone: true,
  imports: [CommonModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './warehouse-add.component.html',
  styleUrl: './warehouse-add.component.css'
})
export class WarehouseAddComponent {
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
    this.notificationService.showSuccess(this.isEdit ? 'Warehouse updated successfully.' : 'Warehouse created successfully.');
    this.location.back();
  }

  onCancel() {
    this.location.back();
  }
}
