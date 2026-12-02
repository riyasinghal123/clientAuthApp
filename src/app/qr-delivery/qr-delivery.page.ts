import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonTitle,
  IonContent,
  IonIcon,
  NavController,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  arrowBackOutline,
  cartOutline,
  cubeOutline,
  timeOutline,
} from 'ionicons/icons';

interface DeliveryEntry {
  date: string; // ISO date string
  qty: number;
}

interface QrOrder {
  id: number;
  date: string; // ISO date string
  purchased: number;
  delivered: number;
  unitPrice: number;
  history: DeliveryEntry[];
}

@Component({
  selector: 'app-qr-delivery',
  standalone: true,
  templateUrl: './qr-delivery.page.html',
  styleUrls: ['./qr-delivery.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonTitle,
    IonContent,
    IonIcon,
  ],
})
export class QrDeliveryPage {
  // TODO: replace with data from your API (e.g. in ngOnInit)
  orders: QrOrder[] = [
    {
      id: 43,
      date: '2026-11-30T10:00:00',
      purchased: 1,
      delivered: 0,
      unitPrice: 300,
      history: [],
    },
  ];

  constructor(private nav: NavController) {
    addIcons({ arrowBackOutline, cartOutline, cubeOutline, timeOutline });
  }

  get totalPurchased(): number {
    return this.orders.reduce((s, o) => s + o.purchased, 0);
  }
  get totalDelivered(): number {
    return this.orders.reduce((s, o) => s + o.delivered, 0);
  }
  get totalPending(): number {
    return this.totalPurchased - this.totalDelivered;
  }
  get totalAmount(): number {
    return this.orders.reduce((s, o) => s + o.purchased * o.unitPrice, 0);
  }

  status(o: QrOrder): 'PENDING' | 'PARTIAL' | 'DELIVERED' {
    if (o.delivered <= 0) return 'PENDING';
    return o.delivered >= o.purchased ? 'DELIVERED' : 'PARTIAL';
  }

  progress(o: QrOrder): number {
    return o.purchased ? Math.round((o.delivered / o.purchased) * 100) : 0;
  }

  inr(n: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
    }).format(n || 0);
  }

  trackById(_: number, o: QrOrder): number {
    return o.id;
  }

  goBack(): void {
    this.nav.navigateBack('/home-common');
  }
}