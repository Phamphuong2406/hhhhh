import { Component } from "@angular/core";
import {
  InvoiceStatusService,
  NgSelectItemModel,
  NgSelectCustomItems,
} from "src/app/core/common/ng-select-item.const";
import { ListOrderService } from "./list-order.service";
import { ShipmentModel } from "src/app/core/models/shipment.models";
import { Router } from "@angular/router";
import { ToastrService } from "ngx-toastr";
import { ShipmentService } from "src/app/core/services/shipment.service";
import { NotificationService } from "src/app/core/services/notification.service";
import { forkJoin } from "rxjs";
import { BsModalService, ModalOptions } from "ngx-bootstrap/modal";
import { ModalPreviewInvoiceComponent } from "../modal-preview-invoice/modal-preview-invoice.component";
import { first } from "lodash";
import { ModalUploadFileInvComponent } from "../modal-upload-file-inv/modal-upload-file-inv.component";
import { ErrorHandleService } from "src/app/core/services/error-handle.service";

@Component({
  selector: "app-list",
  templateUrl: "./list.component.html",
  styleUrls: ["./list.component.scss"],
  providers: [ListOrderService],
})
export class ListComponent {
  invoiceStatusTypes: NgSelectItemModel[] = new InvoiceStatusService()
    .invoiceStatusSelectItems;

  shippingStatusSelectItems: NgSelectItemModel[] = new NgSelectCustomItems()
    .shippingStatusSelectItems;
  shippingStatusSelected: any = "";

  hidden: boolean;
  selected: any;
  lists?: ShipmentModel[];
  selectedShipmentCodes: string[] = [];

  constructor(
    public service: ListOrderService,
    private router: Router,
    private toastr: ToastrService,
    private shipmentService: ShipmentService,
    private notificationService: NotificationService,
    private errorHandleService: ErrorHandleService,
    private modalService: BsModalService
  ) {}

  dateTimeOnChange(e) {
    if (e == null || e == undefined) {
      this.service.from = null;
      this.service.to = null;
      return;
    }
    let from = new Date(e[0]);
    let to = new Date(new Date(e[1]).setDate(new Date(e[1]).getDate() + 1));
    this.service.from = from;
    this.service.to = to;
  }

  openModalPreviewInvoice(shipmentCode: string) {
    const initialState: ModalOptions = {
      keyboard: false,
      backdrop: "static",
      class: "modal-xl modal-dialog-centered",
      initialState: {
        shipmentCode: shipmentCode,
        onClose: () => {},
        onSubmit: () => {
          //thêm call back cho submit khi preview invoice (action truyền invioce)
          var shipmentModel = this.lists.find(x => x.shipmentCode == shipmentCode);
          var errMesage ="";
          if (!shipmentModel.canTransferToCS || shipmentModel.productLinksCount == 0 || shipmentModel.deliveryAddress) {
            errMesage += `<p class="text-start" style="font-family: 'Montserrat';">- Mã invoice <span style="font-family: 'Montserrat-Bold'">${shipmentCode}</span> trạng thái và số lượng sản phẩm không phù hợp để truyền </p>`;
          };
          if (errMesage.length > 0) {
            this.notificationService.showErrorNotify(errMesage, "Truyền thất bại");
            return;
          }
          this.notificationService
          .showConfirm(
            `Bạn chắc chắn muốn truyền ${shipmentCode} invoice này chứ?`
          )
          .then((result) => {
            if (result.isConfirmed) {
               this.callServiceTranferManyToCustomerService([shipmentModel.shipmentCode]);
            }
          });
        },
      },
    };
    this.modalService.show(ModalPreviewInvoiceComponent, initialState);
  }

  openModalUploadInvoice() {
    const initialState: ModalOptions = {
      keyboard: false,
      backdrop: "static",
      class: "modal-dialog-centered",
      initialState: {
        onSuccess: () => this.service.refresh(),
      },
    };
    this.modalService.show(ModalUploadFileInvComponent, initialState);
  }

  ngOnInit(): void {
    /**
     * fetches data
     */
    this.service.list$.subscribe((x) => {
      this.lists = Object.assign([], x);
    });
    this.service.refresh();
  }

  viewDetail(shipmentCode: string) {
    this.router.navigate([`quan-ly-don-hang/chi-tiet/${shipmentCode}`]);
  }

  selectShipmentChange(e, parcelCode) {
    let isSelected = e.currentTarget.checked;
    if (isSelected) {
      this.selectedShipmentCodes.push(parcelCode);
    } else {
      const index = this.selectedShipmentCodes.indexOf(parcelCode);
      if (index > -1) {
        this.selectedShipmentCodes.splice(index, 1);
      }
    }
  }

