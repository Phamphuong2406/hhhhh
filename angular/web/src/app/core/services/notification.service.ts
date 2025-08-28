import { Injectable } from "@angular/core";
import { isEmpty } from "lodash";
import Swal, { SweetAlertOptions, SweetAlertResult } from "sweetalert2";

@Injectable({
  providedIn: "root",
})
export class NotificationService {
  private defaultOptions: SweetAlertOptions = {
    imageHeight: 100,
    showCloseButton: true,
    allowOutsideClick: false,
    showCancelButton: false,
    confirmButtonText: "Xác nhận",
    cancelButtonText: "Huỷ",
    buttonsStyling: false,
    focusConfirm: false,
    customClass: {
      confirmButton: "btn btn-xl btn-outline-p",
      cancelButton: "btn btn-xl btn-outline-p",
    },
  };
  constructor() {}

  public showConfirm(
    mes: string,
    title?: string,
    imageUrl: string = null,
    confirmButtonText: string = null,
    cancelButtonText: string = null
  ): Promise<SweetAlertResult<any>> {
    var options = this.defaultOptions;
    options.icon = null;
    options.html = mes;
    options.showCancelButton = true;
    options.imageUrl = "./assets/images/icon/question.png";
    if (!isEmpty(title)) {
      options.title = title;
    } else {
      options.title = null;
    }
    if (!isEmpty(imageUrl)) {
      options.imageUrl = imageUrl;
    }
    if (!isEmpty(confirmButtonText)) {
      options.confirmButtonText = confirmButtonText;
    }
    if (!isEmpty(cancelButtonText)) {
      options.cancelButtonText = cancelButtonText;
    }
    return Swal.fire(options);
  }

  public showNotify(
    mes: string,
    title?: string,
    imageUrl: string = null,
    confirmButtonText: string = null
  ): Promise<SweetAlertResult<any>> {
    var options = this.defaultOptions;
    options.html = mes;
    options.icon = null;
    options.showCancelButton = false;
    if (!isEmpty(title)) {
      options.title = title;
    } else {
      options.title = null;
    }
    if (!isEmpty(imageUrl)) {
      options.imageUrl = imageUrl;
    }
    if (!isEmpty(confirmButtonText)) {
      options.confirmButtonText = confirmButtonText;
    }
    return Swal.fire(options);
  }

  public showSuccessNotify(
    mes: string,
    title?: string,
    imageUrl: string = null,
    confirmButtonText: string = null
  ): Promise<SweetAlertResult<any>> {
    let options = this.defaultOptions;
    options.html = mes;
    options.icon = null;
    options.imageUrl = "./assets/images/icon/tick.png";
    options.showCancelButton = false;
    if (!isEmpty(title)) {
      options.title = title;
    } else {
      options.title = null;
    }
    if (!isEmpty(imageUrl)) {
      options.imageUrl = imageUrl;
    }
    if (!isEmpty(confirmButtonText)) {
      options.confirmButtonText = confirmButtonText;
    }
    return Swal.fire(options);
  }

  public showErrorNotify(
    mes: string,
    title?: string,
    imageUrl: string = null,
    confirmButtonText: string = null
  ): Promise<SweetAlertResult<any>> {
    let options = this.defaultOptions;
    options.html = mes;
    options.imageUrl = null;
    options.showCancelButton = false;
    if (!isEmpty(title)) {
      options.title = title;
    } else {
      options.title = null;
    }
    if (!isEmpty(imageUrl)) {
      options.imageUrl = imageUrl;
    } else {
      options.icon = "error";
    }
    if (!isEmpty(confirmButtonText)) {
      options.confirmButtonText = confirmButtonText;
    }
    return Swal.fire(options);
  }
}
