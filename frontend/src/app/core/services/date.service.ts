import { Injectable, signal } from '@angular/core';
import { ErpDate } from '../models/erp.models';

@Injectable({ providedIn: 'root' })
export class DateService {
  private _activeDate = signal<ErpDate>(this.toErpDate(new Date()));

  readonly activeDate = this._activeDate.asReadonly();

  toErpDate(d: Date): ErpDate {
    return { day: d.getDate(), month: d.getMonth() + 1, year: d.getFullYear() };
  }

  format(d: ErpDate): string {
    const dd = String(d.day).padStart(2, '0');
    const mm = String(d.month).padStart(2, '0');
    return `${dd}-${mm}-${d.year}`;
  }

  formatToday(): string {
    return this.format(this._activeDate());
  }

  setDate(d: ErpDate): void {
    this._activeDate.set(d);
  }

  parse(str: string): ErpDate | null {
    const parts = str.split('-');
    if (parts.length !== 3) return null;
    const [dd, mm, yyyy] = parts.map(Number);
    if (isNaN(dd) || isNaN(mm) || isNaN(yyyy)) return null;
    return { day: dd, month: mm, year: yyyy };
  }

  toNative(d: ErpDate): Date {
    return new Date(d.year, d.month - 1, d.day);
  }
}
