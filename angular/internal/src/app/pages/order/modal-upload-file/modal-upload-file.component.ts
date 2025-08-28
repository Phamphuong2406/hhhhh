import { Component } from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { ShipmentUploadProductExcelRequestModel } from 'src/app/core/models/shipment-product.models';
import { ErrorHandleService } from 'src/app/core/services/error-handle.service';
import { NotificationService } from 'src/app/core/services/notification.service';
import { ShipmentService } from 'src/app/core/services/shipment.service';

@Component({
  selector: 'app-modal-upload-file',
  templateUrl: './modal-upload-file.component.html',
  styleUrls: ['./modal-upload-file.component.scss']
})
export class ModalUploadFileComponent {
  shipmentCode: string;
  parcelCode: string;
  fileName;
  file;

  onClose: () => {};
  onSubmit: () => {};
  onCancel: () => {};
  refeshData: () =>{};
  constructor(
    public bsModalRef: BsModalRef,
    private notificationService: NotificationService,
    private shipmentService: ShipmentService,
    private toastr: ToastrService,
    private errorHandleService: ErrorHandleService
  ) {}

  async onChangeInputUploadFileValue(e) {
    let input = e.target;
    let file = input.files[0];
    if (!file) {
      return;
    }
    var ext = file.name.split(".").pop();
    if (ext != "xlsx") {
      this.notificationService
        .showErrorNotify("File không hợp lệ!")
        .then((r) => {
          input.type = "text";
          input.type = "file";
          this.fileName = null;
        });
    }

    this.fileName = file.name;
    this.file = file;
  }

  async callServiceUploadExcel() {
    let request = await this.prepapeRequest();
    // this.shipmentService.uploadProductExcel(request).subscribe({
    //   next: (res) => {
    //     if (res.isSuccess) {
    //       this.toastr.success(`Thêm thành công ${res.successCount}`);
    //       this.refeshData(), this.close();
    //     }
    //     if (res.errorRows?.length > 0) {
    //       this.toastr.warning(
    //         `Những dòng dữ liệu không phù hợp để thêm sản phẩm: ${res.errorRows.join(
    //           ", "
    //         )} `
    //       );
    //     }
    //   },

    //   error: (err) => {
    //     this.errorHandleService.catch(err);
    //   },
    // });
  }

  async prepapeRequest(): Promise<ShipmentUploadProductExcelRequestModel> {
    let base64 = (await this.convertToBase64()) as string;
    var dataAfterBase64 = base64.split(",")[1];
    var result: ShipmentUploadProductExcelRequestModel = {
      shipmentCode: this.shipmentCode,
      parcelCode: this.parcelCode,
      base64String: dataAfterBase64,
    };
    return result;
  }

  convertToBase64() {
    let result = new Promise((res, rej) => {
      const reader = new FileReader();
      reader.readAsDataURL(this.file);
      reader.onload = () => res(reader.result);
      reader.onerror = rej;
    });
    return result;
  }

  selectFile() {
    document.getElementById("input-upload-file").click();
  }

  close() {
    this.bsModalRef.hide();
    if (this.onClose) {
      this.onClose();
    }
  }

  cancel() {
    this.close();
    if (this.onCancel) {
      this.onCancel();
    }
  }

  submit() {
    this.callServiceUploadExcel();
    if (this.onSubmit) {
      this.onSubmit();
    }
  }
}
