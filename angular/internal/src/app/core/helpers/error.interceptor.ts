import { Injectable } from "@angular/core";
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
} from "@angular/common/http";
import { Observable, throwError } from "rxjs";
import { catchError } from "rxjs/operators";
import { AuthService } from "../services/auth.service";
import { Router } from "@angular/router";
import { ToastrService } from "ngx-toastr";
import {NotificationService} from "../services/notification.service";

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(private authService: AuthService, private router: Router,
    private toastrService: ToastrService,private notificationService: NotificationService) { }


  public getErrorObj(errResponse){
    if(errResponse != null && errResponse.error != null){
      return this.getErrorObj(errResponse.error)
    }else{
      return errResponse
    }
  }

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(
      catchError((errResponse) => {
        let errores = this.getErrorObj(errResponse);
        // Chỉ bắt các lỗi 401, 403, 500, 501. Còn các lỗi khác xử lý ở hàm error của subscribe

        switch (errResponse.status) {
          case 400:
            let errorObj = this.parseErrorsToArray(errores, []);
            console.log(errorObj)
            // Returns 400 (bad request) for the AbpValidationException.
            // Trong case này validationErrors sẽ có giá trị là 1 array các lỗi gồm message và members. message là nội dung lỗi, members là danh sách các trường bị lỗi.
            // Trong case này cũng sẽ có details là 1 message đã nối các message trong validationErrors thành 1 string.
            // Thế nên nếu muốn show dạng chi tiết lỗi trong từng field của form có thể trả về response này hoặc đơn giản chỉ bật popup thông báo lỗi thì có thể dùng response.error.detail.
            if(errorObj.validator == null || errorObj.validator.length == 0){
              this.notificationService.showErrorNotify(`<p class="mb-1 d-flex justify-content-center">${errorObj.message}</p>`);
              break;
            }
            let messageError: string = `<div class="text-muted text-start">`;
            if(errorObj.validator.length >= 1){
              errorObj.validator.forEach((error: any) => {
                messageError += `<p><i class="mdi mdi-circle-medium align-middle text-warning me-1"></i>${error}</p>`
              })
            }else{
              messageError += `<p class="mb-1 d-flex justify-content-center">${errorObj.validator[0]}</p>`
            }
            messageError += `</div>`
            this.notificationService.showErrorNotify(messageError, errorObj.message);
            break;
          case 401:
            // Xử lý trong jwt interceptor
            // break;
          case 403:
            // Xử lý trong handle service
            break;
          case 429:
            this.toastrService.warning("Bạn đã gửi quá nhiều yêu cầu. Hãy thư giãn và thử lại sau")
            break;

          case 500:
          case 501:
            this.toastrService.error("Lỗi hệ thống, không phải lỗi của bạn.");
            break;
          }

        return throwError(errResponse);
      })
    );
  }

private parseErrorsToArray(error, validator){
  //xử lý lỗi trong cùng của error trả về
  let errorRes;
  if(typeof(error) == "string"){
    errorRes = JSON.parse(error);
  }else{
    errorRes = error;
  }

  if(errorRes.validationErrors != null && errorRes.validationErrors.length != 0){
    errorRes.validationErrors
      .map((x)=>{
        validator.push(x.message);
      });
  }
  //đệ quy lại cho đến khi ko còn obj error bị chồng
  if(errorRes.error != null){
    return this.parseErrorsToArray(errorRes.error, validator)
  }
  if(errorRes.validationErrors.error != null){
    return this.parseErrorsToArray(error.validationErrors.error, validator)
  }
  return {"message": errorRes.message, "validator": validator}
}
}
