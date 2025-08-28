import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalMoveParcelBetweenShipmentsComponent } from './modal-move-parcel-between-shipments.component';

describe('ModalMoveParcelBetweenShipmentsComponent', () => {
  let component: ModalMoveParcelBetweenShipmentsComponent;
  let fixture: ComponentFixture<ModalMoveParcelBetweenShipmentsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModalMoveParcelBetweenShipmentsComponent]
    });
    fixture = TestBed.createComponent(ModalMoveParcelBetweenShipmentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
