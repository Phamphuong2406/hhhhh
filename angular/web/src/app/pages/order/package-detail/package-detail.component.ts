import { Component } from "@angular/core";
import {
  AbstractControl,
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
} from "@angular/forms";
import { ActivatedRoute, Params, Router } from "@angular/router";
import { isEmpty, result, take, values } from "lodash";
import { BsModalRef, BsModalService, ModalOptions } from "ngx-bootstrap/modal";
import { ToastrService } from "ngx-toastr";
import { NgSelectItemModel } from "src/app/core/common/ng-select-item.const";
import {
  ShipmentParcelModel,
  ShipmentParcelUpdateModel,
} from "src/app/core/models/shipment-parcel.models";
import { AttributeService } from "src/app/core/services/attribute.service";
import { ShipmentService } from "src/app/core/services/shipment.service";
import { ModalProductFormComponent } from "../modal-product-form/modal-product-form.component";
import { JanProductService } from "src/app/core/services/jan-product.service";
import { ProductSearchResultModel } from "src/app/core/models/jan-product.models";
import { ShipmentProductModel } from "src/app/core/models/shipment-product.models";
import { NotificationService } from "src/app/core/services/notification.service";
import { forkJoin } from "rxjs";
import { ModalAddManyProductComponent } from "../modal-add-many-product/modal-add-many-product.component";
import { ModalUploadFileComponent } from "../modal-upload-file/modal-upload-file.component";
import { ModalParcelFormComponent } from "../modal-parcel-form/modal-parcel-form.component";
import { ShipmentModel } from "src/app/core/models/shipment.models";
import { PackageDetailProductService } from "./package-detail-product.service";
import { ErrorHandleService } from "src/app/core/services/error-handle.service";

@Component({
  selector: "app-package-detail",
  templateUrl: "./package-detail.component.html",
  styleUrls: ["./package-detail.component.scss"],
})
export class PackageDetailComponent {
  list: ShipmentProductModel[];
  _isShowModalSearchResult = false;
  parcelCode: string;
  shipmentCode: string;
  shipmentInfo: ShipmentModel;
  parcelInfo: ShipmentParcelModel;
  _textSearch: string;
  parcelTypes: NgSelectItemModel[];
  bsModalRef?: BsModalRef;
  removeProductIds: number[] = [];
  allIsSelect: boolean = false;
  checkAll: boolean = false;

  productSearchResult: ProductSearchResultModel[];
  form: UntypedFormGroup = this.formBuilder.group({
    parcelCode: [""],
    customerEnterParcelCode: ["", Validators.required],
    parcelType: ["", Validators.required],
    grossWeightKg: [0, Validators.min(0)],
    lengthCm: [0, Validators.min(0)],
    widthCm: [0, Validators.min(0)],
    heightCm: [0, Validators.min(0)],
    volumeM3: [{ value: 0, disabled: true }],
    productLinksCount: [{ value: 0, disabled: true }],
    quantityOfProducts: [{ value: 0, disabled: true }],
    totalPriceJpy: [{ value: 0, disabled: true }],
    hasPinProduct: [{ value: false, disabled: true }],
  });

  constructor(
    private route: ActivatedRoute,
    private shipmentService: ShipmentService,
    private formBuilder: UntypedFormBuilder,
    private attributeService: AttributeService,
    private toastr: ToastrService,
    private router: Router,
    private modalService: BsModalService,
    private notificationService: NotificationService,
    private janProductService: JanProductService,
    public packageDetailProductService: PackageDetailProductService,
    private errorHandleService: ErrorHandleService
  ) {
    this.getParcelCode();
  }

  getParcelCode() {
    this.route.params.subscribe((params: Params) => {
      this.shipmentCode = params["shipmentCode"];
      this.parcelCode = params["parcelCode"];
      if (isEmpty(this.shipmentCode || isEmpty(this.parcelCode))) {
        return;
      }
      this.packageDetailProductService.shipmentCode = this.shipmentCode;
      this.packageDetailProductService.parcelCode = this.parcelCode;
      this.shipmentService.getInfo(this.shipmentCode).subscribe({
        next: (res) => {
          this.shipmentInfo = res;
        },
        error: (err) => {
          this.errorHandleService.catch(err);
        },
      });

      this.refeshData();
    });
  }

  refeshData() {
    this.packageDetailProductService.refresh();
    this.getParcelInfo();
    this.getParcelTypes();
    this.removeProductIds = [];
  }

