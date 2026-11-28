
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent,
  IonIcon,
  AlertController
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import { Router } from '@angular/router';

import { AuthService } from '../services/auth.service';

import {
  homeOutline,
  qrCodeOutline,
  swapHorizontalOutline,
  receiptOutline,
  settingsOutline,
  logOutOutline,
  menuOutline,
  notificationsOutline,
  walletOutline,
  trendingUpOutline,
  peopleOutline,
  cashOutline,
  gitNetworkOutline,
  personAddOutline,
  timeOutline,
  arrowDownOutline,
  arrowForwardOutline,
  personOutline,
} from 'ionicons/icons';

interface Member {
  id: number;
  name: string;
  father: string;
  phone: string;
  level: number;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonIcon
  ],
})
export class DashboardPage {

  menuOpen = false;
  activeSection = 'Dashboard';
  hasNotifications = true;

  // Sidebar menu
  menu = [
    { label: 'Home', icon: 'home-outline', route: '/home-common' },
    { label: 'Dashboard', icon: 'home-outline' },
    { label: 'Buy QR', icon: 'qr-code-outline' },
    { label: 'Transfer Commission', icon: 'swap-horizontal-outline' },
    { label: 'Downline QR Buy History', icon: 'receipt-outline' },
    { label: 'Change Password', icon: 'settings-outline' },
  ];

  // Member information
  member = {
    email: 'bansalsunnyp@gmail.com',
    firstName: 'Sunny',
    lastName: 'Bansal',
  };

  // Wallet information
  wallet = {
    available: 1135,
    commission: 135,
    credits: 1000,
    debits: 0,
    directTeam: 226,
    indirectTeam: 1601,
    personalTxnCount: 1,
  };

  // Team information
  team: {
    direct: Member[];
    indirect: Member[];
  } = {
    direct: [
      {
        id: 10002,
        name: 'First Last',
        father: 'Father',
        phone: '1234567890',
        level: 1,
      },
    ],

    indirect: [
      {
        id: 10003,
        name: 'Gurbachan Lal',
        father: 'Rajeev',
        phone: '7894561230',
        level: 2,
      },
      {
        id: 10004,
        name: 'Jitendar Kumar',
        father: 'Father',
        phone: '1234567890',
        level: 3,
      },
    ],
  };

  // Wallet transactions
  walletTxns = [
    {
      member: 'Sunny Bansal',
      memberId: 10001,
      remarks: 'Credit from Head Office',
      date: '26-10-2026 01:53 PM',
      amount: 1000,
    },
  ];

  // Commission transactions
  commissionTxns = [
    { percent: 3, amount: 9, date: '27-10-2026 07:28 AM' },
    { percent: 5, amount: 15, date: '27-10-2026 07:28 AM' },
    { percent: 7, amount: 21, date: '27-10-2026 07:28 AM' },
    { percent: 30, amount: 90, date: '27-10-2026 07:28 AM' },
  ];

  constructor(
    private router: Router,
    private alertController: AlertController,
    private authService: AuthService
  ) {

    addIcons({
      homeOutline,
      qrCodeOutline,
      swapHorizontalOutline,
      receiptOutline,
      settingsOutline,
      logOutOutline,
      menuOutline,
      notificationsOutline,
      walletOutline,
      trendingUpOutline,
      peopleOutline,
      cashOutline,
      gitNetworkOutline,
      personAddOutline,
      timeOutline,
      arrowDownOutline,
      arrowForwardOutline,
      personOutline,
    });

  }

  // Profile initials
  get initials(): string {
    return (
      (
        (this.member.firstName?.[0] ?? '') +
        (this.member.lastName?.[0] ?? '')
      ).toUpperCase() || 'M'
    );
  }

  // Menu navigation
  setSection(section: string, route?: string): void {

    this.activeSection = section;
    this.menuOpen = false;

    if (route) {
      this.router.navigateByUrl(route);
    }
  }

  // Toggle menu
  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  // Close menu
  closeMenu(): void {
    this.menuOpen = false;
  }

  // Logout
  async logout(): Promise<void> {

    this.menuOpen = false;

    const alert = await this.alertController.create({

      header: 'Confirm Logout',

      message: 'Are you sure you want to logout from Janta Global Group?',

      backdropDismiss: false,

      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Logout',
          role: 'confirm',
          cssClass: 'danger',
        },
      ],

    });

    await alert.present();

    const { role } = await alert.onDidDismiss();

    if (role !== 'confirm') {
      return;
    }

    // Clear login session
    this.authService.logout();

    // Navigate to login
    await this.router.navigateByUrl('/home', {
      replaceUrl: true,
    });

  }

}
