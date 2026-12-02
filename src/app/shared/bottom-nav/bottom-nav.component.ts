import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  homeOutline,
  home,
  gridOutline,
  grid,
  cartOutline,
  cart,
  qrCodeOutline,
  qrCode,
  personOutline,
  person,
} from 'ionicons/icons';

export type BottomNavTab = 'home' | 'dashboard' | 'buy-qr' | 'my-qr' | 'profile';

interface NavTabItem {
  id: BottomNavTab;
  label: string;
  route: string;
  icon: string;
  activeIcon: string;
  featured?: boolean;
}

@Component({
  selector: 'app-bottom-nav',
  standalone: true,
  imports: [CommonModule, IonIcon],
  template: `
    <nav class="bottom-nav" aria-label="Primary app navigation">
      <button
        type="button"
        *ngFor="let tab of tabs"
        class="tab-btn"
        [class.active]="active === tab.id"
        [class.featured]="tab.featured"
        (click)="go(tab.route)"
        [attr.aria-current]="active === tab.id ? 'page' : null"
      >
        <span class="tab-pill">
          <ion-icon [name]="active === tab.id ? tab.activeIcon : tab.icon"></ion-icon>
        </span>
        <span class="tab-label">{{ tab.label }}</span>
      </button>
    </nav>
  `,
  styles: [
    `
      :host {
        display: block;
      }

      .bottom-nav {
        position: fixed;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 900;
        display: grid;
        grid-template-columns: repeat(5, minmax(0, 1fr));
        align-items: center;
        gap: 2px;
        max-width: 640px;
        margin: 0 auto;
        padding: 8px 10px calc(10px + env(safe-area-inset-bottom, 0px));
        background: rgba(255, 255, 255, 0.92);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border-top: 1px solid rgba(15, 42, 82, 0.08);
        box-shadow: 0 -8px 28px rgba(13, 42, 82, 0.08);
      }

      @media (min-width: 641px) {
        .bottom-nav {
          bottom: 14px;
          border-radius: 24px;
          border: 1px solid rgba(15, 42, 82, 0.08);
          padding: 8px 12px;
          box-shadow: 0 12px 34px rgba(13, 42, 82, 0.14);
        }
      }

      .tab-btn {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 3px;
        min-height: 50px;
        padding: 4px 2px;
        border: 0;
        background: transparent;
        color: #6e7f98;
        font-family: inherit;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
        transition: transform 0.15s ease, color 0.18s ease;

        &:active {
          transform: scale(0.92);
        }
      }

      .tab-pill {
        display: grid;
        place-items: center;
        width: 44px;
        height: 30px;
        border-radius: 999px;
        transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;

        ion-icon {
          font-size: 21px;
        }
      }

      .tab-label {
        font-size: 10.5px;
        font-weight: 700;
        letter-spacing: 0.1px;
        line-height: 1.1;
        white-space: nowrap;
      }

      .tab-btn.active {
        color: #134f9e;

        .tab-pill {
          background: rgba(19, 79, 158, 0.12);
          color: #134f9e;
        }
      }

      .tab-btn.featured {
        .tab-pill {
          width: 48px;
          height: 34px;
          background: linear-gradient(135deg, #134f9e, #2575fc);
          color: #ffffff;
          box-shadow: 0 6px 16px rgba(19, 79, 158, 0.3);
        }

        .tab-label {
          color: #134f9e;
        }

        &.active .tab-pill {
          background: linear-gradient(135deg, #f5a21b, #ff8c00);
          color: #0d2a52;
          box-shadow: 0 6px 16px rgba(245, 162, 27, 0.35);
        }
      }

      @media (prefers-color-scheme: dark) {
        .bottom-nav {
          background: rgba(15, 28, 51, 0.92);
          border-color: rgba(255, 255, 255, 0.08);
          box-shadow: 0 -8px 28px rgba(0, 0, 0, 0.4);
        }

        .tab-btn {
          color: #8fa1bc;
        }

        .tab-btn.active {
          color: #6ea8ff;

          .tab-pill {
            background: rgba(110, 168, 255, 0.16);
            color: #6ea8ff;
          }
        }

        .tab-btn.featured {
          .tab-label {
            color: #8cb8ff;
          }
        }
      }
    `,
  ],
})
export class BottomNavComponent {
  @Input() active: BottomNavTab = 'home';

  private router = inject(Router);

  readonly tabs: NavTabItem[] = [
    {
      id: 'home',
      label: 'Home',
      route: '/home-common',
      icon: 'home-outline',
      activeIcon: 'home',
    },
    {
      id: 'dashboard',
      label: 'Dashboard',
      route: '/dashboard',
      icon: 'grid-outline',
      activeIcon: 'grid',
    },
    {
      id: 'buy-qr',
      label: 'Buy QR',
      route: '/buy-qr',
      icon: 'cart-outline',
      activeIcon: 'cart',
      featured: true,
    },
    {
      id: 'my-qr',
      label: 'My QR',
      route: '/my-qr-codes',
      icon: 'qr-code-outline',
      activeIcon: 'qr-code',
    },
    {
      id: 'profile',
      label: 'Profile',
      route: '/profile',
      icon: 'person-outline',
      activeIcon: 'person',
    },
  ];

  constructor() {
    addIcons({
      homeOutline,
      home,
      gridOutline,
      grid,
      cartOutline,
      cart,
      qrCodeOutline,
      qrCode,
      personOutline,
      person,
    });
  }

  go(route: string): void {
    if (this.router.url !== route) {
      this.router.navigateByUrl(route);
    }
  }
}
