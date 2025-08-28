import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DetailComponent } from './detail/detail.component';
import { ListKeywordComponent } from './list-keyword/list-keyword.component';

const routes: Routes = [{
        path:"",
        component: ListKeywordComponent
    },
    {
        path:"chi-tiet",
        component: DetailComponent
    }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PinKeywordRoutingModule { }
