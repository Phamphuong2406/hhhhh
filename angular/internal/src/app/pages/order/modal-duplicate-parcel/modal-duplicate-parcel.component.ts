import { Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { ShipmentModel } from 'src/app/core/models/shipment.models';
import { ShipmentService } from 'src/app/core/services/shipment.service';
import { BaseComponent } from '../../base.component';
import { ErrorHandleService } from 'src/app/core/services/error-handle.service';

@Component({
  selector: 'app-modal-duplicate-parcel',
  templateUrl: './modal-duplicate-parcel.component.html',
  styleUrls: ['./modal-duplicate-parcel.component.scss']
})
export class ModalDuplicateParcelComponent extends BaseComponent {
  parcelCode: string;
  customerEnterParcelCode: string;
  shipmentCode: string;
  form: FormGroup = this.formBuilder.group({
    customerEnterParcelCode : ["",Validators.required]
  })
  hasName: string
  isSuccess:()=>{}
  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.hasName = "";
  }

  constructor(public bsModalRef: BsModalRef, private formBuilder: FormBuilder, private shipmentService: ShipmentService, private errorHandelService: ErrorHandleService){
    super()
  }

  get f (){
    return this.form.controls;
  }

  submit(){

    if (!this.checkRequiredForm(this.form)) {
      return;
    }

    this.shipmentService.cloneParcel(this.parcelCode, this.shipmentCode, this.form.value.customerEnterParcelCode).subscribe({
      next: (res)=>{
        if(this.isSuccess){
          this.isSuccess()
          this.bsModalRef.hide()
        }
      },
      error: (err)=>{
        this.errorHandelService.catch(err);
      }
    })
  }
}
