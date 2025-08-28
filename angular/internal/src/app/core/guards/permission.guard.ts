import { Injectable, inject } from "@angular/core";
import {
  ActivatedRouteSnapshot,
  Router,
  RouterStateSnapshot,
} from "@angular/router";
import { HttpErrorResponse } from "@angular/common/http";

import { Observable, of } from "rxjs";
import { tap } from "rxjs/operators";

import { PermissionService } from "../services/permission.service";

@Injectable({
  providedIn: "root",
})
export class PermissionGuard {
  protected readonly router = inject(Router);
  protected readonly permissionService = inject(PermissionService);

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> {
    let { requiredPolicy } = route.data || {};

    if (!requiredPolicy) return of(true);

    return this.permissionService.getGrantedPolicy$(requiredPolicy).pipe(
      tap((access) => {
        if (!access) {
          return of(false);
        }
      })
    );
  }
}