  ngOnInit(): void {
    /**
     * fetches data
     */
    this.packageDetailProductService.list$.subscribe((x) => {
      this.list = Object.assign([], x);
    });
  }

  deleteParcel() {
    this.notificationService
      .showConfirm("Bạn có chắc chắn muốn xoá kiện này?")
      .then((result) => {
        if (result.isConfirmed) {
          this.callServiceDeleteParcel();
        }
      });
  }

  callServiceDeleteParcel() {
    this.shipmentService
      .deleteParcel(this.shipmentCode, this.parcelCode)
      .subscribe({
        next: (res) => {
          this.notificationService
            .showSuccessNotify("Xoá thành công!")
            .then((result) => {
              this.router.navigate([
                `quan-ly-don-hang/chi-tiet/${this.shipmentCode}`,
              ]);
            });
        },
        error: (err) => {
          this.errorHandleService.catch(err);
        },
      });
  }

  viewProductDetail(id) {
    this.openModalProductForm(id);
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

  prepareUpdateRequest(): ShipmentParcelUpdateModel {
    var form = this.form.value;
    var data: ShipmentParcelUpdateModel = {
      shipmentCode: this.shipmentCode,
      customerEnterParcelCode: form.customerEnterParcelCode,
      parcelType: form.parcelType,
      grossWeightKg: form.grossWeightKg,
      lengthCm: form.lengthCm,
      widthCm: form.widthCm,
      heightCm: form.heightCm,
      parcelCode: this.parcelCode,
      hasPinProduct: form.hasPinProduct,
    };
    return data;
  }

  openModalProductForm(id: number = 0) {
    const initialState: ModalOptions = {
      keyboard: true,
      backdrop: "static",
      class: "modal-xl modal-product-form modal-dialog-centered",
      initialState: {
        shipmentCode: this.shipmentCode,
        parcelCode: this.parcelCode,
        productId: id,
        refeshData: () => this.refeshData(),
      },
    };
    let modal = this.modalService.show(ModalProductFormComponent, initialState);
    modal.content.onModalShow();
  }

  openModalAddProduct(id: number = 0) {
    if (!this.parcelInfo.canUpdate) {
      this.toastr.warning(
        "Trạng thái kiện hàng không phù hợp để thêm sản phẩm"
      );
      return;
    }
    this.openModalProductForm(id);
  }

  save() {
    if (!this.checkRequireForm()) {
      return;
    }
    var data = this.prepareUpdateRequest();
    this.shipmentService.updateParcel(data).subscribe({
      next: (res) => {
        this.notificationService
          .showSuccessNotify(
            "Bạn có muốn trở lại trang chi tiết đơn hàng không?",
            "Thành công",
            null,
            "Đồng ý"
          )
          .then((x) => {
            if (x.isConfirmed) {
              this.router.navigate([
                `quan-ly-don-hang/chi-tiet/${this.shipmentCode}`,
              ]);
            }
          });
        this.form.markAsPristine();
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

  pageChaged() {
    this.checkAll = false;
    this.allIsSelect = false;
  }

  selectAllParacel(e) {
    let isSelected = e.currentTarget.checked;
    if (isSelected) {
      this.checkAll = true;
      this.allIsSelect = true;
      this.list.forEach((element) => {
        if (element.canDelete) {
          if (!(this.removeProductIds.indexOf(Number(element.id)) > -1))
            this.removeProductIds.push(Number(element.id));
        }
      });
    } else {
      this.allIsSelect = false;
      this.list.forEach((element) => {
        const index = this.removeProductIds.indexOf(Number(element.id));
        if (index > -1) {
          this.removeProductIds.splice(index, 1);
        }
      });
    }
  }

  selectProductChange(e, id) {
    let isSelected = e.currentTarget.checked;
    if (isSelected) {
      this.removeProductIds.push(id);
    } else {
      const index = this.removeProductIds.indexOf(id);
      if (index > -1) {
        this.removeProductIds.splice(index, 1);
      }
    }
  }

  removeManyProduct() {
    if (this.removeProductIds.length <= 0) {
      this.toastr.warning("Cần chọn sản phẩm trước khi xoá");
      return;
    }

    this.notificationService
      .showConfirm(
        `Bạn chắc chắn muốn xoá ${this.removeProductIds.length} sản phẩm này chứ?`
      )
      .then((result) => {
        if (result.isConfirmed) {
          this.callServiceRemoveManyProduct();
        }
      });
  }

  callServiceRemoveManyProduct() {
    this.shipmentService
      .deleteManyProduct(this.shipmentCode, this.removeProductIds)
      .subscribe({
        next: (res) => {
          this.refeshData();
          this.allIsSelect = false;
          this.checkAll = false;
          this.removeProductIds = [];
        },
        error: (err) => {
          this.errorHandleService.catch(err);
        },
      });
  }
  // callServiceRemoveManyProduct() {
  //   let observableBatch = [];
  //   this.removeProductIds.forEach((x) => {
  //     observableBatch.push(
  //       this.shipmentService.deleteProduct(this.shipmentCode, x)
  //     );
  //   });

  //   forkJoin(observableBatch).subscribe({
  //     next: (res) => {
  //       this.refeshData();
  //       this.allIsSelect = false;
  //       this.checkAll = false;
  //     },
  //     error: (err) => {
  //       this.errorHandleService.catch(err);
  //     },
  //   });
  // }

  getParcelInfo() {
    this.shipmentService
      .getParcelInfo(this.shipmentCode, this.parcelCode)
      .subscribe({
        next: (res) => {
          this.parcelInfo = res;
          this.setFormValue(res);
        },
        error: (err) => {
          this.errorHandleService.catch(err);
        },
      });
  }

  setFormValue(model: ShipmentParcelModel) {
    this.form.patchValue({
      parcelCode: model.parcelCode,
      customerEnterParcelCode: model.customerEnterParcelCode,
      parcelType: model.parcelType,
      grossWeightKg: model.grossWeightKg,
      lengthCm: model.lengthCm,
      widthCm: model.widthCm,
      heightCm: model.heightCm,
      volumeM3: model.volumeM3.toFixed(2),
      productLinksCount: model.productLinksCount,
      quantityOfProducts: model.quantityOfProducts,
      totalPriceJpy: model.totalPriceJpy,
      hasPinProduct: model.hasPinProduct,
    });

    this.form.markAsPristine();
  }

  showMoreSearchResult() {
    this._isShowModalSearchResult = true;
  }

  //#region Modal add many JanCode or Name
  openModalAddManyJanCode() {
    this.openModalAddMany(true);
  }

  openModalAddManyName() {
    this.openModalAddMany();
  }

  openModalAddMany(isAddByJanCode = false) {
    const initialState: ModalOptions = {
      keyboard: false,
      backdrop: "static",
      class: "modal-add-many-product modal-dialog-centered",
      initialState: {
        shipmentCode: this.shipmentCode,
        parcelCode: this.parcelCode,
        isAddByJanCode: isAddByJanCode,
        onSuccess: () => this.refeshData(),
      },
    };
    let modal = this.modalService.show(
      ModalAddManyProductComponent,
      initialState
    );
    modal.content.onOpenModal();
  }

  //#endregion

  //#region Modal upload file

  openModalUploadFile() {
    const initialState: ModalOptions = {
      keyboard: false,
      backdrop: "static",
      class: "modal-dialog-centered",
      initialState: {
        shipmentCode: this.shipmentCode,
        parcelCode: this.parcelCode,
        refeshData: () => this.refeshData(),
      },
    };
    let modal = this.modalService.show(ModalUploadFileComponent, initialState);
  }

  //#endregion

  showModalAddParcel() {
    const initialState: ModalOptions = {
      keyboard: true,
      backdrop: "static",
      initialState: {
        shipmentInfo: this.shipmentInfo,
      },
    };
    let modal = this.modalService.show(ModalParcelFormComponent, initialState);
    modal.content.onModalShow();

    modal.content.onSuccessEvent.subscribe((res: ShipmentParcelModel) => {
      this.navigateToOtherParcel(res.parcelCode);
    });
  }

  openModalAddParcel() {
    if (!this.form.dirty) {
      this.showModalAddParcel();
      return;
    }

    this.notificationService
      .showConfirm(
        `<p>Bạn có thay đổi chưa được lưu.<br/>Bạn có chắc muốn tiếp tục thao tác?</p>`,
        null,
        null,
        "Lưu và tiếp tục",
        "Tiếp tục"
      )
      .then((result) => {
        if (result.isConfirmed) {
          var data = this.prepareUpdateRequest();
          this.shipmentService.updateParcel(data).subscribe();
        } else if (result.dismiss.toString() == "close") {
          return;
        }
        this.showModalAddParcel();
      });
  }

  navigateToOtherParcel(parcelCode) {
    this.router.navigate([
      `/quan-ly-don-hang/chi-tiet-kien-hang/${this.shipmentCode}/${parcelCode}`,
    ]);
  }
}
