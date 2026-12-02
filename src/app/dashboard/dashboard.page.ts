import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent,
  IonIcon,
  AlertController,
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import { Router } from '@angular/router';

import { AuthService } from '../services/auth.service';
import { APP_MENU_ITEMS, MenuItem, confirmAndLogout } from '../shared/app-menu';
import { BottomNavComponent } from '../shared/bottom-nav/bottom-nav.component';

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
  cartOutline,
  statsChartOutline,
  downloadOutline,
  arrowBackOutline,
} from 'ionicons/icons';

interface Member {
  id: number;
  name: string;
  father: string;
  phone: string;
  email: string;
  level: number;
}

interface WalletTransaction {
  member: string;
  memberId: number | string;
  remarks: string;
  type: string;
  date: string;
  amount: number;
}

interface CommissionTransaction {
  percent: number;
  amount: number;
  date: string;
  level: number | null;
  name: string;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [CommonModule, IonContent, IonIcon, BottomNavComponent],
})
export class DashboardPage implements OnInit {
  menuOpen = false;
  activeSection = 'Dashboard';
  teamTab: 'direct' | 'indirect' = 'direct';
  hasNotifications = true;
  isLoading = false;
  errorMessage = '';

  menu: MenuItem[] = APP_MENU_ITEMS;

  member = {
    email: '',
    firstName: '',
    lastName: '',
    role: 'Member',
  };

  wallet = {
    available: 0,
    commission: 0,
    credits: 0,
    debits: 0,
    directTeam: 0,
    indirectTeam: 0,
    directTeamWallet: 0,
    indirectTeamWallet: 0,
    totalWallet: 0,
    personalTxnCount: 0,
  };

  team: {
    direct: Member[];
    indirect: Member[];
  } = {
    direct: [],
    indirect: [],
  };

  walletTxns: WalletTransaction[] = [];
  commissionTxns: CommissionTransaction[] = [];

  constructor(
    private router: Router,
    private alertController: AlertController,
    private authService: AuthService,
    private cdr: ChangeDetectorRef,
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
      cartOutline,
      statsChartOutline,
      downloadOutline,
      arrowBackOutline,
    });
  }

  ngOnInit(): void {
    this.loadSessionDetails();
    this.fetchDirectIndirectMembers();
  }

  private loadSessionDetails(): void {
    const session = this.authService.getUserSession();
    this.member = {
      email: session.username ?? '',
      firstName: '',
      lastName: '',
      role: session.role ?? 'Member',
    };
  }

  private fetchDirectIndirectMembers(): void {
    const memberId = this.authService.getMemberId();
    if (!memberId) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.getDirectIndirectMembers(memberId).subscribe({
      next: (response: any) => {
        this.isLoading = false;
        this.applyDashboardResponse(response, memberId);
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        console.error('JGGGetDirectIndirectMembers error:', err);
        this.isLoading = false;
        this.errorMessage = 'Unable to load dashboard data.';
        this.cdr.detectChanges();
      },
    });
  }

  private applyDashboardResponse(response: any, currentMemberId: string): void {
    if (!response) {
      return;
    }

    const directList = Array.isArray(response.directMembers)
      ? response.directMembers
      : [];
    const indirectList = Array.isArray(response.indirectMembers)
      ? response.indirectMembers
      : [];
    const walletTxnList = Array.isArray(response.walletTransactions)
      ? response.walletTransactions
      : [];
    const commissionTxnList = Array.isArray(response.commissionTransactions)
      ? response.commissionTransactions
      : [];

    this.team = {
      direct: directList.map((m: any) => this.mapMember(m, 1)),
      indirect: indirectList.map((m: any) => this.mapMember(m, 2)),
    };

    const summary = response.walletSummary ?? {};
    const txnSummary = response.transactionSummary ?? {};
    const commissionSummary =
      response.commisionTransaction ?? response.commissionTransaction ?? {};

    this.wallet = {
      available: Number(summary.ownWalletAmount ?? 0),
      commission: Number(
        commissionSummary.totalCommision ?? commissionSummary.totalCommission ?? 0,
      ),
      credits: Number(txnSummary.totalCredit ?? 0),
      debits: Number(txnSummary.totalDebit ?? 0),
      directTeam: Number(summary.totalDirectMembers ?? this.team.direct.length),
      indirectTeam: Number(
        summary.totalIndirectMembers ?? this.team.indirect.length,
      ),
      directTeamWallet: Number(summary.directMembersWalletAmount ?? 0),
      indirectTeamWallet: Number(summary.indirectMembersWalletAmount ?? 0),
      totalWallet: Number(summary.totalWalletAmount ?? 0),
      personalTxnCount: Number(
        txnSummary.totalTransactions ?? walletTxnList.length,
      ),
    };

    this.walletTxns = walletTxnList.slice(0, 10).map((t: any) => ({
      member: `${t.firstName ?? ''} ${t.lastName ?? ''}`.trim() || 'Member',
      memberId: t.memberId ?? t.customerID ?? '',
      remarks: t.remarks ?? '',
      type: t.transactionType ?? 'Credit',
      date: t.transactionDate ?? '',
      amount: Number(t.amount ?? 0),
    }));

    const ownTxn = walletTxnList.find(
      (t: any) => String(t.memberId ?? '') === String(currentMemberId),
    );
    if (ownTxn && (ownTxn.firstName || ownTxn.lastName)) {
      this.member = {
        ...this.member,
        firstName: ownTxn.firstName ?? '',
        lastName: ownTxn.lastName ?? '',
      };
    }

    this.commissionTxns = commissionTxnList.slice(0, 10).map((c: any) => ({
      percent: Number(
        c.commissionPercent ?? c.commissionPercentage ?? c.percent ?? 0,
      ),
      amount: Number(c.commissionAmount ?? c.amount ?? 0),
      date: c.transactionDate ?? c.date ?? '',
      level: c.memberLevel ?? c.level ?? null,
      name:
        c.memberName ??
        c.name ??
        (`${c.firstName ?? ''} ${c.lastName ?? ''}`.trim() || ''),
    }));
  }

  private mapMember(m: any, defaultLevel: number): Member {
    return {
      id: Number(m.customerID ?? m.memberId ?? m.id ?? 0),
      name: `${m.firstName ?? ''} ${m.lastName ?? ''}`.trim() || 'Member',
      father: m.fatherName ?? '',
      phone: m.phoneNumber ?? '',
      email: m.emailID ?? '',
      level: Number(m.memberLevel ?? defaultLevel),
    };
  }

  get initials(): string {
    const nameInitials = (
      (this.member.firstName?.[0] ?? '') +
      (this.member.lastName?.[0] ?? '')
    ).toUpperCase();

    if (nameInitials) {
      return nameInitials;
    }

    return (this.member.email?.[0] ?? 'M').toUpperCase();
  }

  goBack(): void {
    this.router.navigateByUrl('/home-common');
  }

  goTo(route: string): void {
    this.router.navigateByUrl(route);
  }

  setSection(section: string, route?: string): void {
    this.activeSection = section;
    this.menuOpen = false;
    if (route && route !== this.router.url) {
      this.router.navigateByUrl(route);
    }
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  async logout(): Promise<void> {
    this.menuOpen = false;
    await confirmAndLogout(this.alertController, this.authService, this.router);
  }
}
