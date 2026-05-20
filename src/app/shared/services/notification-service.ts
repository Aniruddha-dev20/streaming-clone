import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {

  constructor(private snackBar: MatSnackBar) { }

error(message: string, duration: number = 5000) {
  setTimeout(() => this.snackBar.open(message, 'Close', {
    duration,
    horizontalPosition: 'center',
    verticalPosition: 'top',
    panelClass: ['notification-error']
  }));
}

success(message: string, duration: number = 4000) {
  setTimeout(() => this.snackBar.open(message, 'Close', {
    duration,
    horizontalPosition: 'center',
    verticalPosition: 'top',
    panelClass: ['notification-success']
  }));
}
}
