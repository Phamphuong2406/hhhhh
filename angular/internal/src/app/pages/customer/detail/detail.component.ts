import { Component } from "@angular/core";
import {
  AbstractControl,
  FormControl,
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
} from "@angular/forms";
import { ActivatedRoute, Params, Router } from "@angular/router";
import { isArray, isEmpty } from "lodash";
import { Toast, ToastrService } from "ngx-toastr";
import { BaseComponent } from "src/app/pages/base.component";
import { CustomerConst } from "src/app/core/common/customer.const";
import {
  AccountModel,
  ApproveTicketRegisterRequestModel,
  ApproveTicketUpdateRequestModel,
  CreateUpdateAccountRequestModel,
  CreateUpdateSubAccountRequestModel,
  CustomerType,
  RejectTicketRegisterRequestModel,
  RejectTicketUpdateRequestModel,
  ServiceType,
  SubAccountModel,
  TicketModel,
  TicketRegisterRequestModel,
  TicketUpdateModel,
  UpdateFormInfoModel,
  UpdateInfoTicketTypes,
} from "src/app/core/models/account.models";
import { AccountService } from "src/app/core/services/account.service";
import { NotificationService } from "src/app/core/services/notification.service";
import { el } from "@fullcalendar/core/internal-common";

@Component({
  selector: "app-detail",
  templateUrl: "./detail.component.html",
  styleUrls: ["./detail.component.scss"],
})
export class DetailComponent extends BaseComponent {
  CUSTOM_FORM_HAS_UPDATE = "hasUpdate";
  CUSTOM_FORM_STATE_ID = "stateId";
  CUSTOM_FORM_OLD_VALUE = "oldValue";

  customerCode: string;
  //customerUpdateInfo: UpdateFormInfoModel = new UpdateFormInfoModel();
  defaultModel: AccountModel;
  customerConst = new CustomerConst();
  customerTypes: CustomerType[] = this.customerConst.customerTypes;

  updateInfoTicketTypes = new UpdateInfoTicketTypes();
  error: string = "";
  listTicketUpdate: TicketUpdateModel[];
  subAccounts: SubAccountModel[];
  subAccountFormSubmitted: boolean = false;
  submitted: boolean = false;
  _isShowBtnApprove = false;
  _isDisabledBtnAddSubAccount = false;
  _isShowSubAccountModal = false;

  form: UntypedFormGroup = this.formBuilder.group({
    companyName: [""],
    companyCode: [{ value: "", disabled: true }, Validators.required],
    email: [
      { value: "", disabled: true },
      [Validators.required, Validators.email],
    ],
    address: [""],
    customerType: [{ value: "", disabled: true }],
    representative: ["", Validators.required],
    taxCode: [{ value: "", disabled: true }],
    phoneNumber: ["", Validators.required],
    recipientPhoneNumber: [""],
    shippingAddress: [""],
  });

  subAccountForm: UntypedFormGroup = this.formBuilder.group({
    email: ["", [Validators.required, Validators.email]],
    displayName: ["", Validators.required],
  });

  constructor(
    private accountService: AccountService,
    private formBuilder: UntypedFormBuilder,
    private route: ActivatedRoute,
    private toart: ToastrService,
    private notifiactionService: NotificationService,
    private router: Router
  ) {
    super();
    this.route.params.subscribe(
      (params: Params) => (this.customerCode = params["customerCode"])
    );
    this.getCustomerDetail();
  }

  getCustomerDetail() {
    this.accountService.getDetaiCustomerByCode(this.customerCode).subscribe({
      next: (res) => {
        this.defaultModel = res;
        this.setFormValue(res);
        this.getSubAccount();
        if (res.hasUpdateRequest) {
          this.getListUpdate();
        }
      },
    });
  }

  ngOnInit() {}

  get f() {
    return this.form.controls;
  }

  setFormValue(model: AccountModel) {
    this.f["companyName"].setValue(model.companyName);
    this.f["companyCode"].setValue(model.code);
    this.f["email"].setValue(model.email);
    this.f["address"].setValue(model.companyAddress);
    this.f["representative"].setValue(model.companyRepresentative);
    this.f["taxCode"].setValue(model.taxCode);
    this.f["phoneNumber"].setValue(model.phoneNumber);
    this.f["recipientPhoneNumber"].setValue(model.recipientPhoneNumber);
    this.f["shippingAddress"].setValue(model.shippingAddress);
    this.f["customerType"].setValue(model.customerType);
    this.onChangeCustomerType();

    this.form.markAsPristine();
  }

  onChangeCustomerType() {
    const form = this.form.controls;
    if (
      this.f["customerType"].value == this.customerConst.ENTERPRISE_CODE_CONST
    ) {
      form.companyName.setValidators(Validators.required);
      //form.taxCode.setValidators(Validators.required)
      form.address.setValidators(Validators.required);
    } else {
      form.companyName.removeValidators(Validators.required);
      form.companyName.setErrors(null);
      //form.taxCode.removeValidators(Validators.required);
      //form.taxCode.setErrors(null);
      form.address.removeValidators(Validators.required);
      form.address.setErrors(null);
    }
  }

