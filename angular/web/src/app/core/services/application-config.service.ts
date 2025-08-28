import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, catchError, tap } from "rxjs";
import { environment } from "src/environments/environment";
import Swal from "sweetalert2";

@Injectable({
  providedIn: "root",
})
export class ApplicationConfigService {
  constructor(private httpClient: HttpClient) {}

  getAppConfig = () => {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-success",
        cancelButton: "btn btn-danger ms-2",
      },
      buttonsStyling: false,
    });

    return this.httpClient
      .get(this.url(`/api/abp/application-configuration`))
      .pipe(
        tap((config) => {
          this.set(config);
        }),
        catchError((err) => {
          swalWithBootstrapButtons.fire(
            "Cancelled",
            "Có lỗi khi kết nối với Server Dlex",
            "error"
          );
          return err;
        })
      );
  };

  getAll$(): Observable<any> {
    return new BehaviorSubject<any>(this.get());
  }

  getAll(): any {
    return this.get();
  }

  set = (config) => {
    localStorage.setItem("app_config", JSON.stringify(config));
  };

  get = () => {
    return JSON.parse(localStorage.getItem("app_config"));
  };

  url(s: string) {
    return environment.apis.default.url + s;
  }
}
