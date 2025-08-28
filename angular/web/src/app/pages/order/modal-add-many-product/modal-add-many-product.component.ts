import { Component, ElementRef, ViewChild } from "@angular/core";
import { isEmpty } from "lodash";
import { BsModalRef } from "ngx-bootstrap/modal";
import { ToastrService } from "ngx-toastr";
import {
  ShipmentImportManyProductDetailModel,
  ShipmentImportManyProductRequestModel,
} from "src/app/core/models/shipment-product.models";
import { ErrorHandleService } from "src/app/core/services/error-handle.service";
import { ShipmentService } from "src/app/core/services/shipment.service";

@Component({
  selector: "app-modal-add-many-product",
  templateUrl: "./modal-add-many-product.component.html",
  styleUrls: ["./modal-add-many-product.component.scss"],
})
export class ModalAddManyProductComponent {
  shipmentCode: string;
  parcelCode: string;
  isAddByJanCode: boolean = false;
  _contentText: string;
  @ViewChild("inputAddManyProduct") inputAddManyProduct: ElementRef;
  onClose: () => {};
  onSuccess: () => {};
  onCancel: () => {};
  constructor(
    public bsModalRef: BsModalRef,
    private shipmentService: ShipmentService,
    private toastr: ToastrService,
    private errorHandleService: ErrorHandleService
  ) {}

  close() {
    this.bsModalRef.hide();
    if (this.onClose) {
      this.onClose();
    }
  }

  onOpenModal() {
    this.focusInputAddMany();
  }

  focusInputAddMany() {
    this.inputAddManyProduct.nativeElement.focus();
  }

  changeSelectTab(isAddByJanCode: boolean) {
    this.isAddByJanCode = isAddByJanCode;
    this.focusInputAddMany();
  }

  cancel() {
    this.close();
    if (this.onCancel) {
      this.onCancel();
    }
  }

  submit() {
    var request = this.prepareRequest();
    if (!request) return;
    this.callServiceImportManyProduct(request);
  }

  callServiceImportManyProduct(request: ShipmentImportManyProductRequestModel) {
    this.shipmentService.importManyProduct(request).subscribe({
      next: (res) => {
        this.toastr.success(
          `Thêm nhiều thành công ${request.items.length} sản phẩm`
        );
        if (this.onSuccess) {
          this.onSuccess();
        }
        this.close();
      },
      error: (err) => {
        this.errorHandleService.catch(err);
      },
    });
  }

  prepareRequest(): ShipmentImportManyProductRequestModel {
    if (isEmpty(this._contentText)) {
      this.toastr.warning("Bạn cần nhập thông tin sản phẩm muốn thêm");
      return null;
    }

    var result: ShipmentImportManyProductRequestModel = {
      byJanCode: this.isAddByJanCode,
      shipmentCode: this.shipmentCode,
      parcelCode: this.parcelCode,
      items: [],
    };

    let items = this._contentText.split("\n");
    if (items.length <= 0) {
      this.toastr.warning("Bạn cần nhập thông tin sản phẩm muốn thêm");
      return null;
    }

    for (let i = 0; i < items.length; i++) {
      const x = items[i];
      //let arr = x.split(" ");
      let arr = x.split(/\s+/g);
      //đoạn này arr sẽ cắt "" và tab => trả ra 1 mảng
      let quantity: number = 1;
      let name = x;
      if (arr.length > 1) {
        let q = arr.pop();
        quantity = Number(q) || 1;
        if (!isNaN(Number(q))) {
          name = arr.join(" ");
        }
      }
      if (isEmpty(name)) continue;

      var item: ShipmentImportManyProductDetailModel = {
        searchTerm: name.trim(),
        quantity: quantity,
      };

      result.items.push(item);
    }
    return result;
  }

  //đoạn này là hủy tabs defaul của sự kiện add khoảng tab
  handleTabIndent(event: KeyboardEvent): void {
    const indent = "     "; // 5 spaces for indentation
    if (event.key === "Tab") {
      event.preventDefault();
      const textarea = event.target as HTMLTextAreaElement;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      textarea.value =
        textarea.value.substring(0, start) +
        indent +
        textarea.value.substring(end);
      textarea.selectionStart = textarea.selectionEnd = start + indent.length;
      // Dispatch an input event to ensure Angular recognizes the change
      textarea.dispatchEvent(new Event("input"));
    }
  }
}
