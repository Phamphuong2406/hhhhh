import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalParcelFormComponent } from './modal-parcel-form.component';

describe('ModalParcelFormComponent', () => {
  let component: ModalParcelFormComponent;
  let fixture: ComponentFixture<ModalParcelFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModalParcelFormComponent]
    });
    fixture = TestBed.createComponent(ModalParcelFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
