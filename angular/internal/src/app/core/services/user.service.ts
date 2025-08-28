import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";

import { User } from "../models/auth.models";
import { environment } from "src/environments/environment";

@Injectable({ providedIn: "root" })
export class UserProfileService {
  constructor(private http: HttpClient) {}

  getProfile(): any {
    return this.http.get(this.url("/api/account/my-profile"));
  }

  register(user: User) {
    return this.http.post(`/users/register`, user);
  }

  resetPassword(email: string) {
    return this.http.post(
      this.url(
        `/api/app/account-extend/reset-password?email=${email}&returnUrl=${
          environment.baseUrl + "/account/confirm-reset-password"
        }`
      ),
      {}
    );
  }

  confirmResetPassword(
    email: string,
    newPassword: string,
    confirmPassword: string,
    token: string
  ) {
    return this.http.post(
      this.url("/api/app/account-extend/confirm-reset-password"),
      {
        token: token,
        email: email,
        password: newPassword,
        confirmPassword: confirmPassword,
      }
    );
  }

  changePassword(currentPassword: string, newPassword: string) {
    return this.http.post(
      this.url(
        `/api/app/account-extend/change-password?currentPassword=${currentPassword}&newPassword=${newPassword}`
      ),
      {}
    );
  }

  url(s: string) {
    return environment.apis.default.url + s;
  }
}
