import { Component } from '@angular/core';
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { forkJoin } from 'rxjs';
import { ShipmentModel } from 'src/app/core/models/shipment.models';
import { NotificationService } from 'src/app/core/services/notification.service';
import { ShipmentService } from 'src/app/core/services/shipment.service';
import { ModalMoveParcelSuccessComponent } from '../modal-move-parcel-success/modal-move-parcel-success.component';
import { ErrorHandleService } from "src/app/core/services/error-handle.service";

@Component({
  selector: 'app-modal-move-parcel-between-shipments',
  templateUrl: './modal-move-parcel-between-shipments.component.html',
  styleUrls: ['./modal-move-parcel-between-shipments.component.scss']
})
export class ModalMoveParcelBetweenShipmentsComponent {
  shipments: ShipmentModel[];
  shipmentCode: string;
  parcelCodes: string[];
  modal: BsModalRef<ModalMoveParcelBetweenShipmentsComponent>
  onSuccess: ()=>{};
  onClose: ()=>{};
  /**
   *
   */
  constructor(private bsModalRef: BsModalRef, private shipmentService: ShipmentService, private toastr: ToastrService, private errorHandleService: ErrorHandleService, private notificationService: NotificationService,
    private modalService : BsModalService) {
    this.getShipmentIsValid()
  }

  close() {
    //this.bsModalRef.hide();
    if(this.onClose){
      this.onClose()
    }
  }

  getShipmentIsValid() {
    this.shipmentService.getShipmentCanAddParcel().subscribe({
      next: (res) => {
        this.shipments =  res.items.filter(x=> x.shipmentCode != this.shipmentCode);
      }
    })

  }

  selectShipment(shipment){
    if(this.parcelCodes == null || this.parcelCodes.length <= 0){
      this.toastr.error("Cần chọn kiện trước khi thực hiện chuyển")
      return;

    }
    this.callServiceMoveParcel(shipment);
    
  }

  callServiceMoveParcel(shipment){
    let observableBatch = [];
    this.parcelCodes.forEach(x=>{
      observableBatch.push(this.shipmentService.moveParcelBetweenShipments(x, this.shipmentCode, shipment.shipmentCode))
    })

    forkJoin(observableBatch).subscribe({
      next: (res)=>{

        if(this.onSuccess){
          this.onSuccess()
          this.close()
          setTimeout(()=>{
            this.showModalSuccess(shipment)
          },500)
        }
      },
      error: (err)=>{
        this.errorHandleService.catch(err);
      }
    })
  }

  showModalSuccess(shipment){
    const initialState: ModalOptions = {
      keyboard: true,
      backdrop: "static",
      class: "modal-dialog-centered",
      initialState: {
        redirectInvoiceCode: shipment.invoiceCode,
        shipmentCode: shipment.shipmentCode
      },
    };
    this.modalService.show(ModalMoveParcelSuccessComponent, initialState);
  }

}
