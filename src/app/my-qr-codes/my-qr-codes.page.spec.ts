import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { vi } from 'vitest';
import { MyQrCodesPage } from './my-qr-codes.page';

describe('MyQrCodesPage', () => {
  let component: MyQrCodesPage;
  let fixture: ComponentFixture<MyQrCodesPage>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyQrCodesPage],
      providers: [provideHttpClient()],
    }).compileComponents();

    fixture = TestBed.createComponent(MyQrCodesPage);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate back to home-common on goBack', () => {
    const navigateSpy = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
    component.goBack();
    expect(navigateSpy).toHaveBeenCalledWith('/home-common');
  });
});
