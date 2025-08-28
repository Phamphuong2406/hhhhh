import { Component, HostListener, ViewChild } from "@angular/core";
import {
  AbstractControl,
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
} from "@angular/forms";
import { isEmpty } from "lodash";
import { ToastrService } from "ngx-toastr";
import {
  CustomerConst,
  UpdateInfoTicketTypes,
} from "src/app/core/common/customer.const";
import {
  AccountModel,
  CreateUpdateSubAccountRequestModel,
  CreateUpdateTicketsRequestModel,
  CustomerType,
  ServiceType,
  SubAccountModel,
  TicketUpdateModel,
} from "src/app/core/models/account.models";
import { AccountService } from "src/app/core/services/account.service";
import { NotificationService } from "src/app/core/services/notification.service";
import { CustomBaseComponent } from "../../base.component";
import { ErrorHandleService } from "src/app/core/services/error-handle.service";

@Component({
  selector: "app-detail",
  templateUrl: "./detail.component.html",
  styleUrls: ["./detail.component.scss"],
})
export class DetailComponent extends CustomBaseComponent {
  CUSTOM_FORM_HAS_UPDATE = "hasUpdate";
  CUSTOM_FORM_STATE_ID = "stateId";
  CUSTOM_FORM_OLD_VALUE = "oldValue";
  // bread crumb items
  breadCrumbItems: Array<{}>;
  stateId: string;
  serviceType: string = "AIR";

  customerConst = new CustomerConst();
  serviceTypes: ServiceType[] = this.customerConst.serviceTypes;
  customerTypes: CustomerType[] = this.customerConst.customerTypes;
  subAccounts: SubAccountModel[];

  submitted: boolean = false;
  subAccountFormSubmitted: boolean = false;
  _isEnterPriseType = true;
  _isShowBtnApprove = false;
  _isDisabledBtnApprove = false;
  _isShowSubAccountModal = false;
  _isDisabledBtnAddSubAccount = false;
  _isMainAccount = false;
  listTicketUpdate: TicketUpdateModel[];
  updateInfoTicketTypes = new UpdateInfoTicketTypes();

  form: UntypedFormGroup = this.formBuilder.group({
    companyName: [""],
    companyCode: [{ value: "", disabled: true }, Validators.required],
    email: ["", [Validators.required, Validators.email]],
    address: [""],
    representative: ["", Validators.required],
    taxCode: [""],
    phoneNumber: ["", Validators.required],
    recipientPhoneNumber: [""],
    shippingAddress: [""],
    customerType: [{ value: "", disabled: true }, Validators.required],
  });

  subAccountForm: UntypedFormGroup = this.formBuilder.group({
    email: ["", [Validators.required, Validators.email]],
    displayName: ["", Validators.required],
  });

  constructor(
    private accountService: AccountService,
    private formBuilder: UntypedFormBuilder,
    private notificationService: NotificationService,
    private toastr: ToastrService,
    private errorHandleService: ErrorHandleService
  ) {
    super();
    this.getProfile();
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

  getProfile() {
    this.accountService.getAccountProfile().subscribe({
      next: (res) => {
        this.setFormValue(res);
        this.getListUpdate();
        if (res.isMain) {
          this._isMainAccount = true;
          this.getSubAccount();
        }
      },
      error: (err) => {
        this.errorHandleService.catch(err);
      },
    });
  }

  getListUpdate() {
    this.accountService.getUpdateTicket().subscribe({
      next: (res) => {
        this.listTicketUpdate = res;
        this.prepapeUpdateFormInfo();
      },
      error: (err) => {
        this.errorHandleService.catch(err);
      },
    });
  }

  prepapeUpdateFormInfo() {
    if (!this.listTicketUpdate && this.listTicketUpdate.length <= 0) {
      return;
    }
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

  getSubAccount() {
    this.accountService.getSubAccountProfile().subscribe({
      next: (res) => {
        this.subAccounts = res;
        this._isDisabledBtnAddSubAccount = res.length >= 3;
      },
      error: (err) => {
        this.errorHandleService.catch(err);
      },
    });
  }

  createOrUpdate() {}

  prepapeRequestCreateOrUpdateSubAccount(): CreateUpdateSubAccountRequestModel {
    var form = this.subAccountForm.value;
    var result: CreateUpdateSubAccountRequestModel = {
      email: form.email,
      displayName: form.displayName,
    };
    return result;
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
    this.serviceType = model.serviceCode;
  }

  closeModalSubAccountFormModal() {
    this._isShowSubAccountModal = false;
  }

  openModalSubAccountFormModal() {
    this._isShowSubAccountModal = true;
  }

  ngOnInit() {}
  // convenience getter for easy access to form fields
  get f() {
    return this.form.controls;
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
    this.notificationService
      .showConfirm("Bạn chắc chắn muốn xoá tài khoản phụ này?")
      .then((result) => {
        if (result.isConfirmed) {
          this.accountService.deleteSubAccount(email).subscribe({
            next: (res) => {
              this.getSubAccount();
            },
            error: (err) => {
              this.errorHandleService.catch(err);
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
    };
    return result;
  }

  saveSubAccount() {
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
        this.errorHandleService.catch(err);
      },
    });
  }

  prepareRequestData(): CreateUpdateTicketsRequestModel {
    var form = this.form.controls;
    var request: CreateUpdateTicketsRequestModel = {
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

  onSubmit() {
    this.submitted = true;
    if (!this.checkRequiredForm(this.form)) {
      return;
    }
    var data = this.prepareRequestData();
    this._isDisabledBtnApprove = true;
    this.accountService.createUpdateTickets(data).subscribe({
      next: (res) => {
        this.notificationService
          .showNotify(
            "Cám ơn Quý Khách hàng đã gửi yêu cầu. JVL sẽ gửi xác nhận thông tin thay đổi trong vòng 24h làm việc.",
            null,
            "./assets/images/icon/tick_success.png",
            "OK"
          )
          .then((r) => {
            this.getProfile();
          });
        this._isShowBtnApprove = false;
        this._isDisabledBtnApprove = false;
      },
      error: (err) => {
        this.errorHandleService.catch(err);
        this._isDisabledBtnApprove = false;
      },
    });
  }
}
