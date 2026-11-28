import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonContent, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  mailOutline,
  lockClosedOutline,
  eyeOutline,
  eyeOffOutline,
  shieldCheckmarkOutline,
  alertCircleOutline,
  arrowForwardOutline
} from 'ionicons/icons';

import { AuthService } from '../services/auth.service';

addIcons({
  mailOutline,
  lockClosedOutline,
  eyeOutline,
  eyeOffOutline,
  shieldCheckmarkOutline,
  alertCircleOutline,
  arrowForwardOutline
});

@Component({
  selector: 'app-register',
  standalone: true,
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  imports: [CommonModule, FormsModule, IonContent, IonIcon]
})
export class RegisterPage {
  email = '';
  password = '';
  confirmPassword = '';
  termsAccepted = false;

  showPassword = signal(false);
  showConfirmPassword = signal(false);
  isLoading = signal(false);
  error = signal('');

  private authService = inject(AuthService);
  private router = inject(Router);

  clearError(): void {
    if (this.error()) this.error.set('');
  }

  register(): void {
    this.error.set('');

    const emailValue = this.email.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      this.error.set('Please enter a valid email address.');
      return;
    }

    if (this.password.length < 8) {
      this.error.set('Password must be at least 8 characters.');
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.error.set('Passwords do not match.');
      return;
    }

    if (!this.termsAccepted) {
      this.error.set('Please accept the Terms & Conditions.');
      return;
    }

    if (this.isLoading()) return;

    this.isLoading.set(true);

    this.authService.register({
      email: emailValue,
      password: this.password
    }).subscribe({
      next: (response: any) => {
        this.isLoading.set(false);

        const success = response?.success === true || response?.status === true;

        if (success) {
          this.router.navigate(['/verify-otp'], {
            queryParams: { email: emailValue }
          });
        } else {
          this.error.set(
            response?.message ||
            response?.Message ||
            'Registration was not successful. Please try again.'
          );
        }
      },
      error: (err: any) => {
        this.isLoading.set(false);
        this.error.set(
          err?.error?.message ||
          err?.error?.Message ||
          'Unable to register. Please check your connection and try again.'
        );
      }
    });
  }

  openTerms(): void {
    alert('Add your Terms & Conditions content here.');
  }

  goToLogin(): void {
    this.router.navigateByUrl('/home');
  }
}