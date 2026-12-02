import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { BuyQrPage } from './buy-qr.page';

describe('BuyQrPage', () => {
  let component: BuyQrPage;
  let fixture: ComponentFixture<BuyQrPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuyQrPage],
      providers: [provideHttpClient()],
    }).compileComponents();

    fixture = TestBed.createComponent(BuyQrPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and calculate order totals', () => {
    expect(component).toBeTruthy();
    component.setQty(3);
    expect(component.total).toBe(900);
    expect(component.insufficient).toBe(false);

    component.setQty(5);
    expect(component.total).toBe(1500);
    expect(component.insufficient).toBe(true);
  });
});
