import { Component, ElementRef, ViewChild } from "@angular/core";
import { BsModalRef, BsModalService, ModalOptions } from "ngx-bootstrap/modal";
import { ToastrService } from "ngx-toastr";
import { ShippingAddressModel } from "src/app/core/models/shipping-address.models";
import { AccountService } from "src/app/core/services/account.service";
import { NotificationService } from "src/app/core/services/notification.service";
import { ModalShippingAddressFormComponent } from "../modal-shipping-address-form/modal-shipping-address-form.component";
import { ShipmentService } from "src/app/core/services/shipment.service";
import { ErrorHandleService } from "src/app/core/services/error-handle.service";
import { ShipmentParcelUpdateModel } from "src/app/core/models/shipment-parcel.models";

@Component({
  selector: "app-modal-select-shipping-address",
  templateUrl: "./modal-select-shipping-address.component.html",
  styleUrls: ["./modal-select-shipping-address.component.scss"],
})
export class ModalSelectShippingAddressComponent {
  listAddress: ShippingAddressModel[] = [];
  shipmentCode: string;
  dt: any;
  lparcecode: any;
  refeshData: () => {};
  onSkip: () => {};
  onSelected: (add: any, id: any) => {};
  @ViewChild("inputParcelCode") inputParcelCode: ElementRef;
  modalAddrParcel: BsModalRef<ModalShippingAddressFormComponent>;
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
  onModalShow() {
    this.inputParcelCode.nativeElement.focus();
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
        onSkip: () => {
          this.closeModel();
        },
      },
    };
    this.modalAddrParcel = this.modalService.show(
      ModalShippingAddressFormComponent,
      initialState
    );
  }
  closeModel() {
    this.modalAddrParcel.hide();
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

  async selectShippingAddress(addressId: any) {
    if (!Array.isArray(this.dt)) {
      this.shipmentService
        .changeShippingAddressParcel(this.shipmentCode, this.dt, addressId)
        .subscribe({
          next: (res) => {
            this.bsModalRef.hide();
            if (this.refeshData != null) {
              this.refeshData();
            }
          },
          error: (err) => {
            this.errorHandleService.catch(err);
          },
        });
      return;
    }
    this.addListAddr(this.dt, addressId);
    return;
  }
  addListAddr(listParcelCode: string[], addressId) {
    console.log(this.dt);
    this.shipmentService
      .addAddressToParcels(listParcelCode, this.shipmentCode, addressId)
      .subscribe({
        next: (res) => {
          this.bsModalRef.hide();
          if (this.refeshData != null) {
            this.refeshData();
          }
        },
        error: (err) => {
          this.errorHandleService.catch(err);
        },
      });
  }
  async getListParcelCode() {
    let ParcelsCode: string[] = [];
    try {
      const res = await this.shipmentService
        .getParcelList(this.shipmentCode, 1, 200000, "")
        .toPromise();
      var l = res.items;
      l.forEach((p) => {
        ParcelsCode.push(p.parcelCode);
      });
      this.dt = ParcelsCode;
    } catch (err) {
      this.errorHandleService.catch(err);
    }
  }

  skip() {
    this.bsModalRef.hide();

    if (this.onSkip != null) {
      this.onSkip();
    }
  }
}
