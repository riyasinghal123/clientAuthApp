import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  AlertController, ToastController,
  IonHeader, IonToolbar, IonButtons, IonTitle, IonButton, IonIcon,
  IonContent, IonRefresher, IonRefresherContent, IonSearchbar,
  IonSegment, IonSegmentButton, IonLabel, IonSkeletonText, IonModal,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  refreshOutline, qrCodeOutline, checkmarkCircleOutline, closeCircleOutline,
  checkmarkCircle, alertCircleOutline, copyOutline, pauseCircleOutline, playCircleOutline,
  expandOutline, shareSocialOutline, arrowBackOutline,
} from 'ionicons/icons';
import * as QRCode from 'qrcode';   // npm i qrcode && npm i -D @types/qrcode
import { BottomNavComponent } from '../shared/bottom-nav/bottom-nav.component';

export interface QrItem {
  id: string;
  qrImage?: string;         // optional: image URL / base64. Generated from `id` if empty.
  memberId: string | number;
  vehicleNo?: string | null;
  createdDate: string | Date;
  activatedDate?: string | Date | null;
  isActive: boolean;
  isPaid: boolean;
}

@Component({
  selector: 'app-my-qr-codes',
  templateUrl: './my-qr-codes.page.html',
  styleUrls: ['./my-qr-codes.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonHeader, IonToolbar, IonButtons, IonTitle, IonButton, IonIcon,
    IonContent, IonRefresher, IonRefresherContent, IonSearchbar,
    IonSegment, IonSegmentButton, IonLabel, IonSkeletonText, IonModal,
    BottomNavComponent,
  ],
})
export class MyQrCodesPage implements OnInit {
  qrList: QrItem[] = [];
  loading = true;
  search = '';
  filter: 'all' | 'active' | 'inactive' = 'all';
  selected: QrItem | null = null;

  constructor(
    private alertCtrl: AlertController,
    private toastCtrl: ToastController,
    private router: Router,
    private cdr: ChangeDetectorRef,
    // private qrService: QrService,   // <- inject your API service here
  ) {
    addIcons({
      refreshOutline, qrCodeOutline, checkmarkCircleOutline, closeCircleOutline,
      checkmarkCircle, alertCircleOutline, copyOutline, pauseCircleOutline, playCircleOutline,
      expandOutline, shareSocialOutline, arrowBackOutline,
    });
  }

  ngOnInit() { this.loadQrs(); }

  get total() { return this.qrList.length; }
  get activeCount() { return this.qrList.filter(q => q.isActive).length; }
  get inactiveCount() { return this.total - this.activeCount; }

  get filtered(): QrItem[] {
    const term = this.search.trim().toLowerCase();
    return this.qrList.filter(q => {
      const statusOk =
        this.filter === 'all' || (this.filter === 'active' ? q.isActive : !q.isActive);
      const textOk =
        !term ||
        q.id.toLowerCase().includes(term) ||
        String(q.memberId).toLowerCase().includes(term) ||
        (q.vehicleNo || '').toLowerCase().includes(term);
      return statusOk && textOk;
    });
  }

  trackById(_: number, item: QrItem) { return item.id; }

  async loadQrs() {
    this.loading = true;
    try {
      // TODO: replace with your API call, e.g.
      // const res = await firstValueFrom(this.qrService.getMyQrs());
      const res: QrItem[] = [
        {
          id: '2491b11b-f1ac-495c-8ddb-c8c49af96dfd',
          memberId: 1018,
          vehicleNo: null,
          createdDate: '2026-11-27',
          activatedDate: null,
          isActive: true,
          isPaid: false,
        },
      ];
      // Build a real QR image for any item that doesn't come with one
      await Promise.all(
        res.map(async q => {
          if (!q.qrImage) {
            q.qrImage = await QRCode.toDataURL(q.id, {   // change payload here if your QR should hold a URL
              errorCorrectionLevel: 'M',
              margin: 1,
              width: 480,
            });
          }
        }),
      );
      this.qrList = res;
    } finally {
      this.loading = false;
      this.cdr.detectChanges();
    }
  }

  async onPullRefresh(ev: any) {
    await this.loadQrs();
    ev.target.complete();
  }

  viewQr(qr: QrItem) { this.selected = qr; }

  async toggleStatus(qr: QrItem) {
    const action = qr.isActive ? 'Deactivate' : 'Activate';
    const alert = await this.alertCtrl.create({
      header: `${action} QR code?`,
      message: qr.isActive
        ? 'This QR code will stop working until you activate it again.'
        : 'This QR code will start working again.',
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: action,
          role: qr.isActive ? 'destructive' : 'confirm',
          handler: () => {
            // TODO: call your API, then update on success
            qr.isActive = !qr.isActive;
            this.cdr.detectChanges();
            this.showToast(`QR code ${qr.isActive ? 'activated' : 'deactivated'}`);
          },
        },
      ],
    });
    await alert.present();
  }

  async copyId(id: string) {
    try {
      await navigator.clipboard.writeText(id);
      this.showToast('QR ID copied');
    } catch {
      this.showToast('Could not copy');
    }
  }

  async shareQr(qr: QrItem) {
    if (navigator.share) {
      try { await navigator.share({ title: 'My QR code', text: qr.id }); } catch { /* cancelled */ }
    } else {
      this.copyId(qr.id);
    }
  }
  

  goBack(): void {
  this.router.navigateByUrl('/home-common');
}

  private async showToast(message: string) {
    const t = await this.toastCtrl.create({ message, duration: 1600, position: 'bottom' });
    await t.present();
  }
}