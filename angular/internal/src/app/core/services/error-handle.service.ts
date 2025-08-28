import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { ToastrService } from "ngx-toastr";
import { AuthService } from "./auth.service";
import { NotificationService } from "./notification.service";

@Injectable({
  providedIn: "root",
})
export class ErrorHandleService {
  constructor(
    private authService: AuthService,
    private router: Router,
    private notificationService: NotificationService,
    private toastrService: ToastrService
  ) {}

  catch(errResponse) {
    console.log("[ErrorHandleService][catch]: ", errResponse);
    //error trả về là string ==> parse lại thành Json
    const response = errResponse.error;
    var errorObj = this.parseErrorsToArray(response, []);

    // ref: https://docs.abp.io/en/abp/latest/Exception-Handling#http-status-code-mapping

    switch (errResponse.status) {
      case 401:
        // Đã xử lý ở intercepter
        break;
      case 400:
        // Đã xử lý ở intercepter
        break;
      case 403:
        // Status này sẽ có 2 case.
        // 1 là khi user không có quyền truy cập vào 1 api nào đó.
        // 2 là khi server throw IBusinessException

        let errObj;
        if (typeof response == "string") {
          errObj = JSON.parse(response);
        } else {
          errObj = response;
        }

        if (errObj && errObj.error) {
          // Ở case này có 2 thứ cần lưu ý là code và message. Code là mã lỗi, message là nội dung lỗi.
          // Thế nên để cho đẹp nhất thì nên thiết kế 1 modal popup riêng để hiển thị lỗi này.
          // Dòng trên là nội dung lỗi
          // Dòng dưới là mã lỗi
          if (errObj.error.code == "JvlPortal:99999") {
            let messageError: string = `<div class="text-muted ${errorObj.validator.length >= 1 ? "text-start" : ""}">`;
            if(errorObj.validator.length >= 1){
              errorObj.validator.forEach(error => {
                messageError += `<p class="mb-0"><i class="mdi mdi-circle-medium align-middle text-warning me-1"></i>${error}</p>`
              })
            }else{
              messageError += `<p class="mb-1 d-flex justify-content-center" style="white-space: pre-wrap;">${errorObj.message}</p>`
            }
            messageError += `</div>`
            this.notificationService.showErrorNotify(messageError);
          } else {
            this.toastrService.error(
              `${errObj.error.message}. \r\n Mã tham chiếu: ${errObj.error.code}`
            );
          }
          // Ngoài ra trong response cũng có thể có data.
          // Tùy vào từng yêu cầu cụ thể có thể sử dụng data này để tùy biến UI.
          // Trả về response để có thể catch ở component
        } else {
          // hiển thị message cho case 1
          this.toastrService.error(
            "Bạn không có quyền truy cập vào chức năng này."
          );
        }
        break;
      case 404:
        this.toastrService.error(`${errorObj.message}`);
        break;
      case 429:
      case 501:
      case 500:
        // Đã xử lý ở intercepter
        break;
      default:
        if(errorObj.validator == null || errorObj.validator.length == 0){
          this.notificationService.showErrorNotify(`<p class="mb-1 d-flex justify-content-center">${errorObj.message}</p>`);
          break;
        }
        var messageError: string = `<div class="text-muted ${errorObj.validator.length >= 1 ? "text-start" : ""}">`;
        if(errorObj.validator.length >= 1){
          errorObj.validator.forEach(error => {
            messageError += `<p><i class="mdi mdi-circle-medium align-middle text-warning me-1"></i>${error}</p>`
          })
        }else{
          messageError += `<p class="mb-1 d-flex justify-content-center">${errorObj.validator[0]}</p>`
        }
        messageError += `</div>`
        this.notificationService.showErrorNotify(messageError, errorObj.message);
        break;
    }
  }

  public parseErrorsToArray(error, validator){
    try {
      let errorRes;
      if(typeof(error) == "string"){
        errorRes = JSON.parse(error);
      }else{
        errorRes = error;
      }


      //xử lý lỗi trong cùng của error trả về
      if(errorRes.validationErrors != null && errorRes.validationErrors.length != 0){
        errorRes.validationErrors
          .map((x)=>{
            validator.push(x.message);
          });
        if(errorRes.validationErrors["error"] != null && errorRes.validationErrors["error"] != undefined){
          return this.parseErrorsToArray(errorRes.validationErrors.error, validator)
        }
      }
      //đệ quy lại cho đến khi ko còn obj error bị chồng
      if(errorRes["error"] != null && errorRes["error"] != undefined){
        return this.parseErrorsToArray(errorRes.error, validator)
      }

      return {"message": errorRes.message, "validator": validator}
    }catch {
      return {"message": "Đã có lỗi xảy ra", "validator": null,}
    }

  }
}
