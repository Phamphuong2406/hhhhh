import { Component } from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { ShipmentUploadInvoiceExcelRequestModel, ShipmentUploadProductExcelRequestModel } from 'src/app/core/models/shipment-product.models';
import { ErrorHandleService } from 'src/app/core/services/error-handle.service';
import { NotificationService } from 'src/app/core/services/notification.service';
import { ShipmentService } from 'src/app/core/services/shipment.service';

@Component({
  selector: 'app-modal-upload-file-inv',
  templateUrl: './modal-upload-file-inv.component.html',
  styleUrls: ['./modal-upload-file-inv.component.scss']
})
export class ModalUploadFileInvComponent {
  shipmentCode: string;
  parcelCode: string;
  fileName;
  file

  onClose: () => {};
  onSuccess: () => {};
  onCancel: () => {};
  constructor(public bsModalRef: BsModalRef,
     private notificationService: NotificationService,
      private shipmentService: ShipmentService,
       private toastr: ToastrService,
       private errorHandleService: ErrorHandleService) {

  }

  async onChangeInputUploadFileValue(e) {
    let input = e.target
    let file = input.files[0]
    if (!file) {
      return
    }
    var ext = file.name.split('.').pop()
    if (ext != "xlsx") {
      this.notificationService.showErrorNotify("File không hợp lệ!").then(r => {
        input.type = "text";
        input.type = "file";
        this.fileName = null;
      })
    }

    this.fileName = file.name
    this.file = file;
  }

  async callServiceUploadExcel() {
    let request = await this.prepapeRequest();
    this.shipmentService.uploadShipmentExcel(request).subscribe({
      next: (res) => {
        if (this.onSuccess) {
          this.onSuccess();
        }
        this.toastr.success(`Thêm Invoice thành công`);
        this.close()
        if (res.errors?.length > 0) {
          let templateMes = `<p>Upload Invoice thành công</p>`;
          templateMes += `<p class="text-start">Lưu ý:</p>`;
          res.errors.forEach(mes=> {
            templateMes += `<p class="text-start">- ${mes}</p>`
          })

          this.notificationService.showErrorNotify(templateMes, "Cảnh báo")
        }
      },

      error: (err) => { 
        if(err.error != null && err.error != undefined && err.error?.error?.message != null && err.error?.error?.message != undefined){
          this.errorHandleService.catch(err);
        }else{
          this.notificationService.showErrorNotify(err.message)
        }
      }
    })
  }

  async prepapeRequest(): Promise<ShipmentUploadInvoiceExcelRequestModel> {
    let base64 = await this.convertToBase64() as string
    var base64String = base64.split(',')[1];
    //Tạm thời fix cứng ServiceCode là AIR vì mới chỉ có 1 loại dịch vụ
    var result: ShipmentUploadInvoiceExcelRequestModel = {
      base64String : base64String,
      serviceCode: "AIR"
    }
    return result;

  }

  convertToBase64() {
    let result = new Promise((res, rej) => {
      const reader = new FileReader();
      reader.readAsDataURL(this.file);
      reader.onload = () => res(reader.result);
      reader.onerror = rej;
    })
    return result;
  }

  selectFile() {
    document.getElementById("input-upload-file").click()
  }

  close() {
    this.bsModalRef.hide()
    if (this.onClose) {
      this.onClose()
    }
  }

  cancel() {
    this.close()
    if (this.onCancel) {
      this.onCancel()
    }
  }

  submit() {
    this.callServiceUploadExcel();
    
  }
}
