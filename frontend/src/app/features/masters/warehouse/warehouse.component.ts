import { Component, ChangeDetectionStrategy, signal, computed, OnInit, inject } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { MasterListComponent, MasterColumnDef, SummaryCard } from '../../../shared/components/master-list/master-list.component';
import { Warehouse, warehouseData } from '../../../dummy-data/warehouse.data';

@Component({
  selector: 'app-warehouse',
  standalone: true,
  imports: [CommonModule, MasterListComponent],
  providers: [DecimalPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './warehouse.component.html',
  styleUrl: './warehouse.component.css'
})
export class WarehouseComponent implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private decimalPipe = inject(DecimalPipe);

  // State
  warehouses = signal<Warehouse[]>([]);
  loading = signal<boolean>(true);

  // Computed properties for summary cards
  totalWarehouses = computed(() => this.warehouses().length);
  activeWarehouses = computed(() => this.warehouses().filter(w => w.status === 'Active').length);
  inactiveWarehouses = computed(() => this.warehouses().filter(w => w.status === 'Inactive').length);
  totalCapacity = computed(() => this.warehouses().reduce((sum, w) => sum + w.capacity, 0));

  summaryCards = computed<SummaryCard[]>(() => [
    {
      icon: '🏢',
      iconColorClass: 'icon-blue',
      value: this.totalWarehouses() < 10 ? '0' + this.totalWarehouses() : this.totalWarehouses(),
      label: 'Total Warehouses'
    },
    {
      icon: '✅',
      iconColorClass: 'icon-green',
      value: this.activeWarehouses() < 10 ? '0' + this.activeWarehouses() : this.activeWarehouses(),
      label: 'Active Warehouses'
    },
    {
      icon: '⏸️',
      iconColorClass: 'icon-gray',
      value: this.inactiveWarehouses() < 10 ? '0' + this.inactiveWarehouses() : this.inactiveWarehouses(),
      label: 'Inactive'
    },
    {
      icon: '📦',
      iconColorClass: 'icon-orange',
      value: this.decimalPipe.transform(this.totalCapacity()) || '0',
      label: 'Total Capacity (Sq Ft)'
    }
  ]);

  // Column Configuration
  warehouseColumns: MasterColumnDef[] = [
    { key: 'warehouseCode', header: 'CODE', type: 'text' },
    { key: 'warehouseName', header: 'WAREHOUSE NAME', type: 'text' },
    { key: 'location', header: 'LOCATION', type: 'text' },
    { key: 'manager', header: 'MANAGER', type: 'text' },
    { key: 'capacity', header: 'CAPACITY (SQ FT)', type: 'text' },
    {
      key: 'status',
      header: 'STATUS',
      type: 'badge',
      badgeConfig: {
        'ACTIVE': 'badge-active',
        'INACTIVE': 'badge-inactive'
      }
    },
    { key: 'actions', header: 'ACTIONS', type: 'action' }
  ];

  // Filtering
  searchTerm = signal<string>('');
  statusFilter = signal<string>('');

  // Computed Filtered Data
  filteredWarehouses = computed(() => {
    let filtered = this.warehouses();
    const term = this.searchTerm().toLowerCase();
    const status = this.statusFilter();

    if (term) {
      filtered = filtered.filter(w =>
        w.warehouseName.toLowerCase().includes(term) ||
        w.warehouseCode.toLowerCase().includes(term) ||
        w.location.toLowerCase().includes(term) ||
        w.manager.toLowerCase().includes(term)
      );
    }

    if (status) {
      filtered = filtered.filter(w => w.status === status);
    }

    return filtered;
  });

  ngOnInit() {
    setTimeout(() => {
      this.warehouses.set(warehouseData);
      this.loading.set(false);
    }, 800);
  }

  onSearch(event: Event) {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
  }

  onStatusFilter(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.statusFilter.set(select.value);
  }

  resetFilters() {
    this.searchTerm.set('');
    this.statusFilter.set('');
  }

  newWarehouse() {
    this.router.navigate(['add'], { relativeTo: this.route });
  }

  viewWarehouse(warehouse: Warehouse) {
    console.log('View warehouse:', warehouse.warehouseCode);
  }

  editWarehouse(warehouse: Warehouse) {
    console.log('Edit warehouse:', warehouse.warehouseCode);
  }

  deleteWarehouse(warehouse: Warehouse) {
    if (confirm(`Are you sure you want to delete ${warehouse.warehouseName}?`)) {
      this.warehouses.update(whs => whs.filter(w => w.warehouseCode !== warehouse.warehouseCode));
    }
  }
}
