import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BsModalRef } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-modal-move-parcel-success',
  templateUrl: './modal-move-parcel-success.component.html',
  styleUrls: ['./modal-move-parcel-success.component.scss']
})
export class ModalMoveParcelSuccessComponent {
  redirectInvoiceCode : string;
  shipmentCode: string;
  /**
   *
   */
  constructor(private bsModalRef: BsModalRef, private route: Router) {
  }

  redirectTodestinationInvoice(){
    this.route.navigate([`quan-ly-don-hang/chi-tiet/${this.shipmentCode}`])
    this.close()
  }

  close() {
    this.bsModalRef.hide();
  }
}
