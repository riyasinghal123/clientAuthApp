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
  gitNetworkOutline,
  searchOutline,
  desktopOutline,
  shieldCheckmarkOutline,
} from 'ionicons/icons';

interface BusinessResult {
  memberId: string;
  name: string;
  from: string;
  to: string;
  totalBusiness: number;
  qrPurchased: number;
}

@Component({
  selector: 'app-member-business',
  standalone: true,
  templateUrl: './member-business.page.html',
  styleUrls: ['./member-business.page.scss'],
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
export class MemberBusinessPage {
  memberId = '';
  fromDate = '';
  toDate = '';

  loading = false;
  notFound = false;
  result: BusinessResult | null = null;
  errors: { memberId?: string; dates?: string } = {};

  constructor(
    private nav: NavController,
    private toast: ToastController,
    private cdr: ChangeDetectorRef,
  ) {
    addIcons({
      arrowBackOutline,
      gitNetworkOutline,
      searchOutline,
      desktopOutline,
      shieldCheckmarkOutline,
    });

    // default range: same day last month -> today
    const today = new Date();
    const from = new Date(today);
    from.setMonth(from.getMonth() - 1);
    this.toDate = this.toIso(today);
    this.fromDate = this.toIso(from);
  }

  private toIso(d: Date): string {
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${m}-${day}`;
  }

  onIdInput(ev: Event): void {
    const input = ev.target as HTMLInputElement;
    this.memberId = input.value.replace(/\D/g, '');
    input.value = this.memberId;
    if (this.errors.memberId) this.errors.memberId = undefined;
  }

  initials(name: string): string {
    return name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  }

  inr(n: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
    }).format(n || 0);
  }

  private validate(): boolean {
    this.errors = {};
    if (!this.memberId) this.errors.memberId = 'Please enter a Member ID.';
    if (!this.fromDate || !this.toDate) this.errors.dates = 'Please select both dates.';
    else if (this.fromDate > this.toDate) this.errors.dates = 'From Date cannot be after To Date.';
    return !this.errors.memberId && !this.errors.dates;
  }

  async display(): Promise<void> {
    if (!this.validate()) return;

    this.loading = true;
    this.notFound = false;
    this.result = null;
    try {
      const res = await this.callBusinessApi(this.memberId, this.fromDate, this.toDate);
      if (res) this.result = res;
      else this.notFound = true;
    } catch (e: any) {
      await this.showError(e?.message || 'Could not load business details. Please try again.');
    } finally {
      this.loading = false;
      this.cdr.detectChanges();
    }
  }

  /**
   * TODO: replace with your real API call, e.g.
   *   return firstValueFrom(this.http.get<BusinessResult | null>('/api/downline/business', {
   *     params: { memberId, from, to },
   *   }));
   * Return null when the member is not in the user's downline.
   */
  private async callBusinessApi(memberId: string, from: string, to: string): Promise<BusinessResult | null> {
    await new Promise((r) => setTimeout(r, 800)); // demo delay
    return { memberId, name: 'ARPIT BANSAL', from, to, totalBusiness: 300, qrPurchased: 1 };
  }

  goBack(): void {
    this.nav.navigateBack('/home-common');
  }

  private async showError(message: string): Promise<void> {
    const t = await this.toast.create({ message, duration: 3500, color: 'danger', position: 'top' });
    await t.present();
  }
}