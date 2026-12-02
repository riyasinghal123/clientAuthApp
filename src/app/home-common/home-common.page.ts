import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AlertController, IonContent, IonIcon } from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  appsOutline,
  closeOutline,
  ribbonOutline,
  speedometerOutline,
  searchOutline,
  gridOutline,
  homeOutline,
  personOutline,
  settingsOutline,
  qrCodeOutline,
  walletOutline,
  swapHorizontalOutline,
  receiptOutline,
  lockClosedOutline,
  peopleOutline,
  shieldCheckmarkOutline,
  arrowForward,
  logOutOutline,
  chevronForwardOutline,
  notificationsOutline,
  cartOutline,
  cashOutline,
  downloadOutline,
  statsChartOutline,
  cubeOutline,
} from 'ionicons/icons';

import { AuthService } from '../services/auth.service';
import { APP_MENU_ITEMS, MenuItem, confirmAndLogout } from '../shared/app-menu';
import { BottomNavComponent } from '../shared/bottom-nav/bottom-nav.component';

interface HomeService {
  title: string;
  label: string;
  icon: string;
  route: string;
  tone?: string;
  featured?: boolean;
}

interface Advertisement {
  tag: string;
  title: string;
  text: string;
  cta: string;
  icon: string;
  tone: string;
  route: string;
}

interface HomeStat {
  label: string;
  value: string;
}

@Component({
  selector: 'app-home-common',
  templateUrl: './home-common.page.html',
  styleUrls: ['./home-common.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonIcon,
    BottomNavComponent,
  ],
})
export class HomeCommonPage {
  menuOpen = false;
  activeSection = 'Home';
  query = '';
  activeAd = 0;
  adsPaused = false;

  member = {
    name: 'Member',
    email: '',
    role: 'Member',
  };

  config = {
    badge: 'SURAKSHA SAATHI',
    title: 'Welcome back',
    subtitle: 'Manage QR codes, wallet payouts & downline business in one tap.',
    searchPlaceholder: 'Search QR, wallet, business...',
    quick: {
      icon: 'speedometer-outline',
      title: 'Live Wallet & Team Overview',
      text: 'Check balance, direct team & recent transactions.',
      button: 'Open Dashboard',
      route: '/dashboard',
    },
    services: [] as HomeService[],
    banners: [
      {
        tag: 'QR SERVICES',
        title: 'Buy & Manage QR Codes',
        text: 'Order new QR codes instantly from your wallet balance.',
        cta: 'Buy QR now',
        icon: 'qr-code-outline',
        tone: 'blue',
        route: '/buy-qr',
      },
      {
        tag: 'GROW TOGETHER',
        title: 'Track Your Team Business',
        text: 'View direct & indirect members and downline purchases.',
        cta: 'View team',
        icon: 'people-outline',
        tone: 'navy',
        route: '/member-business',
      },
      {
        tag: 'WALLET PAYOUT',
        title: 'Transfer Commission',
        text: 'Move earned commissions straight to your main wallet.',
        cta: 'Transfer now',
        icon: 'wallet-outline',
        tone: 'sky',
        route: '/commission-wallet',
      },
    ] as Advertisement[],
    stats: [
      { label: 'Services', value: '8+' },
      { label: 'QR Rate', value: '₹300' },
      { label: 'Support', value: '24×7' },
    ] as HomeStat[],
  };

  drawerItems: MenuItem[] = APP_MENU_ITEMS;

  constructor(
    private router: Router,
    private alertController: AlertController,
    private authService: AuthService,
  ) {
    addIcons({
      appsOutline,
      closeOutline,
      ribbonOutline,
      speedometerOutline,
      searchOutline,
      gridOutline,
      homeOutline,
      personOutline,
      settingsOutline,
      qrCodeOutline,
      walletOutline,
      swapHorizontalOutline,
      receiptOutline,
      lockClosedOutline,
      peopleOutline,
      shieldCheckmarkOutline,
      arrowForward,
      logOutOutline,
      chevronForwardOutline,
      notificationsOutline,
      cartOutline,
      cashOutline,
      downloadOutline,
      statsChartOutline,
      cubeOutline,
    });

    this.loadUserDetails();
    this.loadServices();
  }

