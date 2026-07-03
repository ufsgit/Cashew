import {
  Component, input, output, signal, computed,
  ChangeDetectionStrategy, inject
} from '@angular/core';
import { ColumnDef, GridRow } from '../../../core/models/erp.models';
import { KeyboardService } from '../../../core/services/keyboard.service';

@Component({
  selector: 'app-data-grid',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="grid-wrapper" tabindex="0">
      <table class="erp-table">
        <thead>
          <tr>
            <th style="width:40px" class="col-sno">#</th>
            @for (col of columns(); track col.key) {
              <th [style.width]="col.width ?? 'auto'">{{ col.header }}</th>
            }
          </tr>
        </thead>
        <tbody>
          @for (row of rows(); track row['id']; let ri = $index) {
            <tr [class.active-row]="activeRow() === ri" (click)="setActiveRow(ri)">
              <td class="col-sno">{{ ri + 1 }}</td>
              @for (col of columns(); track col.key; let ci = $index) {
                <td
                  [class.cell-editing]="isEditing(ri, ci)"
                  [class.amount]="col.type === 'amount'"
                  (dblclick)="startEdit(ri, ci)">
                  @if (isEditing(ri, ci)) {
                    <input
                      [value]="getCellValue(row, col)"
                      (blur)="stopEdit()"
                      (input)="onCellChange(ri, col.key, $any($event.target).value)"
                      (keydown.enter)="onEnterInCell(ri, ci)"
                      (keydown.escape)="stopEdit()"
                      autocomplete="off" />
                  } @else {
                    {{ getCellValue(row, col) }}
                  }
                </td>
              }
            </tr>
          }
          @if (editable()) {
            <tr class="add-row" (click)="addRow()">
              <td [attr.colspan]="columns().length + 1" class="add-row-cell">↵ Press Enter or click to add row</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .grid-wrapper { width: 100%; overflow: auto; flex: 1; outline: none; }
    .col-sno { text-align: center; color: var(--clr-text-muted); font-size: var(--font-size-xs); width: 40px; }
    .add-row-cell { padding: var(--space-2) var(--space-4); color: var(--clr-text-muted); font-size: var(--font-size-xs); font-style: italic; border-bottom: 1px dashed var(--clr-border); }
    .add-row:hover .add-row-cell { background: var(--clr-bg-hover); }
  `]
})
export class DataGridComponent {
  columns  = input.required<ColumnDef[]>();
  rows     = input.required<GridRow[]>();
  editable = input<boolean>(true);

  cellChange   = output<{ rowIndex: number; key: string; value: unknown }>();
  rowAdd       = output<void>();
  enterPressed = output<{ row: number; col: number }>();

  protected readonly activeRow   = signal(-1);
  protected readonly editingCell = signal<{ row: number; col: number } | null>(null);
  private kb = inject(KeyboardService);

  protected isEditing(ri: number, ci: number): boolean {
    const ec = this.editingCell();
    return ec?.row === ri && ec?.col === ci;
  }
  protected getCellValue(row: GridRow, col: ColumnDef): string {
    const v = row[col.key];
    return v !== undefined && v !== null ? String(v) : '';
  }
  protected setActiveRow(ri: number): void { this.activeRow.set(ri); }
  protected startEdit(ri: number, ci: number): void {
    if (!this.editable()) return;
    this.editingCell.set({ row: ri, col: ci });
    this.kb.pushContext('grid');
  }
  protected stopEdit(): void { this.editingCell.set(null); this.kb.popContext(); }
  protected onCellChange(ri: number, key: string, value: string): void { this.cellChange.emit({ rowIndex: ri, key, value }); }
  protected onEnterInCell(ri: number, ci: number): void { this.stopEdit(); this.enterPressed.emit({ row: ri, col: ci }); }
  protected addRow(): void { this.rowAdd.emit(); }
}
