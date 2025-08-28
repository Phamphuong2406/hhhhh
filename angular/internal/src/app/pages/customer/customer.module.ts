import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CustomerRoutingModule } from './customer-routing.module';
import { TicketRegisterComponent } from './ticket-register/ticket-register.component';
import { UIModule } from 'src/app/shared/ui/ui.module';
import { PaginationModule } from "ngx-bootstrap/pagination";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { TickerRegisterDetailComponent } from './ticker-register-detail/ticker-register-detail.component';
import { NgSelectModule } from '@ng-select/ng-select';
import { AlertModule } from 'ngx-bootstrap/alert';
import { ListCustomerComponent } from './list-customer/list-customer.component';
import { DetailComponent } from './detail/detail.component';



@NgModule({
  declarations: [
    TicketRegisterComponent,
    TickerRegisterDetailComponent,
    ListCustomerComponent,
    DetailComponent,
  ],
  imports: [
    CommonModule,
    CustomerRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    UIModule,
    NgSelectModule,
    AlertModule.forRoot(),
    PaginationModule.forRoot(),
    BsDatepickerModule.forRoot(),
  ]
})
export class CustomerModule { }
