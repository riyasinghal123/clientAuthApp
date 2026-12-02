import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { vi } from 'vitest';

import { HomePage } from './home.page';
import { AuthService } from '../services/auth.service';

describe('HomePage', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;
  let httpMock: HttpTestingController;
  let authService: AuthService;
  let router: Router;

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [HomePage],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    authService = TestBed.inject(AuthService);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should save memberId from login response and navigate to home-common', () => {
    const navigateSpy = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);

    component.email = 'manvi@gmail.com';
    component.password = 'secret123';
    component.submit();

    const req = httpMock.expectOne(
      'https://spanomtechnology.in/UserCallAPI/api/JantaGlobalGroup/JGGLogin'
    );
    expect(req.request.method).toBe('POST');

    req.flush({
      success: true,
      message: 'Login successful.',
      data: {
        userId: 1018,
        username: 'manvi@gmail.com',
        role: 'Member',
        memberId: '3',
      },
    });

    expect(authService.getMemberId()).toBe('3');
    expect(localStorage.getItem('memberId')).toBe('3');
    expect(navigateSpy).toHaveBeenCalledWith('/home-common');
  });
});
