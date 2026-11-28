
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AlertController } from '@ionic/angular';
import { IonContent, IonIcon } from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  menuOutline,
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
  personCircleOutline,
  helpCircleOutline,
  checkmarkCircleOutline,
  timeOutline,
  trendingUpOutline,
  cardOutline,
  callOutline,
  megaphoneOutline,
  giftOutline,
  starOutline,
  informationCircleOutline,
  chevronBackOutline,
  chevronDownOutline,
  chevronUpOutline,
  addOutline,
  eyeOutline,
  documentTextOutline,
  notificationsOffOutline,
  businessOutline,
  statsChartOutline,
  peopleCircleOutline,
  arrowForwardCircleOutline,
} from 'ionicons/icons';

import { AuthService } from '../services/auth.service';

interface HomeService {
  title: string;
  label: string;
  icon: string;
  route: string;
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
    IonIcon
  ],
})
export class HomeCommonPage {

  // DRAWER
  menuOpen = false;

  // SEARCH
  query = '';

  // BANNER
  activeAd = 0;
  adsPaused = false;

  // USER
  member = {
    name: 'User',
    email: '',
    role: 'member'
  };

  // PAGE CONFIGURATION
  config = {
    badge: 'SURAKSHA SAATHI',

    title: 'Welcome to Suraksha Saathi',

    subtitle: 'Your trusted platform for secure and simple services.',

    searchPlaceholder: 'Search services, wallet, team...',

    quick: {
      icon: 'grid-outline',
      title: 'Your Dashboard',
      text: 'Manage your account, team and transactions.',
      button: 'Track your Dashboard',
      route: ''
    },

    services: [] as HomeService[],

    banners: [
      {
        tag: 'WELCOME',
        title: 'Welcome to Suraksha Saathi',
        text: 'Your trusted platform for secure and simple services.',
        cta: 'Explore services',
        icon: 'shield-checkmark-outline',
        tone: 'blue',
        route: ''
      },
      {
        tag: 'GROW TOGETHER',
        title: 'Build your network',
        text: 'Connect with your team and explore new opportunities.',
        cta: 'View team',
        icon: 'people-outline',
        tone: 'navy',
        route: '/dashboard'
      },
      {
        tag: 'YOUR ACCOUNT',
        title: 'Manage your account',
        text: 'Keep your profile and account details up to date.',
        cta: 'View profile',
        icon: 'person-outline',
        tone: 'sky',
        route: '/profile'
      }
    ] as Advertisement[],

    stats: [
      {
        label: 'Total Members',
        value: '1.2K'
      },
      {
        label: 'Managers',
        value: '48'
      },
      {
        label: 'Pending',
        value: '12'
      }
    ] as HomeStat[]
  };

  // DRAWER ITEMS
  drawerItems = [
    {
      label: 'Home',
      icon: 'home-outline',
      route: '/home-common'
    },
    {
      label: 'Dashboard',
      icon: 'grid-outline',
      route: '/dashboard'
    },
    {
      label: 'My Profile',
      icon: 'person-outline',
      route: '/profile'
    },
    {
      label: 'Settings',
      icon: 'settings-outline',
      route: '/profile'
    }
  ];

  constructor(
    private router: Router,
    private alertController: AlertController,
    private authService: AuthService
  ) {

    // REGISTER ALL ICONS USED BY THIS PAGE
    addIcons({
      menuOutline,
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
      personCircleOutline,
      helpCircleOutline,
      checkmarkCircleOutline,
      timeOutline,
      trendingUpOutline,
      cardOutline,
      callOutline,
      megaphoneOutline,
      giftOutline,
      starOutline,
      informationCircleOutline,
      chevronBackOutline,
      chevronDownOutline,
      chevronUpOutline,
      addOutline,
      eyeOutline,
      documentTextOutline,
      notificationsOffOutline,
      businessOutline,
      statsChartOutline,
      peopleCircleOutline,
      arrowForwardCircleOutline
    });

    this.loadUserDetails();
    this.loadServices();
  }

  // USER INITIALS
  get initials(): string {
    return this.member.name
      .split(' ')
      .filter(Boolean)
      .map(part => part.charAt(0))
      .join('')
      .substring(0, 2)
      .toUpperCase() || 'U';
  }

