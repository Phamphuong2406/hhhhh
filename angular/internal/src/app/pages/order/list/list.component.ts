import { Component } from "@angular/core";
import { ListOrderService } from "./list-order.service";
import { Router } from "@angular/router";
import { ToastrService } from "ngx-toastr";
import { NotificationService } from "src/app/core/services/notification.service";
import { forkJoin } from "rxjs";
import { ShipmentService } from "src/app/core/services/shipment.service";
import {
  InvoiceStatusService,
  InvoiceStatusTypes,
  NgSelectCustomItems,
  NgSelectItemModel,
} from "src/app/core/common/ng-select-item.const";
import { ShipmentModel } from "src/app/core/models/shipment.models";
import { result } from "lodash";

@Component({
  selector: "app-list",
  templateUrl: "./list.component.html",
  styleUrls: ["./list.component.scss"],
  providers: [ListOrderService],
})
export class ListComponent {
  invoiceService = new InvoiceStatusService();
  invoiceStatusTypes: NgSelectItemModel[] =
    this.invoiceService.invoiceStatusSelectItems;
  invoiceStatusTypesWithAllOption: NgSelectItemModel[] =
    this.invoiceService.invoiceStatusSeleectItemsWithAllOption();

  shippingStatusSelectItems: NgSelectItemModel[] = new NgSelectCustomItems()
    .shippingStatusSelectItems;
  shippingStatusSelected: any = "";

  hidden: boolean;
  selected: any;
  lists?: ShipmentModel[];
  removeShipmentCodes: string[] = [];

  constructor(
    public service: ListOrderService,
    private router: Router,
    private toastr: ToastrService,
    private shipmentService: ShipmentService,
    private notificationService: NotificationService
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
      this.removeShipmentCodes.push(parcelCode);
    } else {
      const index = this.removeShipmentCodes.indexOf(parcelCode);
      if (index > -1) {
        this.removeShipmentCodes.splice(index, 1);
      }
    }
  }

  changeStatus(data, e) {
    if (
      e.value == InvoiceStatusTypes.new ||
      e.value == InvoiceStatusTypes.pendingConfirmation ||
      e.value == InvoiceStatusTypes.cancel
    ) {
      this.toastr.warning("Trạng thái không hợp lệ");
      return;
    }

    if (e.value == InvoiceStatusTypes.waitingForCustomerCorrection) {
      this.tranferToCustomer(data.shipmentCode);
    } else if (e.value == InvoiceStatusTypes.confirmed) {
      this.markAsConfirmed(data.shipmentCode);
    } else if (e.value == InvoiceStatusTypes.complated) {
      this.markAsComplete(data.shipmentCode);
    }
  }

  tranferToCustomer(shipmentCode: string) {
    this.notificationService
      .showConfirm(
        `Bạn có chắc chuyển sang trạng thái "Đã phản hồi, chờ xử lý"?`
      )
      .then((result) => {
        if(result.isConfirmed){
          this.shipmentService.transferToCustomer(shipmentCode).subscribe({
            next: (res) => {
              this.toastr.success("Thay đổi trạng thái thành công");
            },
            error: (err) => {
              this.service.refresh();
            },
          });
        }else{
          return;
        }
      });
  }

  markAsComplete(shipmentCode: string) {
    this.notificationService
      .showConfirm(`Bạn có chắc chuyển sang trạng thái "Đã xong"?`)
      .then((result) => {
        this.shipmentService.markAsComplete(shipmentCode).subscribe({
          next: (res) => {
            this.toastr.success("Thay đổi trạng thái thành công");
          },
          error: (err) => {
            this.service.refresh();
          },
        });
      });
  }
  markAsConfirmed(shipmentCode: string) {
    this.notificationService
      .showConfirm(`Bạn có chắc chuyển sang trạng thái "Đã tiếp nhận"?`)
      .then((result) => {
        this.shipmentService.markAsConfirmed(shipmentCode).subscribe({
          next: (res) => {
            this.toastr.success("Thay đổi trạng thái thành công");
          },
          error: (err) => {
            this.service.refresh();
          },
        });
      });
  }

  removeManyShipment() {
    if (this.removeShipmentCodes.length <= 0) {
      this.toastr.warning("Cần chọn invoice trước khi xoá");
      return;
    }

    this.notificationService
      .showConfirm(
        `Bạn chắc chắn muốn xoá ${this.removeShipmentCodes.length} invoice này chứ?`
      )
      .then((result) => {
        if (result.isConfirmed) {
          this.callServiceRemoveManyShipment();
        }
      });
  }
  callServiceRemoveManyShipment() {
    let observableBatch = [];
    this.removeShipmentCodes.forEach((x) => {
      observableBatch.push(this.shipmentService.delete(x));
    });

    forkJoin(observableBatch).subscribe({
      next: (res) => {
        this.service.refresh();
      },
      error: (err) => {
        this.toastr.error(err.message);
      },
    });
  }
}