  changeActiveAccount(active) {
    this.notifiactionService
      .showConfirm(`Bạn chắc chắn muốn ${active ? "mở":"đóng"} tài khoản khách hàng này?`)
      .then((result) => {
        if (result.isConfirmed) {
          var code = this.defaultModel.code;
          this.accountService.changeStatusAccount(code, active).subscribe({
            next: (res) => {
              var customerType =
                this.defaultModel.customerType ==
                this.customerConst.ENTERPRISE_CODE_CONST
                  ? "doanh-nghiep"
                  : "ca-nhan";
              this.notifiactionService
                .showSuccessNotify(`${active ? "Mở":"Đóng"} tài khoản thành công`)
                .then((result) => {
                  this.router.navigate([`khach-hang/${customerType}`]);
                });
            },
            error: (err) => {
              console.log(err);
              const jsonObject = this.convertJsonStringToObject(err.error);
              var mes =
                jsonObject.error.message ??
                "có lỗi xảy ra trong quá trình UnActive";
              this.notifiactionService.showErrorNotify(mes, "UnActive");
            },
          });
        }
      });
  }

  checkOnchangeDafaultValue(): boolean {
    return this.form.dirty;
  }

  getListUpdate() {
    this.accountService.getUpdateTicketByCode(this.customerCode).subscribe({
      next: (res) => {
        this.listTicketUpdate = res;
        this.prepapeUpdateFormInfo();
      },
    });
  }

  rejectUpdate(field: AbstractControl) {
    var stateId = field[this.CUSTOM_FORM_STATE_ID];
    var request: RejectTicketUpdateRequestModel = {
      StateId: stateId,
      Note: "CS từ chối cập nhật nội dung",
    };
    this.accountService.rejectTicketUpdate(request).subscribe({
      next: (res) => {
        field[this.CUSTOM_FORM_HAS_UPDATE] = false;
        field.setValue(field[this.CUSTOM_FORM_OLD_VALUE]);
      },
      error: (err) => {},
    });
  }

  approveUpdate(field: AbstractControl) {
    var stateId = field[this.CUSTOM_FORM_STATE_ID];
    var request: ApproveTicketUpdateRequestModel = {
      StateId: stateId,
      Note: "CS đồng ý cập nhật nội dung",
    };
    this.accountService.approveTicketUpdate(request).subscribe({
      next: (res) => {
        field[this.CUSTOM_FORM_HAS_UPDATE] = false;
      },
      error: (err) => {},
    });
  }

  prepapeUpdateFormInfo() {
    this.listTicketUpdate.forEach((x) => {
      switch (x.ticketType) {
        case this.updateInfoTicketTypes.shippingAddress: {
          this.setCustomData(this.form.controls.shippingAddress, x, true);
          break;
        }
        case this.updateInfoTicketTypes.email: {
          this.setCustomData(this.form.controls.email, x, true);
          break;
        }
        case this.updateInfoTicketTypes.phoneNumber: {
          this.setCustomData(this.form.controls.phoneNumber, x, true);
          break;
        }
        case this.updateInfoTicketTypes.taxCode: {
          this.setCustomData(this.form.controls.taxCode, x, true);
          break;
        }
        case this.updateInfoTicketTypes.companyRepresentative: {
          this.setCustomData(this.form.controls.representative, x, true);
          break;
        }
        case this.updateInfoTicketTypes.companyAddress: {
          this.setCustomData(this.form.controls.address, x, true);
          break;
        }
        case this.updateInfoTicketTypes.companyName: {
          this.setCustomData(this.form.controls.companyName, x, true);
          break;
        }
        case this.updateInfoTicketTypes.recipientPhoneNumber: {
          this.setCustomData(this.form.controls.recipientPhoneNumber, x, true);
          break;
        }
      }
    });
  }

