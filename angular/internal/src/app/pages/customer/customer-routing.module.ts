import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TicketRegisterComponent } from './ticket-register/ticket-register.component';
import { TickerRegisterDetailComponent } from './ticker-register-detail/ticker-register-detail.component';
import { ListCustomerComponent } from './list-customer/list-customer.component';
import { DetailComponent } from './detail/detail.component';

const routes: Routes = [
  {
    path: "duyet-ho-so",
    component: TicketRegisterComponent,
  },
  {
    path: "duyet-ho-so/chi-tiet/:stateId",
    component: TickerRegisterDetailComponent,
  },

  {
    path: "doanh-nghiep",
    component: ListCustomerComponent,
    data: {type: "ENTERPRISE"}
  },
  {
    path: "ca-nhan",
    component: ListCustomerComponent,
    data: {type: "INDIVIDUAL"}
  },
  {
    path: "chi-tiet/:customerCode",
    component: DetailComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CustomerRoutingModule { }