  removeManyShipment() {
    if (this.selectedShipmentCodes.length <= 0) {
      this.toastr.warning("Cần chọn invoice trước khi xoá");
      return;
    }

    let shipmentCodesNotFinded = [];
    let invoiceCodesStatusNotValid = [];
    for (let i = 0; i < this.selectedShipmentCodes.length; i++) {
      const x = this.selectedShipmentCodes[i];
      var shipment = first(this.lists.filter((y) => y.shipmentCode == x));

      if (!shipment) {
        shipmentCodesNotFinded.push(x);
        continue;
      }
      if (!shipment.canDelete) {
        invoiceCodesStatusNotValid.push(shipment.invoiceCode);
      }
    }

    let errMesage = "";
    if (shipmentCodesNotFinded.length > 0) {
      errMesage += `<p class="text-start" style="font-family: 'Montserrat';">- Không tìm thấy shipment code <span style="font-family: 'Montserrat-Bold'">${shipmentCodesNotFinded.join(
        ", "
      )}</span> </p>`;
    }
    if (invoiceCodesStatusNotValid.length > 0) {
      errMesage += `<p class="text-start" style="font-family: 'Montserrat';">- Mã invoice <span style="font-family: 'Montserrat-Bold'">${invoiceCodesStatusNotValid.join(
        ", "
      )}</span> trạng thái không phù hợp để xoá </p>`;
    }
    if (errMesage.length > 0) {
      this.notificationService.showErrorNotify(errMesage, "Truyền thất bại");
      return;
    }

    this.notificationService
      .showConfirm(
        `Bạn chắc chắn muốn xoá ${this.selectedShipmentCodes.length} invoice này chứ?`
      )
      .then((result) => {
        if (result.isConfirmed) {
          this.callServiceRemoveManyShipment(this.selectedShipmentCodes);
        }
      });
  }

  tranferManyToCustomerService() {
    if (this.selectedShipmentCodes.length <= 0) {
      this.toastr.warning("Cần chọn invoice trước khi truyền");
      return;
    }

    let shipmentCodesNotFinded = [];
    let invoiceCodesStatusNotValid = [];
    for (let i = 0; i < this.selectedShipmentCodes.length; i++) {
      const x = this.selectedShipmentCodes[i];
      var shipment = first(this.lists.filter((y) => y.shipmentCode == x));

      if (!shipment) {
        shipmentCodesNotFinded.push(x);
        continue;
      }
      if (!shipment.canTransferToCS || shipment.productLinksCount == 0 || shipment.deliveryAddress) {
        invoiceCodesStatusNotValid.push(shipment.invoiceCode);
      }
    }

    let errMesage = "";
    if (shipmentCodesNotFinded.length > 0) {
      errMesage += `<p class="text-start" style="font-family: 'Montserrat';">- Không tìm thấy shipment code <span style="font-family: 'Montserrat-Bold'">${shipmentCodesNotFinded.join(
        ", "
      )}</span> </p>`;
    }
    if (invoiceCodesStatusNotValid.length > 0) {
      errMesage += `<p class="text-start" style="font-family: 'Montserrat';">- Mã invoice <span style="font-family: 'Montserrat-Bold'">${invoiceCodesStatusNotValid.join(
        ", "
      )}</span> trạng thái và số lượng sản phẩm không phù hợp để truyền </p>`;
    }
    if (errMesage.length > 0) {
      this.notificationService.showErrorNotify(errMesage, "Truyền thất bại");
      return;
    }

    this.notificationService
      .showConfirm(
        `Bạn chắc chắn muốn truyền ${this.selectedShipmentCodes.length} invoice này chứ?`
      )
      .then((result) => {
        if (result.isConfirmed) {
          this.callServiceTranferManyToCustomerService(
            this.selectedShipmentCodes
          );
        }
      });
  }

  callServiceRemoveManyShipment(shipmentCodes: string[]) {
    let observableBatch = [];
    shipmentCodes.forEach((x) => {
      observableBatch.push(this.shipmentService.delete(x));
    });

    forkJoin(observableBatch).subscribe({
      next: (res) => {
        this.service.refresh();
      },
      error: (err) => {
        this.errorHandleService.catch(err);
      },
    });
  }

  callServiceTranferManyToCustomerService(shipmentCodes: string[]) {
    let observableBatch = [];
    shipmentCodes.forEach((x) => {
      observableBatch.push(this.shipmentService.transferToCustomerService(x));
    });

    forkJoin(observableBatch).subscribe({
      next: (res) => {
        this.service.refresh();
        this.notificationService.showSuccessNotify(`Truyền invoice ${shipmentCodes.join(",")} thành công!`)
      },
      error: (err) => {
        this.errorHandleService.catch(err);
      },
    });
  }
}
