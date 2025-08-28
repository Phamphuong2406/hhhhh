import { Component, OnInit, AfterViewInit } from "@angular/core";
import {
  AbstractControl,
  UntypedFormBuilder,
  UntypedFormGroup,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { UserProfileService } from "src/app/core/services/user.service";

@Component({
  selector: "app-change-password",
  templateUrl: "./change-password.component.html",
  styleUrls: ["./change-password.component.scss"],
})

/**
 * Reset-password component
 */
export class ChangePasswordComponent implements OnInit, AfterViewInit {
  resetForm: UntypedFormGroup;
  submitted = false;
  error = "";
  success = "";
  loading = false;
  // set the currenr year
  year: number = new Date().getFullYear();

  // tslint:disable-next-line: max-line-length
  constructor(
    private formBuilder: UntypedFormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private userProfileService: UserProfileService
  ) {}

  ngOnInit() {
    this.resetForm = this.formBuilder.group(
      {
        currentPassword: [
          "",
          [
            Validators.required,
            Validators.pattern(
              /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/
            ),
          ],
        ],
        newPassword: [
          "",
          [
            Validators.required,
            Validators.pattern(
              /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/
            ),
          ],
        ],
        confirmPassword: [
          "",
          [
            Validators.required,
            Validators.pattern(
              /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/
            ),
          ],
        ],
      },
      { validators: this.checkPasswordMatchs }
    );
  }

  ngAfterViewInit() {}

  // convenience getter for easy access to form fields
  get f() {
    return this.resetForm.controls;
  }

  /**
   * On submit form
   */
  onSubmit() {
    this.success = "";
    this.submitted = true;

    // stop here if form is invalid
    if (this.resetForm.invalid) {
      return;
    }

    this.userProfileService
      .changePassword(
        this.f["currentPassword"].value,
        this.f["newPassword"].value
      )
      .subscribe({
        next: (response: any) => {
          if (response.succeeded) {
            // this.router.navigate(["/account/login"]);
            this.success = "Cập nhật mật khẩu thành công";
          } else {
            this.error = response.errors[0].description;
          }
        },
        error: () => {
          this.error = "Somethime went wrong";
        },
        complete: () => {},
      });
  }

  checkPasswordMatchs: ValidatorFn = (
    group: AbstractControl
  ): ValidationErrors | null => {
    let pass = group?.get("newPassword")?.value;
    let confirmPass = group?.get("confirmPassword")?.value;
    return pass === confirmPass ? null : { notSame: true };
  };
}
