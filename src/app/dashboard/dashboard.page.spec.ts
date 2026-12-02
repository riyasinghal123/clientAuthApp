import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { DashboardPage } from './dashboard.page';

describe('DashboardPage', () => {
  let component: DashboardPage;
  let fixture: ComponentFixture<DashboardPage>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [DashboardPage],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should create', () => {
    fixture = TestBed.createComponent(DashboardPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
    expect(component).toBeTruthy();
    expect(component.menu.map((item) => item.label)).toEqual([
      'Home',
      'Dashboard',
      'My QR',
      'Buy QR',
      'Transfer Commission to Main Wallet',
      'Downline QR Buy History',
      'Team Business',
      'Received QR',
      'Cash Request',
      'Change Password',
    ]);
  });

  it('should fetch and map dashboard data from JGGGetDirectIndirectMembers', () => {
    localStorage.setItem('memberId', '3');
    localStorage.setItem('username', 'manvi@gmail.com');
    localStorage.setItem('role', 'Member');

    fixture = TestBed.createComponent(DashboardPage);
    component = fixture.componentInstance;
    fixture.detectChanges();

    const req = httpMock.expectOne(
      (request) =>
        request.url ===
          'https://spanomtechnology.in/UserCallAPI/api/JantaGlobalGroup/JGGGetDirectIndirectMembers' &&
        request.params.get('customerID') === '3'
    );
    expect(req.request.method).toBe('GET');

    req.flush({
      success: true,
      message: 'Member wallet dashboard retrieved successfully.',
      directMembers: [
        {
          customerID: 5,
          firstName: 'ARPIT',
          lastName: 'BANSAL',
          fatherName: 'SUNNY',
          introducerID: 3,
          phoneNumber: '3243243243',
          emailID: 'ARPIT@GMAIL.COM',
          memberLevel: 1,
        },
      ],
      indirectMembers: [],
      walletSummary: {
        customerID: 3,
        ownWalletAmount: 1000,
        directMembersWalletAmount: 700,
        indirectMembersWalletAmount: 0,
        totalWalletAmount: 1700,
        totalDirectMembers: 1,
        totalIndirectMembers: 0,
      },
      walletTransactions: [
        {
          memberId: 3,
          firstName: 'MANVI',
          lastName: 'BANSAL',
          amount: 1000,
          transactionType: 'Credit',
          remarks: 'Credit from Head Office',
          transferBy: 10000,
          transactionDate: '2026-11-27T08:31:03.16',
        },
      ],
      transactionSummary: {
        totalCredit: 1000,
        totalDebit: 0,
        totalTransactions: 1,
      },
      introducerDetails: {
        customerID: 3,
        introducerID: 2,
        introducerFirstName: 'MANAGER',
        introducerLastName: 'MANAGER',
        introducerName: 'MANAGER MANAGER',
      },
      commissionTransactions: [],
      commisionTransaction: {
        totalCommision: 0,
      },
    });

    expect(component.member.email).toBe('manvi@gmail.com');
    expect(component.member.role).toBe('Member');
    expect(component.initials).toBe('MB');
    expect(component.wallet).toEqual({
      available: 1000,
      commission: 0,
      credits: 1000,
      debits: 0,
      directTeam: 1,
      indirectTeam: 0,
      directTeamWallet: 700,
      indirectTeamWallet: 0,
      totalWallet: 1700,
      personalTxnCount: 1,
    });
    expect(component.team.direct).toEqual([
      {
        id: 5,
        name: 'ARPIT BANSAL',
        father: 'SUNNY',
        phone: '3243243243',
        email: 'ARPIT@GMAIL.COM',
        level: 1,
      },
    ]);
    expect(component.team.indirect).toEqual([]);
    expect(component.walletTxns.length).toBe(1);
    expect(component.walletTxns[0]).toEqual({
      member: 'MANVI BANSAL',
      memberId: 3,
      remarks: 'Credit from Head Office',
      type: 'Credit',
      date: '2026-11-27T08:31:03.16',
      amount: 1000,
    });
    expect(component.commissionTxns).toEqual([]);

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('manvi@gmail.com');
    expect(compiled.textContent).toContain('ARPIT BANSAL');
    expect(compiled.textContent).toContain('Credit from Head Office');
    expect(compiled.textContent).toContain('No commission transactions available yet.');

    const indirectTab = compiled.querySelectorAll('.team-tab')[1] as HTMLButtonElement;
    indirectTab.click();
    fixture.detectChanges();
    expect(compiled.textContent).toContain('No indirect members found.');
  });
});
