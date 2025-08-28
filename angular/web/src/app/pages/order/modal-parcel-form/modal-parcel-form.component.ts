import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  ViewChild,
} from "@angular/core";
import {
  AbstractControl,
  FormGroup,
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
} from "@angular/forms";
import { forEach, isEmpty } from "lodash";

import { BsModalRef } from "ngx-bootstrap/modal";
import { ToastrService } from "ngx-toastr";
import { NgSelectItemModel } from "src/app/core/common/ng-select-item.const";
import {
  ShipmentParcelCreateModel,
  ShipmentParcelModel,
  ShipmentParcelUpdateModel,
} from "src/app/core/models/shipment-parcel.models";
import { AttributeService } from "src/app/core/services/attribute.service";
import { ShipmentService } from "src/app/core/services/shipment.service";
import { CustomBaseComponent } from "../../base.component";
import { ShipmentModel } from "src/app/core/models/shipment.models";
import { ErrorHandleService } from "src/app/core/services/error-handle.service";

@Component({
  selector: "app-modal-parcel-form",
  templateUrl: "./modal-parcel-form.component.html",
  styleUrls: ["./modal-parcel-form.component.scss"],
})
export class ModalParcelFormComponent extends CustomBaseComponent {
  parcelTypes: any;
  parcelCode: string = null;
  shipmentInfo: ShipmentModel;
  _isEditForm = false;
  @ViewChild("inputParcelCode") inputParcelCode: ElementRef;
  parcelInfo: ShipmentParcelModel;
  refeshData: () => {};
  onSuccessEvent: EventEmitter<ShipmentParcelModel> =
    new EventEmitter<ShipmentParcelModel>();
  form: FormGroup = this.formBuilder.group({
    parcelCode: [""],
    customerEnterParcelCode: ["", Validators.required],
    parcelType: ["CARTON_BOX", Validators.required],
    grossWeightKg: [0, Validators.min(0.01)],
    lengthCm: [0, Validators.min(1)],
    widthCm: [0, Validators.min(1)],
    heightCm: [0, [Validators.min(1), Validators.max(158)]],
  });

  onModalShow() {
    this.inputParcelCode.nativeElement.focus();
  }

  ngOnInit() {
    if (isEmpty(this.parcelCode)) {
      this._isEditForm = false;
    } else {
      this.getParcelInfo();
      this._isEditForm = true;
    }
  }

  getParcelInfo() {
    this.shipmentService
      .getParcelInfo(this.shipmentInfo.shipmentCode, this.parcelCode)
      .subscribe({
        next: (res) => {
          this.setDataForm(res);
          this.parcelInfo = res;
        },
        error: (err) => {
          this.errorHandleService.catch(err);
        },
      });
  }

  setDataForm(model: ShipmentParcelModel) {
    this.form.patchValue({
      parcelCode: model.parcelCode,
      customerEnterParcelCode: model.customerEnterParcelCode,
      parcelType: model.parcelType,
      grossWeightKg: model.grossWeightKg,
      lengthCm: model.lengthCm,
      widthCm: model.widthCm,
      heightCm: model.heightCm,
    });
  }

  constructor(
    public bsModalRef: BsModalRef,
    private formBuilder: UntypedFormBuilder,
    private attributeService: AttributeService,
    private shipmentService: ShipmentService,
    private toastr: ToastrService,
    private errorHandleService: ErrorHandleService
  ) {
    super();
    this.getParcelTypes();
  }

  save() {
    if (!this.shipmentInfo.canUpdate) {
      this.toastr.warning("Trạng thái đơn hàng không phù hợp để thêm kiện");
      return;
    }
    if (!this.checkRequiredForm(this.form)) {
      return;
    }
    var data = this.prepareCreateRequest();
    this.shipmentService.createParcel(data).subscribe({
      next: (res) => {
        this.bsModalRef.hide();
        this.toastr.success("Thêm kiện thành công");
        if (this.refeshData != null) {
          this.refeshData();
        }
        this.onSuccessEvent.emit(res);
      },
      error: (err) => {
        this.errorHandleService.catch(err);
      },
    });
  }

  update() {
    if (!this.parcelInfo.canUpdate) {
      this.toastr.warning(
        "Trạng thái kiện hàng không phù hợp để cập nhật thông tin"
      );
      return;
    }
    if (!this.checkRequiredForm(this.form)) {
      return;
    }
    var data = this.prepareUpdateRequest();
    this.shipmentService.updateParcel(data).subscribe({
      next: (res) => {
        this.bsModalRef.hide();
        this.toastr.success("Cập nhật kiện thành công");
        if (this.refeshData != null) {
          this.refeshData();
        }
      },
      error: (err) => {
        this.errorHandleService.catch(err);
      },
    });
  }

  prepareCreateRequest(): ShipmentParcelCreateModel {
    var form = this.form.value;
    var data: ShipmentParcelCreateModel = {
      shipmentCode: this.shipmentInfo.shipmentCode,
      customerEnterParcelCode: form.customerEnterParcelCode,
      parcelType: form.parcelType,
      grossWeightKg: form.grossWeightKg,
      lengthCm: form.lengthCm,
      widthCm: form.widthCm,
      heightCm: form.heightCm,
    };
    return data;
  }

  prepareUpdateRequest(): ShipmentParcelUpdateModel {
    var form = this.form.value;
    var data: ShipmentParcelUpdateModel = {
      shipmentCode: this.shipmentInfo.shipmentCode,
      customerEnterParcelCode: form.customerEnterParcelCode,
      parcelType: form.parcelType,
      grossWeightKg: form.grossWeightKg,
      lengthCm: form.lengthCm,
      widthCm: form.widthCm,
      heightCm: form.heightCm,
      parcelCode: this.parcelCode,
      hasPinProduct: form.hasPinProduct
    };
    return data;
  }

  get f() {
    return this.form.controls;
  }

  checkHasRequired(field: AbstractControl): boolean {
    return field.hasValidator(Validators.required);
  }

  getParcelTypes() {
    this.parcelTypes = [];
    this.attributeService.getParcelTypes().subscribe({
      next: (res) => {
        if (res.items.length > 0) {
          console.log(res.items);
          res.items.forEach((x) => {
            var term: NgSelectItemModel = {
              text: x.name,
              value: x.code,
            };

            this.parcelTypes = [...this.parcelTypes, term];
          });
        }
      },
      error: (err) => {
        this.errorHandleService.catch(err);
      },
    });
  }
}
