
import { Component } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { Router } from '@angular/router';

import { IonContent, IonIcon } from '@ionic/angular';

import {
  arrowBackOutline,
  settingsOutline,
  heartOutline,
  downloadOutline,
  globeOutline,
  locationOutline,
  cardOutline,
  trashOutline,
  timeOutline,
  logOutOutline,
  chevronForward,
} from 'ionicons/icons';

interface MenuItem {
  label: string;
  icon: string;
  action: string;
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, IonContent, IonIcon],
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
})
export class ProfilePage {

  constructor(
    private locationService: Location,
    private router: Router
  ) {}

  // Icons used directly in HTML
  icons = {
    back: arrowBackOutline,
    settings: settingsOutline,
    chevron: chevronForward,
    logout: logOutOutline,
  };

  // User email
  email = 'charlotte.king@example.com';

  // Extract name from email
  private get nameParts(): string[] {
    const local = (this.email || '').split('@')[0];

    return local
      .split(/[._\-+\d]+/)
      .filter(Boolean);
  }

  // Generate initials
  get initials(): string {
    const p = this.nameParts;

    if (!p.length) return '?';

    const letters =
      p.length > 1
        ? p[0][0] + p[1][0]
        : p[0][0];

    return letters.toUpperCase();
  }

  // Generate display name
  get displayName(): string {
    return (
      this.nameParts
        .map(
          (w) =>
            w[0].toUpperCase() +
            w.slice(1).toLowerCase()
        )
        .join(' ') || this.email
    );
  }

  // Profile menu groups
  groups: MenuItem[][] = [
    [
      {
        label: 'Favourites',
        icon: heartOutline,
        action: 'favourites',
      },
      {
        label: 'Downloads',
        icon: downloadOutline,
        action: 'downloads',
      },
    ],
    [
      {
        label: 'Language',
        icon: globeOutline,
        action: 'language',
      },
      {
        label: 'Location',
        icon: locationOutline,
        action: 'location',
      },
      {
        label: 'Subscription',
        icon: cardOutline,
        action: 'subscription',
      },
    ],
    [
      {
        label: 'Clear cache',
        icon: trashOutline,
        action: 'clear-cache',
      },
      {
        label: 'Clear history',
        icon: timeOutline,
        action: 'clear-history',
      },
    ],
  ];

  // Menu item click
  onMenuTap(item: MenuItem): void {
    console.log('Tapped:', item.action);
  }

  // Back button
  goBack(): void {

    // Check whether previous navigation exists
    if (window.history.length > 1) {
      this.locationService.back();
    } else {
      // Fallback to dashboard
      void this.router.navigateByUrl('/home-common', {
        replaceUrl: true,
      });
    }
  }

  // Settings
  openSettings(): void {
    console.log('Open settings');
  }

  // Edit profile
  editProfile(): void {
    console.log('Edit profile');
  }

  // Logout
  logout(): void {
    console.log('Logout clicked');
  }
}
