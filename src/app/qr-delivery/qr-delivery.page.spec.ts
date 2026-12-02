import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QrDeliveryPage } from './qr-delivery.page';

describe('QrDeliveryPage', () => {
  let component: QrDeliveryPage;
  let fixture: ComponentFixture<QrDeliveryPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QrDeliveryPage],
    }).compileComponents();

    fixture = TestBed.createComponent(QrDeliveryPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
