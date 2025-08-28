import { RouterModule, Routes } from "@angular/router";
import { ListKeywordComponent } from "./list-keyword/list-keyword.component";
import { NgModule } from "@angular/core";
import { DetailComponent } from "./detail/detail.component";

const routes: Routes = [
  {
    path: "",
    component: ListKeywordComponent,
  },
  {
    path: "chi-tiet",
    component: DetailComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class KeywordRoutingModule {}
