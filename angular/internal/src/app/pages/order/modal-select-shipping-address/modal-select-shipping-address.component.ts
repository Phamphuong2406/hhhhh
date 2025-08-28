import { Component } from "@angular/core";
import { BsModalRef, BsModalService, ModalOptions } from "ngx-bootstrap/modal";
import { ToastrService } from "ngx-toastr";
import { ShippingAddressModel } from "src/app/core/models/shipping-address.models";
import { AccountService } from "src/app/core/services/account.service";
import { NotificationService } from "src/app/core/services/notification.service";
import { ModalShippingAddressFormComponent } from "../modal-shipping-address-form/modal-shipping-address-form.component";
import { ShipmentService } from "src/app/core/services/shipment.service";
import { ErrorHandleService } from "src/app/core/services/error-handle.service";

@Component({
  selector: "app-modal-select-shipping-address",
  templateUrl: "./modal-select-shipping-address.component.html",
  styleUrls: ["./modal-select-shipping-address.component.scss"],
})
export class ModalSelectShippingAddressComponent {
  listAddress: ShippingAddressModel[] = [];
  shipmentCode: string;
  onSelected: () => {};
  onSkip: () => {};
  constructor(
    public bsModalRef: BsModalRef,
    private accountService: AccountService,
    private notificationService: NotificationService,
    private shipmentService: ShipmentService,
    private toastr: ToastrService,
    private modalService: BsModalService,
    private errorHandleService: ErrorHandleService
  ) {
    this.getListAddress();
  }

  ngOnInit(): void {}

  getListAddress() {
    this.accountService.shippingAddressList().subscribe({
      next: (res) => {
        this.listAddress = res.items;
      },
      error: (err) => {
        this.errorHandleService.catch(err);
      },
    });
  }

  openModalAddShippingAddress() {
    this.openFormModal();
  }

  openFormModal(id?: string) {
    const initialState: ModalOptions = {
      keyboard: false,
      backdrop: "static",
      class: "modal-dialog-centered",
      initialState: {
        addressId: id,
        refeshData: () => this.getListAddress(),
      },
    };
    this.bsModalRef = this.modalService.show(
      ModalShippingAddressFormComponent,
      initialState
    );
  }

  openModalEdit(addressId: string) {
    this.openFormModal(addressId);
  }

  deleteAddress(addressId: string) {
    this.notificationService
      .showConfirm("Bạn có chắc chắn muốn xoá địa chỉ này")
      .then((result) => {
        if (result.isConfirmed) {
          this.accountService.deleteShippingAddress(addressId).subscribe({
            next: (res) => {
              this.getListAddress();
            },
            error: (err) => {
              this.errorHandleService.catch(err);
            },
          });
        }
      });
  }

  selectShippingAddress(addressId: string) {
    this.shipmentService
      .changeShippingAddress(this.shipmentCode, addressId)
      .subscribe({
        next: (res) => {
          this.bsModalRef.hide();
          if (this.onSelected != null) {
            this.onSelected();
          }
        },
        error: (err) => {
          this.errorHandleService.catch(err);
        },
      });
  }

  skip() {
    this.bsModalRef.hide();

    if (this.onSkip != null) {
      this.onSkip();
    }
  }
}
