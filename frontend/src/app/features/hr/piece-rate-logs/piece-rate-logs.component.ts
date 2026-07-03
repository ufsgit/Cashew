import { Component, ChangeDetectionStrategy } from '@angular/core';
@Component({
  selector: 'app-piece-rate-logs',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="stub-screen"><div class="stub-icon">📊</div><div class="stub-title">Piece-Rate Work Logs</div><div class="stub-desc">Record piece-rate production output per worker for wage calculation.</div></div>`,
  styles: [`.stub-screen{display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:16px;text-align:center;padding:32px;background:var(--clr-bg-surface)}.stub-icon{font-size:40px}.stub-title{font-size:var(--font-size-xl);font-weight:var(--font-weight-semi);color:var(--clr-text-accent)}.stub-desc{font-size:var(--font-size-base);color:var(--clr-text-muted);max-width:400px}`]
})
export class PieceRateLogsComponent {}
