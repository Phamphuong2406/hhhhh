import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListComponent } from './list/list.component';
import { DetailComponent } from './detail/detail.component';
import { PackageDetailComponent } from './package-detail/package-detail.component';

const routes: Routes = [
  {
    path: "",
    component: ListComponent,
  },
  {
    path: "chi-tiet",
    component: DetailComponent,
  },
  {
    path: "chi-tiet/:shipmentCode",
    component: DetailComponent,
  },
  {
    path: "chi-tiet-kien-hang",
    component: PackageDetailComponent,
  },
  {
    path: "chi-tiet-kien-hang/:shipmentCode/:parcelCode",
    component: PackageDetailComponent,
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrderRoutingModule { }
