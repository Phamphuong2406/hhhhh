import { Component, ElementRef, OnInit, ViewChild } from "@angular/core";
import {
  AbstractControl,
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
} from "@angular/forms";
import { isEmpty, values } from "lodash";

import { BsModalRef } from "ngx-bootstrap/modal";
import { ToastrService } from "ngx-toastr";
import { Subject, debounceTime, distinctUntilChanged, take, throttleTime } from "rxjs";
import { NgSelectItemModel } from "src/app/core/common/ng-select-item.const";
import { JanProductModel } from "src/app/core/models/jan-product.models";
import { ShipmentParcelCreateModel } from "src/app/core/models/shipment-parcel.models";
import {
  ShipmentProductCreateModel,
  ShipmentProductModel,
  ShipmentProductUpdateModel,
} from "src/app/core/models/shipment-product.models";
import { AttributeService } from "src/app/core/services/attribute.service";
import { JanProductService } from "src/app/core/services/jan-product.service";
import { ShipmentService } from "src/app/core/services/shipment.service";
import { CustomBaseComponent } from "../../base.component";
import { ErrorHandleService } from "src/app/core/services/error-handle.service";

@Component({
  selector: "app-modal-product-form",
  templateUrl: "./modal-product-form.component.html",
  styleUrls: ["./modal-product-form.component.scss"],
})
export class ModalProductFormComponent extends CustomBaseComponent {
  categories: string[];
  shipmentCode: string;
  parcelCode: string;
  productId: number = 0;
  searchText$ = new Subject<string>();
  _isEditForm: boolean = true;
  productInfo: ShipmentProductModel;

  productSearchResult: JanProductModel[];
  @ViewChild("inputSearchProduct") inputSearchProduct: ElementRef;
  refeshData: () => {};
  form: UntypedFormGroup = this.formBuilder.group({
    janCode: [""],
    janProductName: ["", Validators.required],
    engProductName: [""],
    vnProductName: [""],
    categoryName: ["", Validators.required],
    countryOfOrigin: ["", Validators.required],
    quantity: [0, Validators.min(1)],
    unitPriceJpy: [0, Validators.min(100)],
    productUrl: [""],
    totalAmount: [{ value: 0, disabled: true }],
    material: [""],
    gender: [""],
    description: ["", Validators.required],
    productHasPin: [false]
  });

  constructor(
    public bsModalRef: BsModalRef,
    private formBuilder: UntypedFormBuilder,
    private attributeService: AttributeService,
    private shipmentService: ShipmentService,
    private janProductService: JanProductService,
    private toastr: ToastrService,
    private errorHandleService: ErrorHandleService
  ) {
    super();
    this.getCategories();
    let requestCounter = 1;
    let requestTime = 0;
    setInterval(() => {
      requestTime += 1;
      if (requestTime >= 5) {
        requestCounter = 0;
      }
    }, 1000);

    this.searchText$
      .pipe(debounceTime(500), distinctUntilChanged())
      .subscribe((searchTerm) => {

        if (searchTerm.length <= 3) {
          this.clearSearchData();
          return;
        }
        if (requestCounter >= 3 && requestTime < 5) {
          this.toastr.warning('Bạn đang gửi quá nhiều yêu cầu. Hãy hít thở và thử lại sau');
          return;
        }
``
        requestCounter++;
        this.searchProduct(searchTerm);
      });
  }

  set _searchText(searchTerm: string) {
    this.searchText$.next(searchTerm);
  }

  ngOnInit() {
    if (this.productId > 0) {
      this.getProductInfo();
      this._isEditForm = true;
    } else {
      this._isEditForm = false;
      this.form.controls.productHasPin.disable({onlySelf: true});
    }
  }

  onModalShow() {
    this.inputSearchProduct.nativeElement.focus();
  }

  getProductInfo() {
    this.shipmentService
      .getProductInfo(this.shipmentCode, this.productId)
      .subscribe({
        next: (res) => {
          this.productInfo = res;
          this.setDataForm(res);
        },
        error: (err) => {
          this.errorHandleService.catch(err);
        },
      });
  }

  save() {
    if (!this.checkRequiredForm(this.form)) {
      return;
    }

    var data = this.prepareCreateRequest();
    this.shipmentService
      .createProduct(data)
      .pipe(take(1))
      .subscribe({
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
    if (!this.productInfo.canUpdate) {
      this.toastr.warning("Trạng thái không phù hợp để cập nhật thông tin");
      return;
    }
    let isValid = this.checkRequiredForm(this.form);
    if (!isValid) {
      return;
    }
    var data = this.prepareUpdateRequest();
    this.shipmentService.updateProduct(data).subscribe({
      next: (res) => {
        this.bsModalRef.hide();
        this.toastr.success("Cập nhật thành công");
        if (this.refeshData != null) {
          this.refeshData();
        }
      },
      error: (err) => {
        this.errorHandleService.catch(err);
      },
    });
  }

  searchProduct(textSearch) {
    this.janProductService.getList(textSearch).subscribe({
      next: (res) => {
        if (res.items != null) {
          this.productSearchResult = res.items;
        } else {
          this.toastr.warning("Sản phẩm không có trong hệ thống");
        }
      },
      error: (err) => {
        this.errorHandleService.catch(err);
      },
    });
  }

  totalCalculation() {
    let f = this.form.controls;
    this.form.patchValue({
      totalAmount: f.unitPriceJpy.value * f.quantity.value,
    });
  }

  selectProduct(model: JanProductModel) {
    this.productSearchResult = [];
    this.form.patchValue({
      janCode: model.janCode,
      janProductName: model.janProductName,
      engProductName: model.engProductName,
      vnProductName: model.vnProductName,
      categoryName: model.categoryName,
      countryOfOrigin: model.countryOfOrigin,
      quantity: 0,
      unitPriceJpy: model.unitPriceJpy,
      productUrl: model.productUrl,
      material: "",
      gender: "",
      description: model.description,
    });
  }

  setDataForm(model: ShipmentProductModel) {
    this.form.patchValue({
      janCode: model.janCode,
      janProductName: model.janProductName,
      engProductName: model.engProductName,
      vnProductName: model.vnProductName,
      categoryName: model.categoryName,
      countryOfOrigin: model.countryOfOrigin,
      quantity: model.quantity,
      unitPriceJpy: model.unitPriceJpy,
      productUrl: model.productUrl,
      totalAmount: model.quantity * model.unitPriceJpy,
      material: model.material,
      gender: model.gender,
      description: model.description,
      productHasPin: model.productHasPin
    });
    if (model.dataInvalid) {
      this.checkRequiredForm(this.form);
    }
  }

  handleClickOutside() {
    this.clearSearchData();
  }

  clearSearchData() {
    this.productSearchResult = [];
  }

  prepareCreateRequest(): ShipmentProductCreateModel {
    var form = this.form.value;
    var data: ShipmentProductCreateModel = {
      shipmentCode: this.shipmentCode,
      parcelCode: this.parcelCode,
      janCode: form.janCode,
      janProductName: form.janProductName,
      vnProductName: form.vnProductName,
      engProductName: form.engProductName,
      categoryName: form.categoryName,
      quantity: form.quantity,
      unitPriceJpy: form.unitPriceJpy,
      productUrl: form.productUrl,
      description: form.description,
      countryOfOrigin: form.countryOfOrigin,
      gender: form.gender,
      material: form.material,
      productHasPin: form.productHasPin
    };
    return data;
  }

  prepareUpdateRequest(): ShipmentProductUpdateModel {
    var form = this.form.value;
    var data: ShipmentProductUpdateModel = {
      id: this.productId,
      shipmentCode: this.shipmentCode,
      parcelCode: this.parcelCode,
      janCode: form.janCode,
      janProductName: form.janProductName,
      engProductName: form.engProductName,
      vnProductName: form.vnProductName,
      categoryName: form.categoryName,
      quantity: form.quantity,
      unitPriceJpy: form.unitPriceJpy,
      productUrl: form.productUrl,
      description: form.description,
      countryOfOrigin: form.countryOfOrigin,
      gender: form.gender,
      material: form.material,
      productHasPin: form.productHasPin
    };
    return data;
  }

  get f() {
    return this.form.controls;
  }

  checkHasRequired(field: AbstractControl): boolean {
    return field.hasValidator(Validators.required);
  }

  getCategories() {
    this.categories = [];
    this.janProductService.getCategories().subscribe({
      next: (res) => {
        if (res.items.length > 0) {
          this.categories = [...this.categories, ...res.items];
        }
      },
      error: (err) => {
        this.errorHandleService.catch(err);
      },
    });
  }
}
