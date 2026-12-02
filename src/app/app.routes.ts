import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'splash',
    pathMatch: 'full',
  },

  {
    path: 'splash',
    loadComponent: () =>
      import('./splash/splash.page').then((m) => m.SplashPage),
  },

  {
    path: 'home',
    loadComponent: () =>
      import('./home/home.page').then((m) => m.HomePage),
  },

  {
    path: 'forgot-password',
    loadComponent: () =>
      import('./forgot-password/forgot-password.page').then(
        (m) => m.ForgotPasswordPage,
      ),
  },

  {
    path: 'mpin',
    loadComponent: () =>
      import('./mpin/mpin.page').then((m) => m.MpinPage),
  },
  {
    path: 'register',
    loadComponent: () => import('./register/register.page').then( m => m.RegisterPage)
  },
  {
    path: 'verify-otp',
    loadComponent: () => import('./verify-otp/verify-otp.page').then( m => m.VerifyOtpPage)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard.page').then( m => m.DashboardPage)
  },
  {
    path: 'home-common',
    loadComponent: () => import('./home-common/home-common.page').then( m => m.HomeCommonPage)
  },
  {
    path: 'profile',
    loadComponent: () => import('./profile/profile.page').then( m => m.ProfilePage)
  },
  {
    path: 'my-qr-codes',
    loadComponent: () => import('./my-qr-codes/my-qr-codes.page').then( m => m.MyQrCodesPage)
  },
  {
    path: 'buy-qr',
    loadComponent: () => import('./buy-qr/buy-qr.page').then( m => m.BuyQrPage)
  },
  {
    path: 'commission-wallet',
    loadComponent: () => import('./commission-wallet/commission-wallet.page').then( m => m.CommissionWalletPage)
  },
  {
    path: 'downline-purchases',
    loadComponent: () => import('./downline-purchases/downline-purchases.page').then( m => m.DownlinePurchasesPage)
  },
  {
    path: 'member-business',
    loadComponent: () => import('./member-business/member-business.page').then( m => m.MemberBusinessPage)
  },
  {
    path: 'qr-delivery',
    loadComponent: () => import('./qr-delivery/qr-delivery.page').then( m => m.QrDeliveryPage)
  },
  {
    path: 'cash-request',
    loadComponent: () => import('./cash-request/cash-request.page').then( m => m.CashRequestPage)
  },
 

];