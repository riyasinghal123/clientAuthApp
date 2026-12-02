import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeCommonPage } from './home-common.page';

describe('HomeCommonPage', () => {
  let component: HomeCommonPage;
  let fixture: ComponentFixture<HomeCommonPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(HomeCommonPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(component.drawerItems.map((item) => item.label)).toEqual([
      'Home',
      'Dashboard',
      'My QR',
      'Buy QR',
      'Transfer Commission to Main Wallet',
      'Downline QR Buy History',
      'Team Business',
      'Received QR',
      'Cash Request',
      'Change Password',
    ]);
  });
});
