import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface NotificationState {
  show: boolean;
  type: 'success' | 'error';
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private state = new BehaviorSubject<NotificationState>({
    show: false,
    type: 'success',
    message: ''
  });

  notification$: Observable<NotificationState> = this.state.asObservable();

  constructor() { }

  showSuccess(message: string) {
    this.state.next({
      show: true,
      type: 'success',
      message
    });
  }

  showError(message: string) {
    this.state.next({
      show: true,
      type: 'error',
      message
    });
  }

  hide() {
    this.state.next({
      ...this.state.value,
      show: false
    });
  }
}
