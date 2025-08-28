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
  selector: "app-confirm-passwordreset",
  templateUrl: "./confirm-passwordreset.component.html",
  styleUrls: ["./confirm-passwordreset.component.scss"],
})

/**
 * Reset-password component
 */
export class ConfirmPasswordresetComponent implements OnInit, AfterViewInit {
  resetForm: UntypedFormGroup;
  submitted = false;
  error = "";
  success = "";
  loading = false;
  token = "";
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
        email: ["", [Validators.required, Validators.email]],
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

    this.route.queryParams.subscribe((params) => {
      this.f["email"].setValue(params["email"]);
      this.f["email"].disable();
      this.token = params["token"];
    });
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
      .confirmResetPassword(
        this.f["email"].value,
        this.f["newPassword"].value,
        this.f["confirmPassword"].value,
        decodeURIComponent(this.token)
      )
      .subscribe({
        next: (response: any) => {
          if (response.succeeded) {
            this.router.navigate(["/account/login"]);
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
