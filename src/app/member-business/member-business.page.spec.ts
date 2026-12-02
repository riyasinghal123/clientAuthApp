import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MemberBusinessPage } from './member-business.page';

describe('MemberBusinessPage', () => {
  let component: MemberBusinessPage;
  let fixture: ComponentFixture<MemberBusinessPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MemberBusinessPage],
    }).compileComponents();

    fixture = TestBed.createComponent(MemberBusinessPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
