import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthHeaderLogoComponent } from './auth-header-logo.component';

describe('AuthHeaderLogoComponent', () => {
  let component: AuthHeaderLogoComponent;
  let fixture: ComponentFixture<AuthHeaderLogoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AuthHeaderLogoComponent]
    });
    fixture = TestBed.createComponent(AuthHeaderLogoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
