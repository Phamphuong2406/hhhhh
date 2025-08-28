import { Component, OnInit } from "@angular/core";
import {
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
} from "@angular/forms";

import { ActivatedRoute, Router } from "@angular/router";
import { first } from "rxjs/operators";
import { UserProfileService } from "../../../core/services/user.service";
import { AccountService } from "src/app/core/services/account.service";
import {
  ServiceType,
  TicketRegisterRequestModel,
} from "src/app/core/models/account.models";
import { CustomerConst } from "src/app/core/common/customer.const";
import { ErrorHandleService } from "src/app/core/services/error-handle.service";

@Component({
  selector: "app-signup",
  templateUrl: "./signup.component.html",
  styleUrls: ["./signup.component.scss"],
})
export class SignupComponent implements OnInit {
  signupForm: UntypedFormGroup;
  submitted = false;
  error = "";
  successmsg = false;
  serviceType: string = "AIR";
  _isEnterPriseType = true;
  _isShowModalSuccess = false;

  constructor(
    private formBuilder: UntypedFormBuilder,
    private route: ActivatedRoute,
    private errorhandler: ErrorHandleService,
    private router: Router,
    private userService: UserProfileService,
    private accountService: AccountService
  ) {}

  confirmSuccessModal() {
    this.router.navigate(["/account/login"]);
  }

  openModelSuccess() {
    this._isShowModalSuccess = true;
  }
  closeModalSuccess() {
    this._isShowModalSuccess = false;
  }

  ngOnInit() {
    this.signupForm = this.formBuilder.group({
      companyName: ["", Validators.required],
      email: ["", [Validators.required, Validators.email]],
      address: ["", Validators.required],
      representative: ["", Validators.required],
      taxCode: [""],
      phoneNumber: ["", Validators.required],
      shippingPhoneNumber: [""],
      shippingAddress: [""],
    });
  }

  // convenience getter for easy access to form fields
  get f() {
    return this.signupForm.controls;
  }

  getFormData(): TicketRegisterRequestModel {
    var data = { ...this.signupForm.value };
    data.ecommerceType = this._isEnterPriseType;

    var result: TicketRegisterRequestModel = {
      CustomerType: this._isEnterPriseType ? "ENTERPRISE" : "INDIVIDUAL",
      CompanyRepresentative: data.representative,
      PhoneNumber: data.phoneNumber,
      Email: data.email,
      ServiceCode: data.serviceCode,
      ShippingAddress: data.shippingAddress,
      RecipientPhoneNumber: data.shippingPhoneNumber,
      CompanyAddress: data.address,
      CompanyName: data.companyName,
      TaxCode: data.taxCode,
    };
    return result;
  }

  /**
   * On submit form
   */
  onSubmit() {
    this.submitted = true;
    var request = this.getFormData();
    // stop here if form is invalid
    if (false) {
      return;
    } else {
      this.accountService.ticketRegister(request).subscribe({
        next: (data) => {
          this.openModelSuccess();
        },
        error: (error) => {
          var err = this.errorhandler.parseErrorsToArray(error.error, []);
          this.error = err.message;
        },
        complete: () => {
          this.error = "";
        },
      });
    }
  }
}
