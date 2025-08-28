import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalSelectShippingAddressComponent } from './modal-select-shipping-address.component';

describe('ModalSelectShippingAddressComponent', () => {
  let component: ModalSelectShippingAddressComponent;
  let fixture: ComponentFixture<ModalSelectShippingAddressComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModalSelectShippingAddressComponent]
    });
    fixture = TestBed.createComponent(ModalSelectShippingAddressComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
