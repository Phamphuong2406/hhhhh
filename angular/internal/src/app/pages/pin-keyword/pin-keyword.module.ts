import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PinKeywordRoutingModule } from './pin-keyword-routing.module';
import { DetailComponent } from './detail/detail.component';
import { ListKeywordComponent } from './list-keyword/list-keyword.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PaginationModule } from 'ngx-bootstrap/pagination';


@NgModule({
  declarations: [
    DetailComponent,
    ListKeywordComponent
  ],
  imports: [
    CommonModule,
    PinKeywordRoutingModule,
    PaginationModule,
    FormsModule,
    ReactiveFormsModule,
  ]
})
export class PinKeywordModule { }
