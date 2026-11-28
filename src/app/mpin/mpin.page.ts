
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonIcon
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import { chevronBack, backspaceOutline } from 'ionicons/icons';

@Component({
  selector: 'app-mpin',
  templateUrl: './mpin.page.html',
  styleUrls: ['./mpin.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonIcon
  ]
})
export class MpinPage {

  private router = inject(Router);

  readonly length = 4;
  readonly dots = [0, 1, 2, 3];
  readonly digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  pin = '';
  error = '';

  constructor() {
    addIcons({
      chevronBack,
      backspaceOutline
    });
  }

  back() {
    this.router.navigate(['/login'], {
      queryParams: { role: 'user' }
    });
  }

  press(d: string) {
    if (this.pin.length >= this.length) return;

    this.error = '';
    this.pin += d;

    if (this.pin.length === this.length) {
      this.verify();
    }
  }

  remove() {
    this.error = '';
    this.pin = this.pin.slice(0, -1);
  }

  private verify() {
    // TODO: check this.pin with your auth service.

    // Example:
    // if (this.pin !== '1234') {
    //   this.error = 'Incorrect MPIN';
    //   this.pin = '';
    //   return;
    // }

    console.log('MPIN entered:', this.pin);
  }
}
