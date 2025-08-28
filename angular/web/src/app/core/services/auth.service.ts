import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
import {BehaviorSubject, Observable, of, throwError} from "rxjs";
import {catchError, map} from "rxjs/operators";

import { User } from "../models/auth.models";

import { environment } from "src/environments/environment";
import { Router } from "@angular/router";
import * as _ from "lodash";
import {ToastrService} from "ngx-toastr";
import {RouteHelperService} from "../routes/route-helper.service";

@Injectable({ providedIn: "root" })
export class AuthService {
  public currentUserSubject: BehaviorSubject<User>;
  public currentUser: Observable<User>;
  private CURRENT_USER_LOCALSTORAGE = "currentUser"

  constructor(private http: HttpClient, private router: Router, private toastrService: ToastrService,private routeHelperService: RouteHelperService) {
    this.currentUserSubject = new BehaviorSubject<User>(
      JSON.parse(localStorage.getItem(this.CURRENT_USER_LOCALSTORAGE))
    );
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): User {
    return this.currentUserSubject.value;
  }

  url(s: string) {
    return environment.oAuthConfig.issuer + s;
  }

  login(email: string, password: string) {
    const body = new HttpParams()
      .set('username', email)
      .set('password', password)
      .set('client_id', environment.oAuthConfig.clientId)
      .set('grant_type', 'password')
      .set('scope', environment.oAuthConfig.scope);

    const header = new HttpHeaders().set(
      'Content-Type',
      'application/x-www-form-urlencoded'
    );

    return this.http
      .post<any>(this.url('/connect/token'), body.toString(), {
        headers: header
      })
      .pipe(
        map((response) => {
          // login successful if there's a jwt token in the response
          if (response && response.access_token) {
            let expiresIn = new Date().getTime() + (response.expires_in * 1000);
            this.setCurrentUser({
              accessToken: response.access_token,
              refreshToken: response.refresh_token,
              accessTokenExpires: expiresIn
            });

            console.log('AccessToken',new Date(expiresIn));
          }

          return response;
        })
      );
  }

  isTokenExpired(): boolean {
    const expirationTime = this.currentUserValue?.accessTokenExpires;
    if (!expirationTime) {
      return true;
    }
    return new Date().getTime() > +expirationTime;
  }


  refreshToken() {
    let user = this.currentUserValue;
    if (_.isNull(user) || _.isUndefined(user)) {
      return throwError(false);
    }

    const body = new URLSearchParams();
    if (_.isEmpty(user.refreshToken)) {
      return throwError(false);
    }
    body.set('grant_type', 'refresh_token');
    body.set('client_id', environment.oAuthConfig.clientId);
    body.set('refresh_token', user.refreshToken);

    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded',
      'Ignore-Loader': 'true'
    });

    return this.http.post(this.url('/connect/token'), body.toString(), {headers}).pipe(
      map((res: any) => {
        if (res && res.access_token && res.refresh_token) {
          user.refreshToken = res.refresh_token;
          user.accessToken = res.access_token;
          user.accessTokenExpires = new Date().getTime() + (res.expires_in * 1000);

          console.log('refreshToken',new Date(user.accessTokenExpires));
          this.setCurrentUser(user);
          return true;
        }
        return throwError(false);
      })
    );
  }

  tryRefreshToken() {
    let user = this.currentUserValue;
    if (_.isNull(user) || _.isUndefined(user)) { return }
    return this.refreshToken().pipe(catchError(() => {
      this.logout();
      this.routeHelperService.accountRoutes.navigateToLogin();
      this.toastrService.error('Phiên đăng nhập đã hết hạn.');
      return throwError(false);
    }));

  }

  setCurrentUser(user: User) {
    // store user details and jwt token in local storage to keep user logged in between page refreshes
    localStorage.setItem('currentUser', JSON.stringify(user));
    this.currentUserSubject.next(user);
  }

  logout() {
    // remove user from local storage to log user out
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
  }
}

