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
  arrowBackOutline,
  walletOutline,
  swapHorizontalOutline,
  informationCircleOutline,
  warningOutline,
  checkmarkCircle,
} from 'ionicons/icons';

interface TransferResult {
  gross: number;
  net: number;
}

@Component({
  selector: 'app-commission-wallet',
  standalone: true,
  templateUrl: './commission-wallet.page.html',
  styleUrls: ['./commission-wallet.page.scss'],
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
  ],
})
export class CommissionWalletPage {
  deductionRate = 5; // percent
  minNet = 100;      // minimum net amount in rupees
  available = 0;     // TODO: load the real available commission from your API

  sheet = false;
  loading = false;
  done: TransferResult | null = null;

  constructor(
    private nav: NavController,
    private toast: ToastController,
    private cdr: ChangeDetectorRef,
  ) {
    addIcons({
      arrowBackOutline,
      walletOutline,
      swapHorizontalOutline,
      informationCircleOutline,
      warningOutline,
      checkmarkCircle,
    });
  }

  get deduction(): number {
    return this.round(this.available * (this.deductionRate / 100));
  }

  get net(): number {
    return this.round(this.available - this.deduction);
  }

  get canTransfer(): boolean {
    return this.net >= this.minNet;
  }

  private round(n: number): number {
    return Math.round((n + Number.EPSILON) * 100) / 100;
  }

  inr(n: number, decimals = 2): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(n || 0);
  }

  goBack(): void {
    this.nav.navigateBack('/home-common');
  }

  async confirm(): Promise<void> {
    this.loading = true;
    try {
      await this.callTransferApi();
      this.done = { gross: this.available, net: this.net };
      this.available = 0;
      this.sheet = false;
    } catch (e: any) {
      this.sheet = false;
      await this.showError(e?.message || 'Transfer failed. Please try again.');
    } finally {
      this.loading = false;
      this.cdr.detectChanges();
    }
  }

  /**
   * TODO: replace with your real API call, e.g.
   *   await firstValueFrom(this.http.post('/api/commission/transfer', {}));
   * Throw an Error (or let the HTTP call fail) to show the error toast.
   */
  private async callTransferApi(): Promise<void> {
    await new Promise((r) => setTimeout(r, 800)); // demo delay
  }

  private async showError(message: string): Promise<void> {
    const t = await this.toast.create({ message, duration: 3500, color: 'danger', position: 'top' });
    await t.present();
  }
}