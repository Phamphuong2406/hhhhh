import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalMoveParcelSuccessComponent } from './modal-move-parcel-success.component';

describe('ModalMoveParcelSuccessComponent', () => {
  let component: ModalMoveParcelSuccessComponent;
  let fixture: ComponentFixture<ModalMoveParcelSuccessComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModalMoveParcelSuccessComponent]
    });
    fixture = TestBed.createComponent(ModalMoveParcelSuccessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
