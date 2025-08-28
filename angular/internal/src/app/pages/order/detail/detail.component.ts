import { Component } from "@angular/core";
import {
  AbstractControl,
  FormControl,
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
} from "@angular/forms";
import { ActivatedRoute, Params, Router } from "@angular/router";
import { forEach, isDate, isEmpty } from "lodash";
import { BsModalRef, BsModalService, ModalOptions } from "ngx-bootstrap/modal";
import { ToastrService } from "ngx-toastr";
import {
  NgSelectItemModel,
  NgSelectCustomItems,
  TermOfPayment,
  ShippingTermTypes,
} from "src/app/core/common/ng-select-item.const";
import {
  ShipmentCreateModel,
  ShipmentModel,
  ShipmentUpdateModel,
} from "src/app/core/models/shipment.models";
import { AttributeService } from "src/app/core/services/attribute.service";
import { NotificationService } from "src/app/core/services/notification.service";
import { ShipmentService } from "src/app/core/services/shipment.service";
import { Observable, forkJoin } from "rxjs";
import { ShippingAddressModel } from "src/app/core/models/shipping-address.models";
import { ShipmentParcelModel } from "src/app/core/models/shipment-parcel.models";
import { ErrorHandleService } from "src/app/core/services/error-handle.service";
import { ModalDuplicateParcelComponent } from "../modal-duplicate-parcel/modal-duplicate-parcel.component";
import { ModalPreviewInvoiceComponent } from "../modal-preview-invoice/modal-preview-invoice.component";
import { ModalSelectShippingAddressComponent } from "../modal-select-shipping-address/modal-select-shipping-address.component";
import { ModalMoveParcelBetweenShipmentsComponent } from "../modal-move-parcel-between-shipments/modal-move-parcel-between-shipments.component";
import { ModalParcelFormComponent } from "../modal-parcel-form/modal-parcel-form.component";
import { ModalProductFormComponent } from "../modal-product-form/modal-product-form.component";
import { BlobService } from "src/app/core/services/blob.service";
@Component({
  selector: "app-detail",
  templateUrl: "./detail.component.html",
  styleUrls: ["./detail.component.scss"],
})
export class DetailComponent {
  shippingCommonService: NgSelectCustomItems = new NgSelectCustomItems();
  bsModalRef?: BsModalRef;
  shipmentInfo: ShipmentModel = null;
  shippingTermTypes: NgSelectItemModel[];
  shippingTerm: any = ShippingTermTypes.fca;

  termOfPaymentTypes: string[];
  termOfPayment: any = TermOfPayment.cod;

  airportTypes: NgSelectItemModel[];
  poaSelected: any;
  podSelected: any;

  checkAll: boolean = false;
  allIsSelect: boolean = false;
  hidden: boolean = false;
  dateDelivery: any;
  list: any;
  isEditForm: boolean = false;
  shipmentCode: string = null;
  selectedParcelIds: string[] = [];
  shippingAddress: ShippingAddressModel = null;
  modalMoveParcel: BsModalRef<ModalMoveParcelBetweenShipmentsComponent>;

  shipmentForm: UntypedFormGroup = this.formBuilder.group({
    shipmentCode: [{ value: "", disabled: true }],
    invoiceCode: ["", Validators.required],
    serviceType: ["AIR", Validators.required],
    POD: ["NRT", Validators.required],
    POA: ["HAN", Validators.required],
    description: [""],
    shippedVia: [""],
    remarks: [""],
    shippingTerm: ["EXW", Validators.required],
    termOfPayment: [""],
    customerCode: [""],
    deliveryAddress: [""],
    deliveryServiceNumber: [""],
    deliveryServiceTaxCode: [""],
    deliveryServiceName: [""],
    exportCertificate: [false],
    handoverDate: [new Date()],
    createInvoiceDate: [{ value: new Date(), disabled: true }],
    totalDwWeightKg: [{ value: 0, disabled: true }],
    grossWeight: [{ value: 0, disabled: true }],
    totalVolumn: [{ value: 0, disabled: true }],
    totalPriceJpy: [{ value: 0, disabled: true }],
  });

