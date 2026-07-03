import { Injectable, signal, computed } from '@angular/core';
import { Subject } from 'rxjs';

export interface HotkeyEvent {
  combo: string;
  context: string;
  originalEvent: KeyboardEvent;
}

export type KeyboardContext =
  | 'modal'
  | 'popup'
  | 'lookup'
  | 'grid'
  | 'voucher'
  | 'report'
  | 'page-navigation'
  | 'side-menu'
  | 'global';

@Injectable({ providedIn: 'root' })
export class KeyboardService {
  // ── Active context stack (push on enter, pop on Esc) ──
  private contextStack = signal<KeyboardContext[]>(['global']);
  readonly activeContext = computed(() => {
    const stack = this.contextStack();
    return stack[stack.length - 1];
  });

  // ── Hotkey event stream ──
  readonly hotkey$ = new Subject<HotkeyEvent>();

  // ── Matrix navigation state ──
  readonly activeCell = signal<{ row: number; col: number }>({ row: 0, col: 0 });
  private cellRegistry = new Map<string, HTMLElement>();

  constructor() {
    document.addEventListener('keydown', (e) => this.handleKeydown(e), true);
  }

  // ── Context management ──
  pushContext(ctx: KeyboardContext): void {
    this.contextStack.update(s => {
      // Avoid duplicate consecutive contexts
      if (s[s.length - 1] === ctx) return s;
      return [...s, ctx];
    });
  }

  popContext(): void {
    this.contextStack.update(s => s.length > 1 ? s.slice(0, -1) : s);
  }

  setContext(ctx: KeyboardContext): void {
    this.contextStack.set(['global', ctx]);
  }

  // ── Cell registry for matrix navigation ──
  registerCell(row: number, col: number, el: HTMLElement): void {
    this.cellRegistry.set(`${row}:${col}`, el);
  }

  unregisterCell(row: number, col: number): void {
    this.cellRegistry.delete(`${row}:${col}`);
  }

  focusCell(row: number, col: number): void {
    const el = this.cellRegistry.get(`${row}:${col}`);
    if (el) {
      el.focus();
      this.activeCell.set({ row, col });
    }
  }

  moveCell(dRow: number, dCol: number): void {
    const { row, col } = this.activeCell();
    this.focusCell(row + dRow, col + dCol);
  }

  clearCellRegistry(): void {
    this.cellRegistry.clear();
    this.activeCell.set({ row: 0, col: 0 });
  }

  // ── Key combination builder ──
  private buildCombo(e: KeyboardEvent): string {
    const parts: string[] = [];
    if (e.ctrlKey  && e.key !== 'Control') parts.push('Ctrl');
    if (e.altKey   && e.key !== 'Alt')     parts.push('Alt');
    if (e.shiftKey && e.key !== 'Shift')   parts.push('Shift');
    parts.push(e.key === ' ' ? 'Space' : e.key);
    return parts.join('+');
  }

  // ── Main keydown handler ──
  private handleKeydown(e: KeyboardEvent): void {
    const combo = this.buildCombo(e);
    const context = this.activeContext();

    // ── Suppress F-key browser defaults ──
    if (/^F[1-9]$|^F1[0-2]$/.test(e.key)) e.preventDefault();

    // ── Global combos (always active) ──
    const globalCombos = ['F4', 'F3', 'F2'];
    if (globalCombos.includes(combo)) {
      this.hotkey$.next({ combo, context: 'global', originalEvent: e });
      e.preventDefault();
      return;
    }

    if (combo === 'Escape') {
      e.preventDefault();
      // Emit Escape to the highest active context
      this.hotkey$.next({ combo, context, originalEvent: e });
      return; // Let the context subscriber decide if it should pop Context or not
    }

    // ── Context-specific ──
    switch (context) {
      case 'grid':
        this.handleGridKeys(combo, e);
        break;
      case 'modal':
      case 'popup':
      case 'lookup':
        this.handleModalKeys(combo, e);
        break;
      case 'voucher':
      case 'report':
      case 'page-navigation':
      case 'side-menu':
        this.handleVoucherKeys(combo, e);
        break;
    }

    this.hotkey$.next({ combo, context, originalEvent: e });
  }

  private handleGridKeys(combo: string, e: KeyboardEvent): void {
    switch (combo) {
      case 'ArrowDown':  e.preventDefault(); this.moveCell(1, 0);  break;
      case 'ArrowUp':    e.preventDefault(); this.moveCell(-1, 0); break;
      case 'ArrowRight': e.preventDefault(); this.moveCell(0, 1);  break;
      case 'ArrowLeft':  e.preventDefault(); this.moveCell(0, -1); break;
      case 'Enter':      e.preventDefault(); this.moveCell(1, 0);  break;
    }
  }

  private handleModalKeys(combo: string, e: KeyboardEvent): void {
    if (combo === 'Enter')  { e.preventDefault(); /* emit accept */ }
  }

  private handleVoucherKeys(combo: string, e: KeyboardEvent): void {
    const prevented = ['Ctrl+A', 'Alt+C', 'Alt+D', 'Alt+P', 'Alt+X',
                       'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12'];
    if (prevented.includes(combo)) e.preventDefault();
  }
}
