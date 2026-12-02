import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommissionWalletPage } from './commission-wallet.page';

describe('CommissionWalletPage', () => {
  let component: CommissionWalletPage;
  let fixture: ComponentFixture<CommissionWalletPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommissionWalletPage],
    }).compileComponents();

    fixture = TestBed.createComponent(CommissionWalletPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
