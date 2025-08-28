import { Component } from "@angular/core";
import { BsModalRef, BsModalService, ModalOptions } from "ngx-bootstrap/modal";
import { ToastrService } from "ngx-toastr";
import { ShippingAddressModel } from "src/app/core/models/shipping-address.models";
import { AccountService } from "src/app/core/services/account.service";
import { NotificationService } from "src/app/core/services/notification.service";
// import { ModalShippingAddressFormComponent } from "../modal-shipping-address-form/modal-shipping-address-form.component";
import { ShipmentService } from "src/app/core/services/shipment.service";
import { isEmpty } from "lodash";
import {
  InvoicePreviewModel,
  PackingListPreviewModel,
  ParcelPreviewModel,
  ShipmentModel,
} from "src/app/core/models/shipment.models";
import { forkJoin, of, switchMap } from "rxjs";
import { ErrorHandleService } from "src/app/core/services/error-handle.service";

@Component({
  selector: "app-modal-preview-invoice",
  templateUrl: "./modal-preview-invoice.component.html",
  styleUrls: ["./modal-preview-invoice.component.scss"],
})
export class ModalPreviewInvoiceComponent {
  listAddress: ShippingAddressModel[] = [];
  products: PackingListPreviewModel[] = [];
  shipmentCode: string;
  totalAmount: number = 0;
  shipmentInfo: InvoicePreviewModel = new InvoicePreviewModel();
  tabs = [
    { name: "Invoice", selected: true, id: "invoice-tab" },
    { name: "Packing list", selected: false, id: "packing-list-tab" },
    { name: "DIM", selected: false, id: "dim-tab" },
  ];
  onSubmit: () => {};
  onClose: () => {};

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
    if (!isEmpty(this.shipmentCode)) {
      this.getShipmentInfo();
      this.getParcelInfo();
    }
  }

  getShipmentInfo() {
    this.shipmentService.getInfo(this.shipmentCode).subscribe({
      next: (res) => {
        Object.assign(this.shipmentInfo, res);
      },
      error: (err) => {
        this.errorHandleService.catch(err);
      },
    });
  }

  getParcelInfo() {
    this.shipmentService
      .getParcelList(this.shipmentCode)
      .pipe(
        switchMap((res) => {
          const observableBatch = res.items.map((x) =>
            this.shipmentService
              .getProductList(this.shipmentCode, x.parcelCode)
              .pipe(
                switchMap((productRes) => {
                  const parcel: ParcelPreviewModel = {
                    ...x,
                    products: productRes.items,
                  };
                  return of(parcel);
                })
              )
          );
          return forkJoin(observableBatch);
        })
      )
      .subscribe({
        next: (parcels) => {
          this.shipmentInfo.parcels = parcels;
          this.convertToPackingListData();
        },
        error: (err) => {
          this.errorHandleService.catch(err);
        },
      });
  }
  selectTab(id) {
    this.tabs.forEach((x) => {
      if (id == x.id) {
        x.selected = true;
      } else {
        x.selected = false;
      }
    });
  }

  convertToPackingListData() {
    this.totalAmount = 0;
    if (
      !this.shipmentInfo ||
      !this.shipmentInfo.parcels ||
      this.shipmentInfo.parcels.length <= 0
    ) {
      return;
    }
    this.shipmentInfo.parcels.forEach((x) => {
      var item = new PackingListPreviewModel();
      item.parcelCode = x.customerEnterParcelCode;
      item.netWeightKg = x.netWeightKg;
      item.grossWeightKg = x.grossWeightKg;
      item.lengthCm = x.lengthCm;
      item.widthCm = x.widthCm;
      item.heightCm = x.heightCm;
      item.dwWeightKg = x.dwWeightKg;
      item.volumeM3 = x.volumeM3;
      this.products.push(item);

      if (x.products && x.products.length > 0) {
        x.products.forEach((y, i) => {
          var isFirstItem = i == 0;
          if (!isFirstItem) {
            item = new PackingListPreviewModel();
          } 
          
          item.janProductName = y.janProductName;
          item.quantity = y.quantity;

          if(!isFirstItem){
            this.products.push(item);
          }
          this.totalAmount += y.quantity * y.unitPriceJpy;

        });
      }
    });
  }

  submit() {
    if (this.onSubmit != null) {
      this.onSubmit();
    }
    this.closeModal();
  }

  closeModal() {
    this.bsModalRef.hide();
    if (this.onClose != null) {
      this.onClose();
    }
  }

  downloadFileInvoice() {
    this.shipmentService.getExportExcelLink(this.shipmentCode).subscribe({
      next: (res) => {
        let link = document.createElement('a');
        link.href = res;
        link.click();
        link.remove()
      },
      error: (err) =>{
        this.errorHandleService.catch(err);
      }
    });
  }
}
