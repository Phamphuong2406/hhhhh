import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalUploadFileInvComponent } from './modal-upload-file-inv.component';

describe('ModalUploadFileInvComponent', () => {
  let component: ModalUploadFileInvComponent;
  let fixture: ComponentFixture<ModalUploadFileInvComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModalUploadFileInvComponent]
    });
    fixture = TestBed.createComponent(ModalUploadFileInvComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
