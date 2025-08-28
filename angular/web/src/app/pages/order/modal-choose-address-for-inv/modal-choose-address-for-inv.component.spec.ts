import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalChooseAddressForInvComponent } from './modal-choose-address-for-inv.component';

describe('ModalChooseAddressForInvComponent', () => {
  let component: ModalChooseAddressForInvComponent;
  let fixture: ComponentFixture<ModalChooseAddressForInvComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModalChooseAddressForInvComponent]
    });
    fixture = TestBed.createComponent(ModalChooseAddressForInvComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
