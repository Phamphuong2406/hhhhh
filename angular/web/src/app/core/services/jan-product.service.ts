import { Injectable } from '@angular/core';
import { BaseService } from './base.service';
import { HttpClient, HttpParams } from '@angular/common/http';
import { isDate } from 'lodash';
import { Observable } from 'rxjs';
import { PagingResult } from '../models/pagingResult.models';
import { JanProductModel } from '../models/jan-product.models';

@Injectable({
  providedIn: 'root'
})
export class JanProductService  extends BaseService {
  private basePublicUrl = "/api/common/jan-product";

  constructor(private http: HttpClient) {
    super()
  }

  getList(searchText :string ,pageNumber: number = 1, pageSize: number = 50): Observable<PagingResult<JanProductModel>> {
    let body = new HttpParams()
      .set("searchText", searchText)
      .set("pageNumber", pageNumber)
      .set("pageSize", pageSize)
  
    return this.http.get<PagingResult<JanProductModel>>(this.url(`${this.basePublicUrl}`), { params: body })
  }

  getCategories(customerCode: string = '', pageSize: number = 200000, pageNumber: number = 1, searchText: string = "") {
    let body = new HttpParams()
      .set("searchText", searchText)
      .set("pageNumber", pageNumber)
      .set("pageSize", pageSize)
      .set("customerCode", customerCode)
    return this.http.get<PagingResult<string>>(this.url(`${this.basePublicUrl}/category`), { params: body })
  }
}