  private setCustomData(
    control: AbstractControl,
    item: TicketUpdateModel,
    hasUpdate: boolean
  ): void {
    control.setValue(item.newValue);
    control[this.CUSTOM_FORM_HAS_UPDATE] = hasUpdate;
    control[this.CUSTOM_FORM_STATE_ID] = item.stateId;
    control[this.CUSTOM_FORM_OLD_VALUE] = item.oldValue;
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

  private checkTicketFrom() {
    const key = Object.keys(this.f);
    key.forEach((element) => {
      if (this.f[element][this.CUSTOM_FORM_HAS_UPDATE]) {
        const stateId = this.f[element][this.CUSTOM_FORM_STATE_ID];
        var request: RejectTicketUpdateRequestModel = {
          StateId: stateId,
          Note: "CS từ chối cập nhật nội dung",
        };
        this.accountService.rejectTicketUpdate(request).subscribe({
          next: (res) => {
            this.f[element][this.CUSTOM_FORM_HAS_UPDATE] = false;
            this.f[element].setValue(
              this.f[element][this.CUSTOM_FORM_OLD_VALUE]
            );
          },
          error: (err) => {},
        });
      }
    });
  }

  onSubmit() {
    if (!this.form.dirty) {
      this.notifiactionService.showNotify(
        "Lưu thông tin thành công",
        null,
        "./assets/images/icon/yeah.png",
        "Xác nhận"
      );
      return;
    }
    this.submitted = true;
    this.checkTicketFrom();
    if (!this.validateRequestData()) {
      return;
    }
    var data = this.prepareRequestData();
    this.accountService.updateAccount(data).subscribe({
      next: (res) => {
        this.notifiactionService.showNotify(
          "Lưu thông tin thành công!",
          null,
          "./assets/images/icon/yeah.png",
          "Xác nhận"
        );
        this.form.markAsPristine();
      },

      error: (err) => {
        const jsonObject = this.convertJsonStringToObject(err.error);
        var mes =
          jsonObject.error.message ?? "có lỗi xảy ra trong quá trình update";
        this.notifiactionService.showErrorNotify(mes, "Update False");
      },
    });
  }
  convertJsonStringToObject(jsonString) {
    try {
      const jsonObject = JSON.parse(jsonString);
      return jsonObject;
    } catch (error) {
      console.log("Invalid JSON string:", error);
      return null;
    }
  }

  prepareRequestData(): CreateUpdateAccountRequestModel {
    var form = this.form.controls;
    var request: CreateUpdateAccountRequestModel = {
      customerCode: this.defaultModel.code,
      companyName: form.companyName.value,
      companyAddress: form.address.value,
      companyRepresentative: form.representative.value,
      recipientPhoneNumber: form.recipientPhoneNumber.value,
      taxCode: form.taxCode.value,
      shippingAddress: form.shippingAddress.value,
      email: form.email.value,
      phoneNumber: form.phoneNumber.value,
    };

    return request;
  }

  validateRequestData(): boolean {
    var result = true;

    if (!this.checkRequiredForm(this.form)) {
      result = false;
    }

    return result;
  }

  getSubAccount() {
    this.accountService.getSubAccountProfile(this.customerCode).subscribe({
      next: (res) => {
        this.subAccounts = res;
        this._isDisabledBtnAddSubAccount = res.length >= 3;
        if (res.length <= 0) {
        }
      },
      error: (err) => {
        console.log("ressss", err);
      },
    });
  }

  // convenience getter for easy access to form fields
  get saf() {
    return this.subAccountForm.controls;
  }

  refreshSubAccountForm(isEditForm = false) {
    this.saf.displayName.setValue("");
    this.saf.email.setValue("");
    this.subAccountFormSubmitted = false;
    if (isEditForm) {
      this.saf.email.disable();
    } else {
      this.saf.email.enable();
    }
  }

  openModalEditSubAccount(displayName: string, email: string) {
    this.saf.displayName.setValue(displayName);
    this.saf.email.setValue(email);
    this.saf.email.disable();
    this.openModalSubAccountFormModal();
  }

  deleteSubAccount(email) {
    this.notifiactionService
      .showConfirm("Bạn chắc chắn muốn xoá tài khoản phụ này?")
      .then((result) => {
        if (result.isConfirmed) {
          this.accountService
            .deleteSubAccount(email, this.customerCode)
            .subscribe({
              next: (res) => {
                this.getSubAccount();
              },
              error: (err) => {
                console.log("err", err);
              },
            });
        }
      });
  }

  validateCreateOrUpdateSubAccountRequestData(
    model: CreateUpdateSubAccountRequestModel
  ): boolean {
    var result = true;
    if (isEmpty(model.displayName)) {
      this.subAccountForm.controls["displayName"].setErrors({
        incorrect: true,
        mes: "Tên là bắt buộc",
      });
      result = false;
    }

    if (isEmpty(model.email)) {
      this.subAccountForm.controls["email"].setErrors({
        incorrect: true,
        mes: "E-mail là bắt buộc",
      });
      result = false;
    }
    return result;
  }

  prepapeCreateOrUpdateSubAccountRequest(): CreateUpdateSubAccountRequestModel {
    var result: CreateUpdateSubAccountRequestModel = {
      displayName: this.saf.displayName.value,
      email: this.saf.email.value,
      customerCode: this.customerCode,
    };
    return result;
  }

  saveSubAccount() {
    if (!this.subAccountForm.dirty) {
      this.notifiactionService.showNotify(
        "Lưu thông tin thành công!",
        null,
        "./assets/images/icon/yeah.png",
        "Xác nhận"
      );
      this.closeModalSubAccountFormModal();
      return;
    }
    this.subAccountFormSubmitted = true;
    var request = this.prepapeCreateOrUpdateSubAccountRequest();
    if (!this.validateCreateOrUpdateSubAccountRequestData(request)) {
      return;
    }
    this.accountService.createOrUpdateSubAccount(request).subscribe({
      next: (res) => {
        this.closeModalSubAccountFormModal();
        this.getSubAccount();
        this.refreshSubAccountForm();
      },
      error: (err) => {
        this.toart.error(err.message);
      },
    });
  }
  closeModalSubAccountFormModal() {
    this._isShowSubAccountModal = false;
  }

  openModalSubAccountFormModal() {
    this._isShowSubAccountModal = true;
  }
}
