import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DownlinePurchasesPage } from './downline-purchases.page';

describe('DownlinePurchasesPage', () => {
  let component: DownlinePurchasesPage;
  let fixture: ComponentFixture<DownlinePurchasesPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DownlinePurchasesPage],
    }).compileComponents();

    fixture = TestBed.createComponent(DownlinePurchasesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
