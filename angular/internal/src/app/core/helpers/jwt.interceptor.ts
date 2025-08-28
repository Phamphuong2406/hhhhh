import { Injectable } from "@angular/core";
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse,
} from "@angular/common/http";
import { Observable, throwError } from "rxjs";

import { AuthService } from "../services/auth.service";
import { catchError, switchMap } from "rxjs/operators";
import { RouteHelperService } from "../routes/route-helper.service";
import { ToastrService } from "ngx-toastr";

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
  constructor(
    private authService: AuthService,
    private routeHelperService: RouteHelperService,
    private toastrService: ToastrService
  ) {}

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    // add authorization header with jwt token if available
    const currentUser = this.authService.currentUserValue;
    if (currentUser && currentUser.accessToken) {
      request = request.clone({
        setHeaders: {
          Authorization: `Bearer ${currentUser.accessToken}`,
        },
      });
    }
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401) {
          // Token expired, try to refresh
          return this.authService.tryRefreshToken().pipe(
            switchMap(() => {
              const newReq = request.clone({
                setHeaders: {
                  Authorization: `Bearer ${this.authService.currentUserValue.accessToken}`,
                },
              });
              return next.handle(newReq);
            })
          );
        } else if (error.status === 403) {
          this.toastrService.error(
            "Bạn không có quyền thực hiện hành động này"
          );
        }
        return throwError(error);
      })
    );
  }
}
