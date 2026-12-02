// import { Component, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Component, OnDestroy, inject, ChangeDetectorRef } from '@angular/core';

import { addIcons } from 'ionicons';

import {
  mailOutline,
  lockClosedOutline,
  eyeOutline,
  eyeOffOutline,
  keypadOutline,
  alertCircleOutline,
  arrowForwardOutline,
} from 'ionicons/icons';

import { App } from '@capacitor/app';
import type { PluginListenerHandle } from '@capacitor/core';

import { AuthService } from '../services/auth.service';
import { AlertController, IonContent, IonIcon } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [CommonModule, IonContent, IonIcon, FormsModule],
})
export class HomePage implements OnDestroy {
  private router = inject(Router);
  private alertController = inject(AlertController);
  private authService = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);
  private backButtonListener?: PluginListenerHandle;

  // Login fields
  email = '';
  password = '';

  showPassword = false;
  error = '';
  isLoading = false;

  constructor() {
    addIcons({
      mailOutline,
      lockClosedOutline,
      eyeOutline,
      eyeOffOutline,
      keypadOutline,
      alertCircleOutline,
      arrowForwardOutline,
    });

    this.setupBackButton();
  }

  // Android back button
  async setupBackButton(): Promise<void> {
    this.backButtonListener = await App.addListener('backButton', async () => {
      const alert = await this.alertController.create({
        header: 'Exit App',
        message: 'Do you want to close the app?',
        buttons: [
          {
            text: 'Cancel',
            role: 'cancel',
          },
          {
            text: 'Exit',
            role: 'confirm',
            handler: () => {
              App.exitApp();
            },
          },
        ],
      });

      await alert.present();
    });
  }

  async ngOnDestroy(): Promise<void> {
    await this.backButtonListener?.remove();
  }

  // Forgot Password
  forgot(): void {
    this.error = '';
    this.router.navigateByUrl('/forgot-password');
  }

  // MPIN Login
  mpin(): void {
    this.error = '';
    this.router.navigateByUrl('/mpin');
  }

  // Register
  register(): void {
    this.error = '';
    this.router.navigateByUrl('/register');
  }

  // Login API
submit(): void {

  this.error = '';

  const emailValue = this.email.trim();

  // Email validation
  if (!emailValue) {
    this.error = 'Please enter your email address.';
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
    this.error = 'Please enter a valid email address.';
    return;
  }

  // Password validation
  if (!this.password || !this.password.trim()) {
    this.error = 'Please enter your password.';
    return;
  }

  if (this.isLoading) {
    return;
  }

  this.isLoading = true;
  this.error = '';

  // Immediately update button
  this.cdr.detectChanges();

  const loginData = {
    email: emailValue,
    password: this.password,
    success: true,
    message: '',
    userId: 0,
    fullName: '',
    role: '',
    loggedPersonID: '',
    username: emailValue
  };

  this.authService.login(loginData).subscribe({

    next: (response: any) => {

      console.log('Login API response:', response);

      const success =
        response?.success === true ||
        response?.status === true;

      if (success) {

        this.authService.saveLoginSession(response?.data ?? response);

        this.isLoading = false;
        this.error = '';

        this.cdr.detectChanges();

        this.router.navigateByUrl('/home-common');

      } else {

        this.isLoading = false;

        this.error =
          response?.message ||
          response?.Message ||
          'Invalid email or password. Please try again.';

        // Force immediate UI update
        this.cdr.detectChanges();
      }
    },

    error: (err: any) => {

      console.error('Login API error:', err);

      this.isLoading = false;

      if (err.status === 401 || err.status === 400) {

        this.error =
          'Invalid email or password. Please try again.';

      } else if (err.status === 0) {

        this.error =
          'Unable to connect to server. Please check your internet connection.';

      } else {

        this.error =
          err?.error?.message ||
          err?.error?.Message ||
          'Login failed. Please try again.';
      }

      // THIS IS THE MAIN FIX
      this.cdr.detectChanges();

    }

  });
}
}
