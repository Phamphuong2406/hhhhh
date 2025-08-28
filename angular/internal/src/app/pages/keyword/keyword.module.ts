import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ListKeywordComponent } from "./list-keyword/list-keyword.component";
import { KeywordRoutingModule } from "./keyword-routing.module";
import { PaginationModule } from "ngx-bootstrap/pagination";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { DetailComponent } from "./detail/detail.component";

@NgModule({
  declarations: [ListKeywordComponent, DetailComponent],
  imports: [
    CommonModule,
    KeywordRoutingModule,
    PaginationModule,
    FormsModule,
    ReactiveFormsModule,
  ],
})
export class KeywordModule {}
