import { Component, OnInit } from "@angular/core";
import {
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
} from "@angular/forms";

import { AuthService } from "../../../core/services/auth.service";

import { ActivatedRoute, Router } from "@angular/router";
import { RouteHelperService } from "src/app/core/routes/route-helper.service";

import { environment } from "../../../../environments/environment";
import { UserProfileService } from "src/app/core/services/user.service";
import { ApplicationConfigService } from "src/app/core/services/application-config.service";
import { AccountService } from "src/app/core/services/account.service";
import { ToastrService } from "ngx-toastr";
import { ErrorHandleService } from "src/app/core/services/error-handle.service";

@Component({
  selector: "app-login",
  templateUrl: "./login.component.html",
  styleUrls: ["./login.component.scss"],
})

/**
 * Login component
 */
export class LoginComponent implements OnInit {
  loginForm: UntypedFormGroup;
  getOtpForm: UntypedFormGroup;
  submitted = false;
  error = "";
  getOtpError = "";
  _email = "";
  returnUrl: string;
  isShowConfirmFormModal = false;
  isDisabledBtnGetOtp = false;
  // set the currenr year
  year: number = new Date().getFullYear();

  // tslint:disable-next-line: max-line-length
  constructor(
    private formBuilder: UntypedFormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService,
    private errorhandler: ErrorHandleService,
    private accountService: AccountService,
    private routerHelper: RouteHelperService,
    private userProfileService: UserProfileService,
    private toastr: ToastrService,
    private applicationConfigService: ApplicationConfigService
  ) {}

  ngOnInit() {
    this.loginForm = this.formBuilder.group({
      email: ["", [Validators.required, Validators.email]],
      otp: "",
    });

    this.getOtpForm = this.formBuilder.group({
      email: ["", [Validators.required, Validators.email]],
    });

    // reset login status
    // this.authenticationService.logout();
    // get return url from route parameters or default to '/'
    // tslint:disable-next-line: no-string-literal
    this.returnUrl = this.route.snapshot.queryParams["returnUrl"] || "/";

    // if (!environment.production) {
    //   this.f["email"].setValue("admin");
    //   this.f["password"].setValue("1q2w3E*");
    // }
  }

  // convenience getter for easy access to form fields
  get f() {
    return this.loginForm.controls;
  }

  getOtp() {
    this._email = this.getOtpForm.value.email;
    this.loginForm.controls["email"].setValue(this._email);
    this.isDisabledBtnGetOtp = true;
    this.accountService.generatePasswordlessToken(this._email).subscribe({
      next: (response) => {
        console.log("response", response);

        if (!environment.production) {
          this.loginForm.controls["otp"].setValue(response);
        }

        this.isShowConfirmFormModal = true;
      },
      error: (error) => {
        this.isDisabledBtnGetOtp = false;
        var err = this.errorhandler.parseErrorsToArray(error.error, []);
        this.getOtpError = err.message;
      },
      complete: () => {
        this.isDisabledBtnGetOtp = false;
      },
    });
  }

  /**
   * Form submit
   */
  onSubmit() {
    this.submitted = true;

    // stop here if form is invalid
    if (this.loginForm.invalid) {
      return;
    } else {
      this.authService.login(this.f.email.value, this.f.otp.value).subscribe({
        next: async (data) => {
          await this.applicationConfigService.getAppConfig().toPromise();
          await this.getCurrentUser();
          this.routerHelper.accountRoutes.navigateToDasboard();
        },
        error: (error) => {
          this.error = "Đăng nhập không thành công";
          this.toastr.error(this.error);
        },
      });
    }
  }
  async getCurrentUser(): Promise<void> {
    let profile = await this.userProfileService.getProfile().toPromise();
    const currentUser = this.authService.currentUserValue;
    currentUser.email = profile.email;
    currentUser.username = profile.userName;
    currentUser.firstName = profile.name;
    currentUser.lastName = profile.surname;
    currentUser.hasEcommerceFeature = profile.hasEcommerceFeature;
    currentUser.customerCode = profile.code;
    this.authService.setCurrentUser(currentUser);
  }
}
