import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { OrderRoutingModule } from "./order-routing.module";
import { ListComponent } from "./list/list.component";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { UIModule } from "src/app/shared/ui/ui.module";
import { NgSelectModule } from "@ng-select/ng-select";
import { AlertModule } from "ngx-bootstrap/alert";
import { PaginationModule } from "ngx-bootstrap/pagination";
import { BsDatepickerModule } from "ngx-bootstrap/datepicker";
import { PackageDetailComponent } from "./package-detail/package-detail.component";
import { ModalProductFormComponent } from "./modal-product-form/modal-product-form.component";
import { ModalAddManyProductComponent } from "./modal-add-many-product/modal-add-many-product.component";
import { ModalUploadFileComponent } from "./modal-upload-file/modal-upload-file.component";
import { ModalParcelFormComponent } from "./modal-parcel-form/modal-parcel-form.component";
import { ModalDuplicateParcelComponent } from "./modal-duplicate-parcel/modal-duplicate-parcel.component";
import { DetailComponent } from "./detail/detail.component";
import { ModalPreviewInvoiceComponent } from "./modal-preview-invoice/modal-preview-invoice.component";
import { ModalShippingAddressFormComponent } from "./modal-shipping-address-form/modal-shipping-address-form.component";

@NgModule({
  declarations: [
    ListComponent,
    PackageDetailComponent,
    ModalProductFormComponent,
    ModalAddManyProductComponent,
    ModalUploadFileComponent,
    ModalParcelFormComponent,
    ModalDuplicateParcelComponent,
    DetailComponent,
    ModalPreviewInvoiceComponent,
    ModalShippingAddressFormComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    UIModule,
    NgSelectModule,
    AlertModule.forRoot(),
    PaginationModule.forRoot(),
    BsDatepickerModule.forRoot(),
    OrderRoutingModule,
  ],
})
export class OrderModule {}
