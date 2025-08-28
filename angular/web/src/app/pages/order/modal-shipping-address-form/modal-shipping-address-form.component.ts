import { Component } from "@angular/core";
import {
  AbstractControl,
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
} from "@angular/forms";
import { isEmpty } from "lodash";

import { BsModalRef } from "ngx-bootstrap/modal";
import { ToastrService } from "ngx-toastr";
import { NgSelectItemModel } from "src/app/core/common/ng-select-item.const";
import {
  ShipmentParcelCreateModel,
  ShipmentParcelModel,
  ShipmentParcelUpdateModel,
} from "src/app/core/models/shipment-parcel.models";
import {
  ShippingAddressCreateModel,
  ShippingAddressModel,
  ShippingAddressUpdateModel,
} from "src/app/core/models/shipping-address.models";
import { AccountService } from "src/app/core/services/account.service";
import { AttributeService } from "src/app/core/services/attribute.service";
import { ErrorHandleService } from "src/app/core/services/error-handle.service";
import { ShipmentService } from "src/app/core/services/shipment.service";

@Component({
  selector: "app-modal-shipping-address-form",
  templateUrl: "./modal-shipping-address-form.component.html",
  styleUrls: ["./modal-shipping-address-form.component.scss"],
})
export class ModalShippingAddressFormComponent {
  shipmentCode: string;
  addressId: string = null;
  _isEditForm = false;
  refeshData: () => {};
  onSkip: () => {};
  onSubmit: () => {};
  form: UntypedFormGroup = this.formBuilder.group({
    recipientName: ["", Validators.required],
    recipientPhoneNumber: ["", Validators.required],
    recipientAddress: ["", Validators.required],
  });

  constructor(
    public bsModalRef: BsModalRef,
    private formBuilder: UntypedFormBuilder,
    private attributeService: AttributeService,
    private accountService: AccountService,
    private toastr: ToastrService,
    private errorHandleService: ErrorHandleService
  ) {}

  ngOnInit() {
    if (isEmpty(this.addressId)) {
      this._isEditForm = false;
    } else {
      this.getParcelInfo();
      this._isEditForm = true;
    }
  }

  getParcelInfo() {
    this.accountService.shippingAddressInfo(this.addressId).subscribe({
      next: (res) => {
        this.setDataForm(res);
      },
      error: (err) => {
        this.errorHandleService.catch(err);
      },
    });
  }

  setDataForm(model: ShippingAddressModel) {
    this.form.patchValue({
      recipientName: model.recipientName,
      recipientPhoneNumber: model.recipientPhoneNumber,
      recipientAddress: model.recipientAddress,
    });
  }

  save() {
    if (!this.checkRequireForm()) {
      return;
    }
    var data = this.prepareCreateRequest();
    this.accountService.createShippingAddress(data).subscribe({
      next: (res) => {
        this.bsModalRef.hide();
        this.toastr.success("Thêm thành công");
        if (this.refeshData != null) {
          this.refeshData();
        }
      },
      error: (err) => {
        this.errorHandleService.catch(err);
      },
    });
  }

  update() {
    if (!this.checkRequireForm()) {
      return;
    }
    var data = this.prepareUpdateRequest();
    this.accountService.updateShippingAddress(data).subscribe({
      next: (res) => {
        this.bsModalRef.hide();
        this.toastr.success("Cập nhật thành công");
        if (this.refeshData != null) {
          this.refeshData();
        }
        // if(this.onSubmit != null){
        //   this.onSubmit();
        // }
      },
      error: (err) => {
        this.errorHandleService.catch(err);
      },
    });
  }

  checkRequireForm(): boolean {
    let result = true;
    Object.keys(this.form.controls).forEach((key: string) => {
      const abstractControl = this.form.controls[key];
      if (
        this.checkHasRequired(abstractControl) &&
        isEmpty(abstractControl.value)
      ) {
        abstractControl.setErrors({
          incorrect: true,
          mes: "Đây là trường bắt buộc",
        });
        result = false;
      }
      if (
        abstractControl.errors &&
        abstractControl.errors.min &&
        abstractControl.value < abstractControl.errors.min.min
      ) {
        abstractControl.setErrors({
          incorrect: true,
          mes: "Giá trị không hợp lệ",
        });
        result = false;
      }
    });

    return result;
  }

  prepareCreateRequest(): ShippingAddressCreateModel {
    var form = this.form.value;
    var data: ShippingAddressCreateModel = {
      recipientPhoneNumber: form.recipientPhoneNumber,
      recipientAddress: form.recipientAddress,
      recipientName: form.recipientName,
    };
    return data;
  }

  prepareUpdateRequest(): ShippingAddressUpdateModel {
    var form = this.form.value;
    var data: ShippingAddressUpdateModel = {
      addressId: this.addressId,
      recipientPhoneNumber: form.recipientPhoneNumber,
      recipientAddress: form.recipientAddress,
      recipientName: form.recipientName,
    };
    return data;
  }

  get f() {
    return this.form.controls;
  }

  checkHasRequired(field: AbstractControl): boolean {
    return field.hasValidator(Validators.required);
  }
  onskip() {
    this.bsModalRef.hide();
  }
}
