import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonTitle,
  IonContent,
  IonIcon,
  IonSpinner,
  NavController,
  ToastController,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  arrowBackOutline,
  cashOutline,
  sendOutline,
  checkmarkCircle,
  walletOutline,
} from 'ionicons/icons';

interface CashRequest {
  id: number;
  date: string; // ISO date string
  amount: number;
  remarks: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  adminRemarks?: string;
  processedDate?: string; // ISO date string
}

@Component({
  selector: 'app-cash-request',
  standalone: true,
  templateUrl: './cash-request.page.html',
  styleUrls: ['./cash-request.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonTitle,
    IonContent,
    IonIcon,
    IonSpinner,
  ],
})
export class CashRequestPage {
  walletBalance = 700;       // TODO: load from your wallet API
  quickAmounts = [100, 500];

  amount = '';
  remarks = '';
  error = '';
  loading = false;
  justSubmitted = false;

  // TODO: load from your API
  history: CashRequest[] = [];

  constructor(
    private nav: NavController,
    private toast: ToastController,
    private cdr: ChangeDetectorRef,
  ) {
    addIcons({ arrowBackOutline, cashOutline, sendOutline, checkmarkCircle, walletOutline });
  }

  inr(n: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
    }).format(n || 0);
  }

  trackById(_: number, r: CashRequest): number {
    return r.id;
  }

  onAmountInput(ev: Event): void {
    const input = ev.target as HTMLInputElement;
    // digits plus a single decimal point, max 2 decimals
    let v = input.value.replace(/[^\d.]/g, '');
    const parts = v.split('.');
    if (parts.length > 2) v = parts[0] + '.' + parts.slice(1).join('');
    if (parts[1]?.length > 2) v = parts[0] + '.' + parts[1].slice(0, 2);
    this.amount = v;
    input.value = v;
    this.error = '';
    this.justSubmitted = false;
  }

  setAmount(n: number): void {
    this.amount = String(n);
    this.error = '';
    this.justSubmitted = false;
  }

  private validate(): boolean {
    const n = Number(this.amount);
    if (!this.amount || !n || n <= 0) {
      this.error = 'Please enter an amount greater than 0.';
    } else if (n > this.walletBalance) {
      this.error = `Amount cannot be more than your wallet balance (${this.inr(this.walletBalance)}).`;
    } else {
      this.error = '';
    }
    return !this.error;
  }

  async submit(): Promise<void> {
    if (!this.validate()) return;

    this.loading = true;
    try {
      const created = await this.callSubmitApi(Number(this.amount), this.remarks.trim());
      this.history = [created, ...this.history];
      this.amount = '';
      this.remarks = '';
      this.justSubmitted = true;
    } catch (e: any) {
      await this.showError(e?.message || 'Could not submit the request. Please try again.');
    } finally {
      this.loading = false;
      this.cdr.detectChanges();
    }
  }

  /**
   * TODO: replace with your real API call, e.g.
   *   return firstValueFrom(this.http.post<CashRequest>('/api/cash-request', { amount, remarks }));
   */
  private async callSubmitApi(amount: number, remarks: string): Promise<CashRequest> {
    await new Promise((r) => setTimeout(r, 800)); // demo delay
    return {
      id: Date.now() % 100000,
      date: new Date().toISOString(),
      amount,
      remarks,
      status: 'PENDING',
    };
  }

  goBack(): void {
    this.nav.navigateBack('/home-common');
  }

  private async showError(message: string): Promise<void> {
    const t = await this.toast.create({ message, duration: 3500, color: 'danger', position: 'top' });
    await t.present();
  }
}