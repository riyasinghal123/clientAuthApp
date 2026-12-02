import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CashRequestPage } from './cash-request.page';

describe('CashRequestPage', () => {
  let component: CashRequestPage;
  let fixture: ComponentFixture<CashRequestPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CashRequestPage],
    }).compileComponents();

    fixture = TestBed.createComponent(CashRequestPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
