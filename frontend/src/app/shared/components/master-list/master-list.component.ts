import { Component, ChangeDetectionStrategy, input, output, ElementRef, Renderer2, AfterViewInit, OnDestroy, ViewEncapsulation, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface MasterColumnDef {
  key: string;
  header: string;
  type?: 'text' | 'number' | 'date' | 'badge' | 'action';
  pipe?: string;
  badgeConfig?: Record<string, string>;
}

export interface SummaryCard {
  icon: string;
  iconColorClass: string; // e.g. 'icon-blue', 'icon-green'
  value: string | number;
  label: string;
}

@Component({
  selector: 'app-master-list',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  templateUrl: './master-list.component.html',
  styleUrl: './master-list.component.css'
})
export class MasterListComponent implements AfterViewInit, OnDestroy {
  // Page Header Inputs
  pageTitle = input<string>('');
  pageDescription = input<string>('');
  summaryCards = input<SummaryCard[]>([]);

  // Table Inputs
  data = input.required<any[]>();
  columns = input.required<MasterColumnDef[]>();
  loading = input<boolean>(false);
  emptyMessage = input<string>('No Data Found');
  emptySubMessage = input<string>('Try adjusting your search or filters.');

  // Button labels
  createButtonLabel = input<string>('+ Create New');

  // Outputs
  createClick = output<void>();
  view = output<any>();
  edit = output<any>();
  delete = output<any>();
  rowClick = output<any>();
  selectionChange = output<any[]>();

  // Selection state
  selectedRows = signal<Set<any>>(new Set());

  isAllSelected = computed(() => {
    const dataLen = this.data().length;
    return dataLen > 0 && this.selectedRows().size === dataLen;
  });

  isIndeterminate = computed(() => {
    const size = this.selectedRows().size;
    return size > 0 && size < this.data().length;
  });

  // Pagination state
  selectedPageSize = 25;
  isPageSizeOpen = false;
  totalRecords = input<number>(0);

  private scrollListener!: () => void;
  private resizeObserver!: ResizeObserver;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngAfterViewInit() {
    this.setupShadowLogic();
  }

  ngOnDestroy() {
    if (this.scrollListener) this.scrollListener();
    if (this.resizeObserver) this.resizeObserver.disconnect();
  }

  private setupShadowLogic() {
    const tableContainer = this.el.nativeElement.querySelector('.table-container');
    if (!tableContainer) return;

    const checkScroll = () => {
      const isAtEnd = Math.abs(tableContainer.scrollWidth - tableContainer.clientWidth - tableContainer.scrollLeft) < 5;
      const hasScrollbar = tableContainer.scrollWidth > tableContainer.clientWidth;
      
      if (isAtEnd || !hasScrollbar) {
        this.renderer.addClass(tableContainer, 'hide-action-shadow');
      } else {
        this.renderer.removeClass(tableContainer, 'hide-action-shadow');
      }
    };

    this.scrollListener = this.renderer.listen(tableContainer, 'scroll', checkScroll);
    this.resizeObserver = new ResizeObserver(() => checkScroll());
    this.resizeObserver.observe(tableContainer);
    
    // Initial check
    setTimeout(checkScroll, 100);
  }

  // Selection Logic
  toggleAll(event: Event) {
    const isChecked = (event.target as HTMLInputElement).checked;
    if (isChecked) {
      this.selectedRows.set(new Set(this.data()));
    } else {
      this.selectedRows.set(new Set());
    }
    this.selectionChange.emit(Array.from(this.selectedRows()));
  }

  toggleRow(row: any, event: Event) {
    const isChecked = (event.target as HTMLInputElement).checked;
    const current = new Set(this.selectedRows());
    if (isChecked) {
      current.add(row);
    } else {
      current.delete(row);
    }
    this.selectedRows.set(current);
    this.selectionChange.emit(Array.from(current));
  }

  isRowSelected(row: any): boolean {
    return this.selectedRows().has(row);
  }

  // Pagination Logic
  selectPageSize(size: number) {
    this.selectedPageSize = size;
    this.isPageSizeOpen = false;
  }

  // Action Handlers
  onCreate() { this.createClick.emit(); }
  onView(row: any, event: Event) { event.stopPropagation(); this.view.emit(row); }
  onEdit(row: any, event: Event) { event.stopPropagation(); this.edit.emit(row); }
  onDelete(row: any, event: Event) { event.stopPropagation(); this.delete.emit(row); }
}
