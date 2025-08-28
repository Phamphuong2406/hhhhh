import { Component } from "@angular/core";
import { Params, Router } from "@angular/router";
import { AccountService } from "src/app/core/services/account.service";
import { ActivatedRoute } from "@angular/router";
import {
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
} from "@angular/forms";
import {
  ApproveTicketRegisterRequestModel,
  CustomerType,
  RejectTicketRegisterRequestModel,
  ServiceType,
  TicketModel,
  TicketRegisterRequestModel,
} from "src/app/core/models/account.models";
import { CustomerConst } from "src/app/core/common/customer.const";
import { BaseComponent } from "../../base.component";
import { NotificationService } from "src/app/core/services/notification.service";

@Component({
  selector: "app-ticker-register-detail",
  templateUrl: "./ticker-register-detail.component.html",
  styleUrls: ["./ticker-register-detail.component.scss"],
})
export class TickerRegisterDetailComponent extends BaseComponent {
  // bread crumb items
  breadCrumbItems: Array<{}>;
  stateId: string;
  serviceType: string = "AIR";
  customerConst = new CustomerConst();
  serviceTypes: ServiceType[] = this.customerConst.serviceTypes;
  customerTypes: CustomerType[] = this.customerConst.customerTypes;
  error: string = "";
  submitted: boolean = false;
  _isShowBtnApprove = false;
  _isDisabledBtnApprove = false;
  defaultModel: TicketModel;

  form: UntypedFormGroup = this.formBuilder.group({
    companyName: [""],
    companyCode: ["", Validators.required],
    email: ["", [Validators.required, Validators.email]],
    address: [""],
    customerType: [""],
    representative: ["", Validators.required],
    taxCode: [""],
    phoneNumber: ["", Validators.required],
    recipientPhoneNumber: [""],
    shippingAddress: [""],
  });

  constructor(
    private accountService: AccountService,
    private formBuilder: UntypedFormBuilder,
    private route: ActivatedRoute,
    private notificationService: NotificationService,
    private router: Router
  ) {
    super();
    this.route.params.subscribe(
      (params: Params) => (this.stateId = params["stateId"])
    );
    this.accountService.getTicketByStateId(this.stateId).subscribe({
      next: (res) => {
        this.defaultModel = res;
        this.setFormValue(res);
      },
    });
  }

  setFormValue(model: TicketModel) {
    this.f["companyName"].setValue(model.companyName);
    this.f["email"].setValue(model.email);
    this.f["address"].setValue(model.companyAddress);
    this.f["representative"].setValue(model.companyRepresentative);
    this.f["taxCode"].setValue(model.taxCode);
    this.f["phoneNumber"].setValue(model.phoneNumber);
    this.f["recipientPhoneNumber"].setValue(model.recipientPhoneNumber);
    this.f["shippingAddress"].setValue(model.shippingAddress);
    this.f["customerType"].setValue(model.customerType);
    this._isShowBtnApprove = model.isWaitingProcess;
  }

  prepapeOverrideModel(): TicketRegisterRequestModel {
    let result: TicketRegisterRequestModel = {
      CustomerType: this.f["customerType"].value,
      CompanyName: this.f["companyName"].value,
      CompanyAddress: this.f["address"].value,
      CompanyRepresentative: this.f["representative"].value,
      TaxCode: this.f["taxCode"].value,
      PhoneNumber: this.f["phoneNumber"].value,
      Email: this.f["email"].value,
      ShippingAddress: this.f["shippingAddress"].value,
      RecipientPhoneNumber: this.f["recipientPhoneNumber"].value,
    };

    return result;
  }

  checkOnchangeDafaultValue(): boolean {
    if (this.defaultModel.customerType != this.f["customerType"].value)
      return true;
    if (this.defaultModel.companyName != this.f["companyName"].value)
      return true;
    if (this.defaultModel.companyAddress != this.f["address"].value)
      return true;
    if (
      this.defaultModel.companyRepresentative != this.f["representative"].value
    )
      return true;
    if (this.defaultModel.taxCode != this.f["taxCode"].value) return true;
    if (this.defaultModel.phoneNumber != this.f["phoneNumber"].value)
      return true;
    if (this.defaultModel.email != this.f["email"].value) return true;
    if (this.defaultModel.shippingAddress != this.f["shippingAddress"].value)
      return true;
    if (
      this.defaultModel.recipientPhoneNumber !=
      this.f["recipientPhoneNumber"].value
    )
      return true;
    return false;
  }

  onChangeCustomerType() {
    const form = this.form.controls;
    if (
      this.f["customerType"].value == this.customerConst.ENTERPRISE_CODE_CONST
    ) {
      form.companyName.setValidators(Validators.required);
      form.taxCode.setValidators(Validators.required);
      form.address.setValidators(Validators.required);
    } else {
      form.companyName.removeValidators(Validators.required);
      form.companyName.setErrors(null);
      form.taxCode.removeValidators(Validators.required);
      form.taxCode.setErrors(null);
      form.address.removeValidators(Validators.required);
      form.address.setErrors(null);
    }
  }

  ngOnInit() {}

  rejectTicket() {
    this.notificationService
      .showConfirm("Bạn chắc chắn muốn  từ chối đăng ký này?")
      .then((result) => {
        if (result.isConfirmed) {
          var request: RejectTicketRegisterRequestModel = {
            Note: "CS từ chối",
            StateId: this.defaultModel.stateId,
          };
          this.accountService.rejectTicketRegister(request).subscribe({
            next: (res) => {
              this.notificationService
                .showSuccessNotify("Từ chối đăng ký thành công")
                .then((result) => {
                  this.router.navigate(["/khach-hang/duyet-ho-so"], {
                    relativeTo: null,
                  });
                });
            },
            error: (err) => {
              this.notificationService.showErrorNotify(err.message);
            },
          });
        }
      });
  }

  // convenience getter for easy access to form fields
  get f() {
    return this.form.controls;
  }

  prepapeRequestData(): ApproveTicketRegisterRequestModel {
    const form = this.form.value;
    const r: ApproveTicketRegisterRequestModel = {
      CustomerCode: form.companyCode,
      StateId: this.stateId,
      Note: "",
    };
    if (this.checkOnchangeDafaultValue()) {
      r.OverrideData = this.prepapeOverrideModel();
    }
    return r;
  }

  validateRequestData(model: ApproveTicketRegisterRequestModel): boolean {
    let result = true;
    if (!this.checkRequiredForm(this.form)) result = false;

    return result;
  }

  onSubmit() {
    this.submitted = true;
    var data = this.prepapeRequestData();
    if (!this.validateRequestData(data)) {
      return;
    }
    this._isDisabledBtnApprove = true;
    this.accountService.approveTicketRegister(data).subscribe({
      next: (res: string) => {
        if (res == "success") {
          this._isShowBtnApprove = false;
          this._isDisabledBtnApprove = false;
          this.notificationService
            .showNotify(
              "Chúc mừng chốt khách.",
              null,
              "./assets/images/icon/yeah.png",
              "Yêu mình quá nạ &#60;3"
            )
            .then((result) => {
              this.router.navigate(["/khach-hang/duyet-ho-so"], {
                relativeTo: null,
              });
            });
        }
      },
      error: (err) => {
        this.error = err.message;
        this._isDisabledBtnApprove = false;
      },
    });
  }
}
