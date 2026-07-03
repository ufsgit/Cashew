import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CompanyService } from './core/services/company.service';
import { DateService } from './core/services/date.service';
import { NotificationComponent } from './shared/components/notification/notification.component';

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, NotificationComponent],
  template: `
    <router-outlet />
    <app-notification></app-notification>
  `,
  styles: [`
    :host { display: block; height: 100vh; width: 100vw; overflow: hidden; }
  `]
})
export class App {
  protected company = inject(CompanyService);
  protected date    = inject(DateService);
}
