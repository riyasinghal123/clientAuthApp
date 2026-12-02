import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { Router } from '@angular/router';

import { AlertController, IonContent, IonIcon } from '@ionic/angular';

import {
  arrowBackOutline,
  settingsOutline,
  qrCodeOutline,
  cartOutline,
  cubeOutline,
  cashOutline,
  swapHorizontalOutline,
  receiptOutline,
  statsChartOutline,
  logOutOutline,
  chevronForward,
  speedometerOutline,
} from 'ionicons/icons';
import { AuthService } from '../services/auth.service';
import { confirmAndLogout } from '../shared/app-menu';
import { BottomNavComponent } from '../shared/bottom-nav/bottom-nav.component';

interface ProfileMenuItem {
  label: string;
  subtitle?: string;
  icon: string;
  route?: string;
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, IonContent, IonIcon, BottomNavComponent],
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
})
export class ProfilePage implements OnInit {
  constructor(
    private locationService: Location,
    private router: Router,
    private authService: AuthService,
    private alertCtrl: AlertController,
  ) {}

  icons = {
    back: arrowBackOutline,
    settings: settingsOutline,
    chevron: chevronForward,
    logout: logOutOutline,
  };

  email = '';
  role = 'Member';
  memberId: string | null = null;

  ngOnInit(): void {
    const session = this.authService.getUserSession();
    this.email = session.username ?? 'member@jantaglobal.com';
    this.role = session.role ?? 'Member';
    this.memberId = session.memberId;
  }

  private get nameParts(): string[] {
    const local = (this.email || '').split('@')[0];
    return local.split(/[._\-+\d]+/).filter(Boolean);
  }

  get initials(): string {
    const p = this.nameParts;
    if (!p.length) return 'M';
    const letters = p.length > 1 ? p[0][0] + p[1][0] : p[0][0];
    return letters.toUpperCase();
  }

  get displayName(): string {
    return (
      this.nameParts
        .map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase())
        .join(' ') || this.email
    );
  }

  groups: ProfileMenuItem[][] = [
    [
      {
        label: 'Dashboard',
        subtitle: 'Wallet, team & transactions',
        icon: speedometerOutline,
        route: '/dashboard',
      },
      {
        label: 'My QR Codes',
        subtitle: 'View & manage active QRs',
        icon: qrCodeOutline,
        route: '/my-qr-codes',
      },
      {
        label: 'Buy QR Codes',
        subtitle: 'Order QRs via wallet balance',
        icon: cartOutline,
        route: '/buy-qr',
      },
    ],
    [
      {
        label: 'Commission to Wallet',
        subtitle: 'Transfer earned commission',
        icon: swapHorizontalOutline,
        route: '/commission-wallet',
      },
      {
        label: 'Cash Request',
        subtitle: 'Request wallet payout',
        icon: cashOutline,
        route: '/cash-request',
      },
      {
        label: 'QR Delivery Status',
        subtitle: 'Track order fulfillment',
        icon: cubeOutline,
        route: '/qr-delivery',
      },
    ],
    [
      {
        label: 'Downline Purchases',
        subtitle: 'Direct member QR buy history',
        icon: receiptOutline,
        route: '/downline-purchases',
      },
      {
        label: 'Team Business',
        subtitle: 'Search downline business',
        icon: statsChartOutline,
        route: '/member-business',
      },
    ],
  ];

  onMenuTap(item: ProfileMenuItem): void {
    if (item.route) {
      void this.router.navigateByUrl(item.route);
    }
  }

  goBack(): void {
    if (window.history.length > 1) {
      this.locationService.back();
    } else {
      void this.router.navigateByUrl('/home-common', {
        replaceUrl: true,
      });
    }
  }

  openSettings(): void {
    void this.router.navigateByUrl('/dashboard');
  }

  editProfile(): void {
    void this.router.navigateByUrl('/dashboard');
  }

  async logout(): Promise<void> {
    await confirmAndLogout(this.alertCtrl, this.authService, this.router);
  }
}