  constructor(
    private route: ActivatedRoute,
    private attributeService: AttributeService,
    private formBuilder: UntypedFormBuilder,
    private shipmentService: ShipmentService,
    private toastr: ToastrService,
    private router: Router,
    private notificationService: NotificationService,
    private modalService: BsModalService,
    private errorHandleService: ErrorHandleService,
  ) {
    this.getShipmentCode();
    this.getAllDropdownData();
  }

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.onChangeExportCertificate();
  }

  refeshData() {
    this.getShipmentInfo();
    this.getParcelList();
    this.selectedParcelIds = [];
  }

  getShipmentCode() {
    this.route.params.subscribe((params: Params) => {
      this.shipmentCode = params["shipmentCode"];
      if (!isEmpty(this.shipmentCode)) {
        this.isEditForm = true;
        this.refeshData();
      }
    });
  }

  getShipmentInfo() {
    this.shipmentService.getInfo(this.shipmentCode).subscribe({
      next: (res) => {
        this.setShipmentForm(res);
        this.shippingAddress = res.shippingAddress;
        this.shipmentInfo = res;
      },
      error: (err) => {
        this.errorHandleService.catch(err);
      },
    });
  }

  getParcelList() {
    this.shipmentService
      .getParcelList(this.shipmentCode, 1, 200000, "")
      .subscribe({
        next: (res) => {
          this.list = res.items;
        },
        error: (err) => {
          this.errorHandleService.catch(err);
        },
      });
  }

  getAllDropdownData() {
    this.getShippingTerms();
    this.getTermOfPayments();
    this.getAirportTypes();
  }

  getShippingTerms() {
    this.shippingTermTypes = [];
    this.attributeService.getShippingTerms().subscribe({
      next: (res) => {
        if (res.items.length > 0) {
          res.items.forEach((x) => {
            var shippingTerm: NgSelectItemModel = {
              text: x.name,
              value: x.code,
            };
            this.shippingTermTypes = [...this.shippingTermTypes, shippingTerm];
          });
        }
      },
      error: (err) => {
        this.errorHandleService.catch(err);
      },
    });
  }

  getTermOfPayments() {
    this.termOfPaymentTypes = [];
    this.attributeService.getTermOfPayments().subscribe({
      next: (res) => {
        if (res.items.length > 0) {
          res.items.forEach((x) => {
            this.termOfPaymentTypes = [...this.termOfPaymentTypes, x.code];
          });
        }
      },
      error: (err) => {
        this.errorHandleService.catch(err);
      },
    });
  }

  getAirportTypes() {
    this.airportTypes = [];
    this.attributeService.getAirports().subscribe({
      next: (res) => {
        if (res.items.length > 0) {
          res.items.forEach((x) => {
            var airport: NgSelectItemModel = {
              text: x.code,
              value: x.code,
            };
            this.airportTypes = [...this.airportTypes, airport];
          });
        }
      },
      error: (err) => {
        this.errorHandleService.catch(err);
      },
    });
  }

  setShipmentForm(model: ShipmentModel) {
    this.shipmentForm.patchValue({
      shipmentCode: model.shipmentCode,
      invoiceCode: model.invoiceCode,
      serviceType: model.serviceType,
      customerCode: model.customerCode,
      POD: model.pod,
      POA: model.poa,
      description: model.description,
      shippedVia: model.shippedVia,
      remarks: model.remarks,
      shippingTerm: model.shippingTerm,
      termOfPayment: model.termOfPayment,
      deliveryAddress: model.deliveryAddress,
      deliveryServiceNumber: model.deliveryServiceNumber,
      deliveryServiceTaxCode: model.deliveryServiceTaxCode,
      deliveryServiceName: model.deliveryServiceName,
      exportCertificate: model.exportCertificate,
      handoverDate: new Date(model.handoverDate),
      createInvoiceDate: new Date(model.createdAt),
      grossWeight: model.totalGrossWeight,
      totalVolumn: model.totalVolume.toFixed(2),
      totalDwWeightKg: model.totalDwWeightKg,
      totalPriceJpy: model.totalPriceJpy,
    });
    this.shipmentForm.markAsPristine();
  }

  deleteInvoice() {
    this.notificationService
      .showConfirm("Bạn có chắc chắn muốn xoá Invoice này?")
      .then((result) => {
        if (result.isConfirmed) {
          this.callServiceDeleteInvoice();
        }
      });
  }

  callServiceDeleteInvoice() {
    this.shipmentService.delete(this.shipmentCode).subscribe({
      next: (res) => {
        this.notificationService
          .showSuccessNotify("Xoá thành công!")
          .then((result) => {
            this.router.navigate([`quan-ly-don-hang`]);
          });
      },
      error: (err) => {
        this.errorHandleService.catch(err);
      },
    });
  }

  checkHasRequired(field: AbstractControl): boolean {
    return field.hasValidator(Validators.required);
  }

  onChangeExportCertificate() {
    const form = this.shipmentForm.controls;
    let isExportCertificate = form.exportCertificate.value;
    if (isExportCertificate) {
      form.deliveryAddress.setValidators(Validators.required);
      form.deliveryServiceNumber.setValidators(Validators.required);
      form.deliveryServiceTaxCode.setValidators(Validators.required);
      form.deliveryServiceName.setValidators(Validators.required);
    } else {
      form.deliveryAddress.removeValidators(Validators.required);
      form.deliveryAddress.setErrors(null);

      form.deliveryServiceNumber.removeValidators(Validators.required);
      form.deliveryServiceNumber.setErrors(null);

      form.deliveryServiceTaxCode.removeValidators(Validators.required);
      form.deliveryServiceTaxCode.setErrors(null);

      form.deliveryServiceName.removeValidators(Validators.required);
      form.deliveryServiceName.setErrors(null);
    }
  }
  // convenience getter for easy access to form fields
  get f() {
    return this.shipmentForm.controls;
  }

  createShipment() {
    if (!this.validateShipmentCreateForm()) {
      return;
    }
    var data = this.prepapeCreateShipmentRequest();
    this.shipmentService.create(data).subscribe({
      next: (res) => {
        this.router.navigate([
          `/quan-ly-don-hang/chi-tiet/${res.shipmentCode}`,
        ]);
      },
      error: (err) => {
        this.errorHandleService.catch(err);
      },
    });
  }

  prepapeCreateShipmentRequest(): ShipmentCreateModel {
    let form = this.shipmentForm.value;
    let result: ShipmentCreateModel = {
      invoiceCode: form.invoiceCode,
      serviceType: form.serviceType,
      POD: form.POD,
      POA: form.POA,
      description: form.description,
      shippedPer: form.shippedVia,
      remarks: form.remarks,
      shippingTerm: form.shippingTerm,
      termOfPayment: form.termOfPayment,
      exportCertificate: form.exportCertificate,
      createAt: new Date(),
      handoverDate: new Date(form.handoverDate),
      deliveryAddress: form.deliveryAddress,
      deliveryServiceNumber: form.deliveryServiceNumber,
      deliveryServiceTaxCode: form.deliveryServiceTaxCode,
      deliveryServiceName: form.deliveryServiceName,
    };
    return result;
  }
  validateShipmentCreateForm(): boolean {
    let isValid = true;
    let form = this.shipmentForm.controls;
    if (!this.checkRequireShipmentForm()) {
      isValid = false;
    }
    if (
      !isEmpty(form.POA.value) &&
      !isEmpty(form.POD.value) &&
      form.POA.value == form.POD.value
    ) {
      form.POA.setErrors({
        incorrect: true,
        mes: "POA không được trùng với POD",
      });
      isValid = false;
    }
    return isValid;
  }

  checkRequireShipmentForm(): boolean {
    let result = true;
    Object.keys(this.shipmentForm.controls).forEach((key: string) => {
      const abstractControl = this.shipmentForm.controls[key];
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
    });

    return result;
  }

  viewParcelDetail(parcelCode) {
    this.router.navigate([
      `quan-ly-don-hang/chi-tiet-kien-hang//${this.shipmentCode}/${parcelCode}`,
    ]);
  }

  removeManyParcel() {
    if (this.selectedParcelIds.length <= 0) {
      this.toastr.warning("Cần chọn kiện trước khi xoá");
      return;
    }

    this.notificationService
      .showConfirm(
        `Bạn chắc chắn muốn xoá ${this.selectedParcelIds.length} kiện này chứ?`
      )
      .then((result) => {
        if (result.isConfirmed) {
          this.callServiceRemoveManyParcel();
        }
      });
  }

  callServiceRemoveManyParcel() {
    let observableBatch = [];
    this.selectedParcelIds.forEach((x) => {
      observableBatch.push(
        this.shipmentService.deleteParcel(this.shipmentCode, x)
      );
    });

    forkJoin(observableBatch).subscribe({
      next: (res) => {
        this.refeshData();
        this.allIsSelect = false;
        this.checkAll = false;
      },
      error: (err) => {
        this.errorHandleService.catch(err);
      },
    });
  }

  async transferShipment() {
    // check form changed
    if (this.shipmentForm.dirty) {
      await this.updateShipment(true);
      this.openPreviewModal();
    } else {
      this.openPreviewModal();
    }
  }

  openPreviewModal() {
    if (this.shippingAddress == null || this.shippingAddress == undefined) {
      this.openModalSelectShippingAddress(true);
    } else {
      this.openModalPreviewInvoice();
    }
  }

  openModalPreviewInvoice() {
    const initialState: ModalOptions = {
      keyboard: false,
      backdrop: "static",
      class: "modal-xl modal-dialog-centered",
      initialState: {
        shipmentCode: this.shipmentCode,
        onSubmit: () => {
          this.transferToCustomer();
        },
        onClose: () => {
          this.refeshData();
        },
      },
    };
    this.modalService.show(ModalPreviewInvoiceComponent, initialState);
  }

  transferToCustomer() {
    this.shipmentService.transferToCustomer(this.shipmentCode).subscribe({
      next: (res) => {
        this.notificationService
          .showSuccessNotify("Truyền Invoice thành công")
          .then((result) => {
            this.router.navigate([`quan-ly-don-hang`]);
          });
        //this.refeshData();
      },
      error: (err) => {
        this.errorHandleService.catch(err);
      },
    });
  }

  openModalSelectShippingAddress(onSubmit: boolean = false) {
    const initialState: ModalOptions = {
      keyboard: false,
      backdrop: "static",
      class: "modal-xl modal-dialog-centered",
      initialState: {
        shipmentCode: this.shipmentCode,
        onSelected: () => {
          if (onSubmit) {
            setTimeout(() => this.openModalPreviewInvoice(), 500);
          } else {
            this.refeshData();
          }
        },
        onSkip: () => {
          setTimeout(() => this.openModalPreviewInvoice(), 500);
        },
      },
    };
    this.bsModalRef = this.modalService.show(
      ModalSelectShippingAddressComponent,
      initialState
    );
  }

  async updateShipment(isHideNotify: boolean = false) {
    if (!this.validateShipmentUpdateForm()) {
      return;
    }
    var data = this.prepapeUpdateShipmentRequest();

    return await this.shipmentService.update(data).subscribe({
      next: async (res) => {
        this.setShipmentForm(res);
        this.isEditForm = true;
        if (!isHideNotify) {
          this.notificationService.showSuccessNotify(
            "Cập nhật thông tin thành công"
          );
        }
      },
      error: (err) => {
        this.errorHandleService.catch(err);
      },
    });
  }

  prepapeUpdateShipmentRequest(): ShipmentUpdateModel {
    let form = this.shipmentForm.value;

    let result: ShipmentUpdateModel = {
      shipmentCode: this.shipmentCode,
      invoiceCode: form.invoiceCode,
      serviceType: form.serviceType,
      customerCode: form.customerCode,
      POD: form.POD,
      POA: form.POA,
      description: form.description,
      shippedPer: form.shippedVia,
      remarks: form.remarks,
      shippingTerm: form.shippingTerm,
      termOfPayment: form.termOfPayment,
      exportCertificate: form.exportCertificate,
      createAt: new Date(form.createInvoiceDate),
      handoverDate: new Date(form.handoverDate),
      deliveryAddress: form.deliveryAddress,
      deliveryServiceNumber: form.deliveryServiceNumber,
      deliveryServiceTaxCode: form.deliveryServiceTaxCode,
      deliveryServiceName: form.deliveryServiceName,
    };
    return result;
  }

  validateShipmentUpdateForm() {
    let isValid = true;
    let form = this.shipmentForm.controls;
    if (!this.validateShipmentCreateForm()) {
      isValid = false;
    }
    if (isEmpty(form.shipmentCode)) {
      isValid = false;
      form.shipmentCode.setErrors({
        incorrect: true,
        mes: "Đây là trường bắt buộc",
      });
    }

    return isValid;
  }

  openModalChangeInv() {
    if (this.selectedParcelIds.length <= 0) {
      this.toastr.warning("Chọn kiện hàng trước khi thực hiện thao tác");
      return;
    }
    const initialState: ModalOptions = {
      keyboard: true,
      backdrop: "static",
      class: "modal-dialog-centered",
      initialState: {
        shipmentCode: this.shipmentCode,
        parcelCodes: this.selectedParcelIds,
        onSuccess: () => this.refeshData(),
        onClose: () => this.closeModalChangeInv(),
      },
    };
    this.modalMoveParcel = this.modalService.show(
      ModalMoveParcelBetweenShipmentsComponent,
      initialState
    );
  }

  closeModalChangeInv() {
    this.modalMoveParcel.hide();
  }

  openModalCreateParcel() {
    if (!this.shipmentInfo.canUpdate) {
      this.toastr.warning("Trạng thái đơn hàng không phù hợp để thêm kiện");
      return;
    }
    this.openModalParcel();
  }

  selectAllParacel(e) {
    let isSelected = e.currentTarget.checked;
    if (isSelected) {
      this.checkAll = true;
      this.allIsSelect = true;
      this.list.forEach((element) => {
        if (element.canDelete) {
          this.selectedParcelIds.push(element.parcelCode);
        }
      });
    } else {
      this.allIsSelect = false;
      this.selectedParcelIds = [];
    }
  }

  selectParcelChange(e, parcelCode) {
    let isSelected = e.currentTarget.checked;
    if (isSelected) {
      this.selectedParcelIds.push(parcelCode);
    } else {
      const index = this.selectedParcelIds.indexOf(parcelCode);
      if (index > -1) {
        this.selectedParcelIds.splice(index, 1);
      }
    }
  }

  openModalUpdateParcel(parcelCode) {
    this.openModalParcel(parcelCode);
  }

  openModalParcel(parcelCode: string = null) {
    const initialState: ModalOptions = {
      keyboard: true,
      backdrop: "static",
      initialState: {
        parcelCode: parcelCode,
        shipmentInfo: this.shipmentInfo,
        refeshData: () => this.refeshData(),
      },
    };
    this.bsModalRef = this.modalService.show(
      ModalParcelFormComponent,
      initialState
    );
    this.bsModalRef.content.onModalShow();
  }

  openModalAddProduct(parcel: ShipmentParcelModel) {
    if (!parcel.canUpdate) {
      this.toastr.warning(
        "Trạng thái kiện hàng không phù hợp để thêm sản phẩm"
      );
      return;
    }
    const initialState: ModalOptions = {
      keyboard: true,
      backdrop: "static",
      class: "modal-xl modal-product-form modal-dialog-centered",
      initialState: {
        shipmentCode: this.shipmentCode,
        parcelCode: parcel.parcelCode,
        refeshData: () => this.refeshData(),
      },
    };
    let modal = this.modalService.show(ModalProductFormComponent, initialState);
    modal.content.onModalShow();
  }
  openModalDuplicateParcel(parcel: ShipmentParcelModel) {
    const initialState: ModalOptions = {
      keyboard: true,
      backdrop: "static",
      initialState: {
        customerEnterParcelCode: parcel.customerEnterParcelCode,
        parcelCode: parcel.parcelCode,
        shipmentCode: this.shipmentCode,
        isSuccess: () => {
          this.refeshData();
        },
      },
    };
    this.bsModalRef = this.modalService.show(
      ModalDuplicateParcelComponent,
      initialState
    );
  }

  downloadFileInvoice() {
    this.shipmentService.getExportExcelLink(this.shipmentCode).subscribe({
      next: (res) => {
        let link = document.createElement('a');
        link.href = res;
        link.click();
        link.remove()
      },
      error: (err) =>{
        this.errorHandleService.catch(err);
      }
    });
  }
}