  get initials(): string {
    return (
      this.member.name
        .split(' ')
        .filter(Boolean)
        .map((part) => part.charAt(0))
        .join('')
        .substring(0, 2)
        .toUpperCase() || 'M'
    );
  }

  get filteredServices(): HomeService[] {
    const searchValue = this.query.trim().toLowerCase();
    if (!searchValue) {
      return this.config.services;
    }

    return this.config.services.filter(
      (item) =>
        item.label.toLowerCase().includes(searchValue) ||
        item.title.toLowerCase().includes(searchValue),
    );
  }

  loadUserDetails(): void {
    const session = this.authService.getUserSession();
    const email = session.username ?? '';
    const nameFromEmail = email
      ? email
          .split('@')[0]
          .split(/[._\-+\d]+/)
          .filter(Boolean)
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
          .join(' ')
      : '';

    this.member = {
      name: nameFromEmail || 'Member',
      email,
      role: session.role ?? 'Member',
    };
  }

  loadServices(): void {
    const commonServices: HomeService[] = [
      {
        title: 'Dashboard',
        label: 'Dashboard',
        icon: 'speedometer-outline',
        route: '/dashboard',
        tone: 'blue',
        featured: true,
      },
      {
        title: 'My QR',
        label: 'My QR',
        icon: 'qr-code-outline',
        route: '/my-qr-codes',
        tone: 'indigo',
      },
      {
        title: 'Buy QR',
        label: 'Buy QR',
        icon: 'cart-outline',
        route: '/buy-qr',
        tone: 'amber',
      },
      {
        title: 'My Profile',
        label: 'Profile',
        icon: 'person-outline',
        route: '/profile',
        tone: 'slate',
      },
    ];

    const memberServices: HomeService[] = [
      {
        title: 'Transfer Commission to Main Wallet',
        label: 'Commission',
        icon: 'swap-horizontal-outline',
        route: '/commission-wallet',
        tone: 'green',
      },
      {
        title: 'Downline QR Buy History',
        label: 'Downline QR',
        icon: 'receipt-outline',
        route: '/downline-purchases',
        tone: 'purple',
      },
      {
        title: 'Team Business',
        label: 'Business',
        icon: 'stats-chart-outline',
        route: '/member-business',
        tone: 'blue',
      },
      {
        title: 'QR Delivery Status',
        label: 'Delivery',
        icon: 'cube-outline',
        route: '/qr-delivery',
        tone: 'teal',
      },
      {
        title: 'Cash Request',
        label: 'Cash Request',
        icon: 'cash-outline',
        route: '/cash-request',
        tone: 'amber',
      },
    ];

    this.config.services = [...commonServices, ...memberServices];
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  go(route?: string): void {
    if (!route) return;
    this.closeMenu();
    this.router.navigateByUrl(route).catch((error) => {
      console.error('Navigation error:', error);
    });
  }

  openDashboard(): void {
    this.go('/dashboard');
  }

  search(): void {
    if (!this.query.trim()) return;
    const found = this.filteredServices[0];
    if (found) {
      this.go(found.route);
    } else {
      this.showSearchMessage();
    }
  }

  async showSearchMessage(): Promise<void> {
    const alert = await this.alertController.create({
      header: 'No Service Found',
      message: `No service found for "${this.query}". Please try another keyword.`,
      buttons: ['OK'],
    });
    await alert.present();
  }

  goToAd(index: number): void {
    if (index < 0 || index >= this.config.banners.length) return;
    this.activeAd = index;
  }

  onAdsScroll(): void {}

  pauseAds(): void {
    this.adsPaused = true;
  }

  resumeAds(): void {
    this.adsPaused = false;
  }

  isActive(route?: string): boolean {
    return !!route && this.router.url === route;
  }

  onDrawerNav(item: MenuItem): void {
    this.activeSection = item.label;
    this.closeMenu();
    if (item.route) {
      this.go(item.route);
    }
  }

  async logout(): Promise<void> {
    this.closeMenu();
    await confirmAndLogout(this.alertController, this.authService, this.router);
  }
}
