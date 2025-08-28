import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalAddManyProductComponent } from './modal-add-many-product.component';

describe('ModalAddManyJancodeComponent', () => {
  let component: ModalAddManyProductComponent;
  let fixture: ComponentFixture<ModalAddManyProductComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModalAddManyProductComponent]
    });
    fixture = TestBed.createComponent(ModalAddManyProductComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
