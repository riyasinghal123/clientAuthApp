import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonTitle,
  IonContent,
  IonIcon,
  IonModal,
  NavController,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  arrowBackOutline,
  qrCodeOutline,
  cartOutline,
  searchOutline,
  closeCircle,
  cubeOutline,
  timeOutline,
  eyeOutline,
} from 'ionicons/icons';

export interface Purchase {
  id: number;
  member: string;
  memberId: number;
  introducerId: number;
  purchased: number;
  delivered: number;
  amount: number;
  date: string; // ISO date string
  status: 'SUCCESS' | 'PENDING' | 'FAILED';
}

@Component({
  selector: 'app-downline-purchases',
  standalone: true,
  templateUrl: './downline-purchases.page.html',
  styleUrls: ['./downline-purchases.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonTitle,
    IonContent,
    IonIcon,
    IonModal,
  ],
})
export class DownlinePurchasesPage {
  query = '';
  selected: Purchase | null = null;

  // TODO: replace with data from your API (e.g. in ngOnInit)
  purchases: Purchase[] = [
    {
      id: 40,
      member: 'ARPIT BANSAL',
      memberId: 5,
      introducerId: 3,
      purchased: 1,
      delivered: 0,
      amount: 300,
      date: '2026-11-27T08:45:00',
      status: 'SUCCESS',
    },
  ];

  constructor(private nav: NavController) {
    addIcons({
      arrowBackOutline,
      qrCodeOutline,
      cartOutline,
      searchOutline,
      closeCircle,
      cubeOutline,
      timeOutline,
      eyeOutline,
    });
  }

  get filtered(): Purchase[] {
    const q = this.query.trim().toLowerCase();
    if (!q) return this.purchases;
    return this.purchases.filter(
      (p) =>
        p.member.toLowerCase().includes(q) ||
        String(p.id).includes(q) ||
        String(p.memberId).includes(q),
    );
  }

  get totalPurchased(): number {
    return this.purchases.reduce((s, p) => s + p.purchased, 0);
  }
  get totalDelivered(): number {
    return this.purchases.reduce((s, p) => s + p.delivered, 0);
  }
  get totalPending(): number {
    return this.totalPurchased - this.totalDelivered;
  }
  get totalAmount(): number {
    return this.purchases.reduce((s, p) => s + p.amount, 0);
  }

  progress(p: Purchase): number {
    return p.purchased ? Math.round((p.delivered / p.purchased) * 100) : 0;
  }

  initials(name: string): string {
    return name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase();
  }

  inr(n: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
    }).format(n || 0);
  }

  trackById(_: number, p: Purchase): number {
    return p.id;
  }

  onSearch(ev: Event): void {
    this.query = (ev.target as HTMLInputElement).value;
  }

  clearSearch(): void {
    this.query = '';
  }

  open(p: Purchase): void {
    this.selected = p; // or navigate to a full details page instead
  }

  goBack(): void {
    this.nav.navigateBack('/home-common');
  }
}