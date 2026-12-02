import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonTitle,
  IonContent,
  IonIcon,
  IonModal,
  IonSpinner,
  NavController,
  ToastController,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  qrCodeOutline,
  addOutline,
  removeOutline,
  checkmarkCircle,
  arrowBackOutline,
  informationCircleOutline,
  warningOutline,
  walletOutline,
} from 'ionicons/icons';
import { BottomNavComponent } from '../shared/bottom-nav/bottom-nav.component';

interface PurchaseResult {
  qty: number;
  total: number;
  remaining: number;
}

@Component({
  selector: 'app-buy-qr',
  standalone: true,
  templateUrl: './buy-qr.page.html',
  styleUrls: ['./buy-qr.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonTitle,
    IonContent,
    IonIcon,
    IonModal,
    IonSpinner,
    BottomNavComponent,
  ],
})
export class BuyQrPage {
  // Plain properties (not @Input) so router input-binding can't overwrite them with undefined.
  pricePerQr = 300;
  walletBalance = 1000; // TODO: load from your wallet service
  maxQty = 100;
  backHref = '/home';

  quickQty = [1, 5, 10, 25];
  qty = 1;
  sheet = false;
  loading = false;
  done: PurchaseResult | null = null;

  constructor(
    private nav: NavController,
    private toast: ToastController,
    private cdr: ChangeDetectorRef,
  ) {
    addIcons({
      qrCodeOutline,
      addOutline,
      removeOutline,
      checkmarkCircle,
      arrowBackOutline,
      informationCircleOutline,
      warningOutline,
      walletOutline,
    });
  }

  get total(): number {
    return this.qty * this.pricePerQr;
  }

  get balance(): number {
    return this.done ? this.done.remaining : this.walletBalance;
  }

  get insufficient(): boolean {
    return this.total > this.balance;
  }

  inr(n: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
    }).format(n || 0);
  }

  setQty(v: number | string): void {
    const n = Number(v) || 1;
    this.qty = Math.min(this.maxQty, Math.max(1, n));
  }

  onQtyInput(ev: Event): void {
    const input = ev.target as HTMLInputElement;
    this.setQty(input.value.replace(/\D/g, ''));
    input.value = String(this.qty);
  }
  goBack(): void {
    this.nav.navigateBack('/home-common');
  }
  async confirm(): Promise<void> {
    this.loading = true;
    try {
      const res = await this.callPurchaseApi(this.qty);
      this.done = {
        qty: this.qty,
        total: this.total,
        remaining: res?.remainingBalance ?? this.balance - this.total,
      };
      this.sheet = false;
    } catch (e: any) {
      this.sheet = false;
      await this.showError(
        e?.message || 'Purchase failed. No amount was deducted.',
      );
    } finally {
      this.loading = false;
      this.cdr.detectChanges();
    }
  }

  /**
   * TODO: replace with your real API call, e.g.
   *   return firstValueFrom(this.http.post<{ remainingBalance: number }>('/api/qr/buy', { quantity: qty }));
   */
  private async callPurchaseApi(
    qty: number,
  ): Promise<{ remainingBalance?: number }> {
    await new Promise((r) => setTimeout(r, 800)); // demo delay
    return { remainingBalance: this.balance - qty * this.pricePerQr };
  }

  private async showError(message: string): Promise<void> {
    const t = await this.toast.create({
      message,
      duration: 3500,
      color: 'danger',
      position: 'top',
    });
    await t.present();
  }
}
