import { Component, ChangeDetectionStrategy } from '@angular/core';
@Component({
  selector: 'app-salary-calculation',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="stub-screen"><div class="stub-icon">💵</div><div class="stub-title">Salary Calculation</div><div class="stub-desc">Calculate monthly salaries based on attendance, piece-rate and deductions.</div></div>`,
  styles: [`.stub-screen{display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:16px;text-align:center;padding:32px;background:var(--clr-bg-surface)}.stub-icon{font-size:40px}.stub-title{font-size:var(--font-size-xl);font-weight:var(--font-weight-semi);color:var(--clr-text-accent)}.stub-desc{font-size:var(--font-size-base);color:var(--clr-text-muted);max-width:400px}`]
})
export class SalaryCalculationComponent {}
