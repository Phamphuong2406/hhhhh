import { forEach, forIn, isEmpty } from "lodash";
import { Component } from "@angular/core";
import { BsModalRef, BsModalService, ModalOptions } from "ngx-bootstrap/modal";
import { ToastrService } from "ngx-toastr";
import { AccountService } from "src/app/core/services/account.service";
import { ErrorHandleService } from "src/app/core/services/error-handle.service";
import { NotificationService } from "src/app/core/services/notification.service";
import { ShipmentService } from "src/app/core/services/shipment.service";
import { ModalShippingAddressFormComponent } from "../modal-shipping-address-form/modal-shipping-address-form.component";
import { ShippingAddressModel } from "src/app/core/models/shipping-address.models";
import { ModalSelectShippingAddressComponent } from "../modal-select-shipping-address/modal-select-shipping-address.component";

@Component({
  selector: "app-modal-choose-address-for-inv",
  templateUrl: "./modal-choose-address-for-inv.component.html",
  styleUrls: ["./modal-choose-address-for-inv.component.scss"],
})
export class ModalChooseAddressForInvComponent {
  listAddress: ShippingAddressModel[] = [];
  shippingAddress: ShippingAddressModel = null;
  shipmentCode: string;
  selected: string[] = [];
  l: any;
  checkAll: boolean = false;
  allIsSelect: boolean = false;
  selectedParcelIds: string[] = [];
  onSelected: () => {};
  onSkip: () => {};
  modalSelectShippingAddress: BsModalRef<ModalSelectShippingAddressComponent>;
  modalAddAddrParcel: BsModalRef<ModalShippingAddressFormComponent>;
  constructor(
    public bsModalRef: BsModalRef,
    private accountService: AccountService,
    private notificationService: NotificationService,
    private shipmentService: ShipmentService,
    private toastr: ToastrService,
    private modalService: BsModalService,
    private errorHandleService: ErrorHandleService
  ) {}

  ngOnInit(): void {
    this.getParcelList();
  }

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
  getParcelList() {
    this.shipmentService
      .getParcelList(this.shipmentCode, 1, 200000, "")
      .subscribe({
        next: (res) => {
          this.l = res.items;
        },
        error: (err) => {
          this.errorHandleService.catch(err);
        },
      });
  }

  clearCheckbox() {
    this.selectedParcelIds = [];
    this.checkAll = false;
    this.allIsSelect = false;
  }

  openModalSelectShippingAddress(data?: any) {
    let temp;
    if (data) {
      temp = data;
    } else {
      temp = this.selectedParcelIds;
    }
    const initialState: ModalOptions = {
      keyboard: false,
      backdrop: "static",
      class: "modal-lg modal-dialog-centered",
      initialState: {
        shipmentCode: this.shipmentCode,
        dt: temp,
        onSkip: () => {
          this.closeModalChooseAddr();
        },
        refeshData: () => {
          this.getParcelList();
          this.clearCheckbox();
        },
      },
    };

    this.modalSelectShippingAddress = this.modalService.show(
      ModalSelectShippingAddressComponent,
      initialState
    );
    this.bsModalRef.content.onModalShow;
  }
  closeModalChooseAddr() {
    this.modalSelectShippingAddress.hide();
  }
  closeModalAddrForm() {
    this.modalAddAddrParcel.hide();
  }
  onClickDone() {
    // this.closeModalChooseAddr()
    this.onSkip()
  }

  // openModalAddShippingAddress() {
  //   this.openFormModal();
  // }
  // openFormModal(id?: string) {
  //   const initialState: ModalOptions = {
  //     keyboard: false,
  //     backdrop: "static",
  //     class: "modal-dialog-centered",
  //     initialState: {
  //       addressId: id,
  //       refeshData: () => this.getListAddress(),
  //     },
  //   };
  //   this.modalAddAddrParcel = this.modalService.show(
  //     ModalShippingAddressFormComponent,
  //     initialState
  //   );
  //   this.bsModalRef.content.onModalShow;
  // }

  skip() {
    this.bsModalRef.hide();

    if (this.onSkip != null) {
      this.onSkip();
    }
  }

  selectAllParacel(e) {
    let isSelected = e.currentTarget.checked;
    if (isSelected) {
      this.selectedParcelIds = this.l.map((element) => element.parcelCode);
    } else {
      this.selectedParcelIds = [];
    }
    this.checkAll = isSelected;
    this.allIsSelect = isSelected;
  }

  selectParcelChange(e, parcelCode) {
    let isSelected = e.currentTarget.checked;
    if (isSelected) {
      this.selectedParcelIds.push(parcelCode);
    } else {
      const index = this.selectedParcelIds.indexOf(parcelCode);
      if (index > -1) {
        this.selectedParcelIds.splice(index, 1);
      }
      this.checkAll = false;
    }
    if (this.selectedParcelIds.length === 0) {
      this.checkAll = false;
    }
    if (this.selectedParcelIds.length == this.l.length) {
      this.checkAll = true;
    }
  }
}
