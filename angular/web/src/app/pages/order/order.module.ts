import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OrderRoutingModule } from './order-routing.module';
import { ListComponent } from './list/list.component';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { DetailComponent } from './detail/detail.component';
import { PackageDetailComponent } from './package-detail/package-detail.component';
import { UIModule } from 'src/app/shared/ui/ui.module';
import { ModalParcelFormComponent } from './modal-parcel-form/modal-parcel-form.component';
import { ModalProductFormComponent } from './modal-product-form/modal-product-form.component';
import { ClickOutsideDirective } from 'src/app/core/directives/click-outside.directive';
import { ModalSelectShippingAddressComponent } from './modal-select-shipping-address/modal-select-shipping-address.component';
import { ModalShippingAddressFormComponent as ModalShippingAddressFormComponent } from './modal-shipping-address-form/modal-shipping-address-form.component';
import { ModalPreviewInvoiceComponent } from './modal-preview-invoice/modal-preview-invoice.component';
import { ModalAddManyProductComponent } from './modal-add-many-product/modal-add-many-product.component';
import { ModalUploadFileComponent } from './modal-upload-file/modal-upload-file.component';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { ModalUploadFileInvComponent } from './modal-upload-file-inv/modal-upload-file-inv.component';
import { ModalMoveParcelBetweenShipmentsComponent } from './modal-move-parcel-between-shipments/modal-move-parcel-between-shipments.component';
import { ModalMoveParcelSuccessComponent } from './modal-move-parcel-success/modal-move-parcel-success.component';
import { ModalDuplicateParcelComponent } from './modal-duplicate-parcel/modal-duplicate-parcel.component';
import { ModalChooseAddressForInvComponent } from './modal-choose-address-for-inv/modal-choose-address-for-inv.component';


@NgModule({
  declarations: [
    ListComponent,
    DetailComponent,
    PackageDetailComponent,
    ModalParcelFormComponent,
    ModalProductFormComponent,
    ModalShippingAddressFormComponent,
    ClickOutsideDirective,
    ModalPreviewInvoiceComponent,
    ModalSelectShippingAddressComponent,
    ModalAddManyProductComponent,
    ModalUploadFileComponent,
    ModalUploadFileInvComponent,
    ModalMoveParcelBetweenShipmentsComponent,
    ModalMoveParcelSuccessComponent,
    ModalDuplicateParcelComponent,
    ModalChooseAddressForInvComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    UIModule,
    NgSelectModule,
    BsDatepickerModule.forRoot(),
    PaginationModule.forRoot(),
    OrderRoutingModule
  ]
})
export class OrderModule { }