  // FILTER SERVICES
  get filteredServices(): HomeService[] {
    const searchValue = this.query.trim().toLowerCase();

    if (!searchValue) {
      return this.config.services;
    }

    return this.config.services.filter(item =>
      item.label.toLowerCase().includes(searchValue) ||
      item.title.toLowerCase().includes(searchValue)
    );
  }

  // LOAD USER
  loadUserDetails(): void {
    // Temporary default values.
    // Connect to your actual login response once
    // the AuthService storage format is confirmed.
    this.member = {
      name: 'User',
      email: '',
      role: 'member'
    };
  }

  // LOAD SERVICES
  loadServices(): void {

    const commonServices: HomeService[] = [
      {
        title: 'Dashboard',
        label: 'Dashboard',
        icon: 'home-outline',
        route: '/dashboard',
        featured: true
      },
      {
        title: 'My Profile',
        label: 'My Profile',
        icon: 'person-outline',
        route: '/profile'
      },
      {
        title: 'Change Password',
        label: 'Change Password',
        icon: 'lock-closed-outline',
        route: '/change-password'
      }
    ];

    const adminServices: HomeService[] = [
      {
        title: 'Manage Users',
        label: 'Manage Users',
        icon: 'people-outline',
        route: '/users'
      },
      {
        title: 'Reports',
        label: 'Reports',
        icon: 'receipt-outline',
        route: '/reports'
      },
      {
        title: 'Settings',
        label: 'Settings',
        icon: 'settings-outline',
        route: '/settings'
      }
    ];

    const memberServices: HomeService[] = [
      {
        title: 'Buy QR',
        label: 'Buy QR',
        icon: 'qr-code-outline',
        route: '/buy-qr'
      },
      {
        title: 'My Wallet',
        label: 'My Wallet',
        icon: 'wallet-outline',
        route: '/wallet'
      },
      {
        title: 'Transfer Commission',
        label: 'Transfer Commission',
        icon: 'swap-horizontal-outline',
        route: '/transfer-commission'
      },
      {
        title: 'Transaction History',
        label: 'Transaction History',
        icon: 'receipt-outline',
        route: '/transaction-history'
      },
      {
        title: 'My Team',
        label: 'My Team',
        icon: 'people-outline',
        route: '/team'
      }
    ];

    this.config.services =
      this.member.role === 'admin'
        ? [...commonServices, ...adminServices]
        : [...commonServices, ...memberServices];
  }

  // DRAWER
  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  // NAVIGATION
  go(route: string): void {
    if (!route) return;

    this.closeMenu();

    this.router.navigateByUrl(route).catch(error => {
      console.error('Navigation error:', error);
    });
  }

  // DASHBOARD
  openDashboard(): void {
    this.go('/dashboard');
  }

  // SEARCH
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
      buttons: ['OK']
    });

    await alert.present();
  }

  // BANNER DOT NAVIGATION
  goToAd(index: number): void {
    if (index < 0 || index >= this.config.banners.length) {
      return;
    }

    this.activeAd = index;
  }

  // BANNER SCROLL
  onAdsScroll(): void {
    // Scroll tracking can be added if required.
  }

  pauseAds(): void {
    this.adsPaused = true;
  }

  resumeAds(): void {
    this.adsPaused = false;
  }

  // DRAWER ACTIVE STATE
  isActive(route: string): boolean {
    return this.router.url === route;
  }

  // DRAWER NAVIGATION
  onDrawerNav(route: string): void {
    this.go(route);
  }

  // LOGOUT
  async logout(): Promise<void> {

    this.closeMenu();

    const alert = await this.alertController.create({
      header: 'Confirm Logout',
      message: 'Are you sure you want to logout from Suraksha Saathi?',
      backdropDismiss: false,
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Logout',
          role: 'confirm',
          cssClass: 'danger'
        }
      ]
    });

    await alert.present();

    const { role } = await alert.onDidDismiss();

    if (role !== 'confirm') {
      return;
    }

    this.authService.logout();

    await this.router.navigateByUrl('/home', {
      replaceUrl: true
    });
  }
}
