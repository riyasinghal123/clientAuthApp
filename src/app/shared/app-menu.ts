import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import {
  arrowBackOutline,
  cartOutline,
  cashOutline,
  closeOutline,
  downloadOutline,
  homeOutline,
  logOutOutline,
  menuOutline,
  qrCodeOutline,
  receiptOutline,
  settingsOutline,
  statsChartOutline,
  swapHorizontalOutline,
} from 'ionicons/icons';
import { AuthService } from '../services/auth.service';

export interface MenuItem {
  label: string;
  icon: string;
  route?: string;
}

export const APP_MENU_ITEMS: MenuItem[] = [
  { label: 'Home', icon: 'home-outline', route: '/home-common' },
  { label: 'Dashboard', icon: 'home-outline', route: '/dashboard' },
  { label: 'My QR', icon: 'qr-code-outline', route: '/my-qr-codes' },
  { label: 'Buy QR', icon: 'cart-outline', route: '/buy-qr' },
  {
    label: 'Transfer Commission to Main Wallet',
    icon: 'swap-horizontal-outline',
    route: '/commission-wallet',
  },
  {
    label: 'Downline QR Buy History',
    icon: 'receipt-outline',
    route: '/downline-purchases',
  },
  {
    label: 'Team Business',
    icon: 'stats-chart-outline',
    route: '/member-business',
  },
  { label: 'Received QR', icon: 'download-outline', route: '/qr-delivery' },
  { label: 'Cash Request', icon: 'cash-outline', route: '/cash-request' },
  { label: 'Change Password', icon: 'settings-outline' },
];

export const MENU_ICONS = {
  menuOutline,
  closeOutline,
  arrowBackOutline,
  homeOutline,
  qrCodeOutline,
  cartOutline,
  swapHorizontalOutline,
  receiptOutline,
  statsChartOutline,
  downloadOutline,
  cashOutline,
  settingsOutline,
  logOutOutline,
};

export async function confirmAndLogout(
  alertCtrl: AlertController,
  authService: AuthService,
  router: Router,
): Promise<void> {
  const alert = await alertCtrl.create({
    header: 'Confirm Logout',
    message: 'Are you sure you want to logout from Janta Global Group?',
    backdropDismiss: false,
    buttons: [
      { text: 'Cancel', role: 'cancel' },
      { text: 'Logout', role: 'confirm', cssClass: 'danger' },
    ],
  });

  await alert.present();
  const { role } = await alert.onDidDismiss();
  if (role !== 'confirm') {
    return;
  }

  authService.logout();
  await router.navigateByUrl('/home', { replaceUrl: true });
}
