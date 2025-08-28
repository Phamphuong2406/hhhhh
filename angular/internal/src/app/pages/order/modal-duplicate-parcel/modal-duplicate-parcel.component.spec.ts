import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalDuplicateParcelComponent } from './modal-duplicate-parcel.component';

describe('ModalDuplicateParcelComponent', () => {
  let component: ModalDuplicateParcelComponent;
  let fixture: ComponentFixture<ModalDuplicateParcelComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModalDuplicateParcelComponent]
    });
    fixture = TestBed.createComponent(ModalDuplicateParcelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
