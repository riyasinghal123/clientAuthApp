
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IonContent } from '@ionic/angular';

import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-verify-otp',
  standalone: true,
  templateUrl: './verify-otp.page.html',
  styleUrls: ['./verify-otp.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonContent
  ]
})
export class VerifyOtpPage {
  email = '';
  otp = '';
  isLoading = false;
  error = '';
  message = '';

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private authService = inject(AuthService);

  constructor() {
    this.email =
      this.route.snapshot.queryParamMap.get('email')?.trim() || '';
  }

  onOtpInput(value: string): void {
    this.otp = (value || '').replace(/\D/g, '').slice(0, 6);
    this.error = '';
    this.message = '';
  }

  verifyOtp(): void {
    if (this.isLoading) {
      return;
    }

    this.error = '';
    this.message = '';

    const email = this.email.trim();
    const otp = this.otp.trim();

    if (!email) {
      this.error = 'Email is missing. Please register again.';
      return;
    }

    if (!/^\d{6}$/.test(otp)) {
      this.error = 'Please enter the complete 6-digit OTP.';
      return;
    }

    this.isLoading = true;

    this.authService.verifyOtp({ email, otp }).subscribe({
      next: (response: any) => {
        console.log('Verify OTP API response:', response);

        const result = response?.data ?? response;

        const statusValue =
          result?.success ??
          result?.Success ??
          result?.status ??
          result?.Status;

        const statusText = String(statusValue ?? '').toLowerCase();
        const responseMessage = String(
          result?.message ??
          result?.Message ??
          result?.msg ??
          ''
        );

        const success =
          statusValue === true ||
          statusValue === 1 ||
          statusText === 'true' ||
          statusText === '1' ||
          statusText === 'success' ||
          statusText === '200' ||
          /\b(email|otp|account)\s+(has been\s+)?verified\b/i.test(responseMessage) ||
          /\bverification\s+successful\b/i.test(responseMessage);

        this.isLoading = false;

        if (success) {
          this.message = responseMessage || 'Email verified successfully.';

          // Allow the success message to display before navigation.
          setTimeout(() => {
            this.router.navigateByUrl('/home');
          }, 800);

          return;
        }

        this.error =
          responseMessage ||
          'OTP verification was not successful. Please check your OTP.';
      },

      error: (err: any) => {
        console.error('Verify OTP API error:', err);
        this.isLoading = false;

        this.error =
          err?.error?.message ||
          err?.error?.Message ||
          err?.message ||
          'OTP verification failed. Please try again.';
      }
    });
  }

  resendOtp(): void {
    this.error = '';
    this.message = 'Please use the registration page to request a new OTP.';
  }

  goToHome(): void {
    this.router.navigateByUrl('/home-common');
  }
}
