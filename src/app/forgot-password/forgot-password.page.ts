
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonIcon
}
 from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  chevronBack,
  mailOutline,
  lockClosedOutline,
  eyeOutline,
  eyeOffOutline,
  keypadOutline,
  checkmarkCircle
} from 'ionicons/icons';

type Step = 'email' | 'code' | 'reset' | 'done';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.page.html',
  styleUrls: ['./forgot-password.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonIcon,
    FormsModule
  ]
})
export class ForgotPasswordPage {

  private router = inject(Router);
  private route = inject(ActivatedRoute);

  role: 'user' | 'admin' =
    this.route.snapshot.queryParamMap.get('role') === 'admin'
      ? 'admin'
      : 'user';

  step: Step = 'email';

  email = '';
  code = '';
  newPassword = '';
  confirmPassword = '';

  showPassword = false;
  error = '';

  constructor() {
    addIcons({
      chevronBack,
      mailOutline,
      lockClosedOutline,
      eyeOutline,
      eyeOffOutline,
      keypadOutline,
      checkmarkCircle
    });
  }

  get title() {
    return {
      email: 'Forgot Password',
      code: 'Verify Code',
      reset: 'New Password',
      done: 'All Set'
    }[this.step];
  }

  back() {
    this.error = '';

    if (this.step === 'code') {
      this.step = 'email';
    } else if (this.step === 'reset') {
      this.step = 'code';
    } else {
      this.toLogin();
    }
  }

  toLogin() {
    this.router.navigate(['/login'], {
      queryParams: { role: this.role }
    });
  }

  sendCode() {
    this.error = '';

    if (!/^\S+@\S+\.\S+$/.test(this.email)) {
      this.error = 'Enter a valid email address.';
      return;
    }

    // TODO: call API to send a reset code to this.email

    this.step = 'code';
  }

  verifyCode() {
    this.error = '';

    if (!/^\d{6}$/.test(this.code)) {
      this.error = 'Enter the 6-digit code.';
      return;
    }

    // TODO: call API to verify this.code

    this.step = 'reset';
  }

  resetPassword() {
    this.error = '';

    if (this.newPassword.length < 8) {
      this.error = 'Password must be at least 8 characters.';
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      this.error = 'Passwords do not match.';
      return;
    }

    // TODO: call API to set the new password

    this.step = 'done';
  }
}

