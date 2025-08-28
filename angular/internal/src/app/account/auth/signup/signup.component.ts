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
import { ServiceType, TicketRegisterRequestModel } from "src/app/core/models/account.models";
import { CustomerConst } from "src/app/core/common/customer.const";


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
  serviceTypes: ServiceType[] = new CustomerConst().serviceTypes
  _isShowModalSuccess = false;
  

  // set the currenr year
  year: number = new Date().getFullYear();

  // tslint:disable-next-line: max-line-length
  constructor(
    private formBuilder: UntypedFormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private userService: UserProfileService,
    private accountService: AccountService,
  ) {
    
    
  }

  confirmSuccessModal(){
    this.router.navigate(["/account/login"]);
  }

  openModelSuccess(){
    this._isShowModalSuccess = true;
  }
  closeModalSuccess(){
    this._isShowModalSuccess = false;
  }

  ngOnInit() {
    this.signupForm = this.formBuilder.group({
      companyName: ["", Validators.required],
      email: ["", [Validators.required, Validators.email]],
      address: ["", Validators.required],
      representative: ["", Validators.required],
      taxCode: ["", Validators.required],
      phoneNumber: ["", Validators.required],
      shippingPhoneNumber: ["", Validators.required],
      shippingAddress: ["", Validators.required],
    });
  }

  // convenience getter for easy access to form fields
  get f() {
    return this.signupForm.controls;
  }

  getFormData(): TicketRegisterRequestModel {
    var data = {...this.signupForm.value}
    data.serviceCode = this.serviceType;
    data.ecommerceType = this._isEnterPriseType

    var result : TicketRegisterRequestModel = {
      CustomerType: this._isEnterPriseType ? "ENTERPRISE" : "INDIVIDUAL",
      CompanyRepresentative: data.representative,
      PhoneNumber: data.phoneNumber,
      Email: data.email,
      ShippingAddress: data.shippingAddress,
      RecipientPhoneNumber: data.shippingPhoneNumber,
      CompanyAddress: data.address,
      CompanyName : data.companyName,
      TaxCode : data.taxCode
    }
    return result;

  }

  /**
   * On submit form
   */
  onSubmit() {
    this.submitted = true;
    var request = this.getFormData()
    // stop here if form is invalid
    if (false) {
      return;
    } else {
      this.accountService
        .ticketRegister(request)
        .subscribe({
          next: (data) => {
            this.openModelSuccess();
           },
           error:(error) => {
             this.error = error ? error.message : "";
           }, complete: ()=>{
            this.error = "";
           }
        });
    }
  }
}
