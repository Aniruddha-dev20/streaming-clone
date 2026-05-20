import { Injectable } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ChangePasswordDialog } from '../components/change-password-dialog/change-password-dialog';
import { DAILOG_CONFIG } from '../constants/app.constants';
import { Observable } from 'rxjs';
import { ConfirmDialog } from '../components/confirm-dialog/confirm-dialog';
import { ManageVideo } from '../../admin/dialog/manage-video/manage-video';

@Injectable({
  providedIn: 'root',
})
export class DialogService {

  constructor(private dialog: MatDialog) { }

  openChangePasswordDialog(): MatDialogRef<ChangePasswordDialog> {
    return this.dialog.open(ChangePasswordDialog, DAILOG_CONFIG.CHANGE_PASSWORD);
  }

  openConfirmation(
    title: string,
    message: string,
    confirmText: string = 'confirm',
    cancelText: string = 'cancel',
    type: 'warning' | 'danger' | 'info' = 'warning'
  ): Observable<boolean> {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      ...DAILOG_CONFIG.CONFIRM,
      data: { title, message, confirmText, cancelText, type }
    });
    return dialogRef.afterClosed();
  }

  openVideoForDialog(mode: 'create' | 'edit', videoId?: any): MatDialogRef<ManageVideo> {
    return this.dialog.open(ManageVideo, {
      ...DAILOG_CONFIG.VIDEO_FROM,
      data: { mode, videoId }
    });
  }
}
