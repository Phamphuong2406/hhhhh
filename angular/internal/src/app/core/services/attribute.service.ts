import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseService } from './base.service';
import { AttributeModel } from '../models/attribute.models';
import { PagingResult } from '../models/pagingResult.models';



@Injectable({
  providedIn: 'root'
})


export class AttributeService extends BaseService {
  private basePublicUrl = "/api/common/attribute"
  private PRODUCT_CATEGORY = "COMMON.PRODUCT_CATEGORY";
  private SHIPPING_TERM = "COMMON.SHIPPING_TERM";
  private TERM_OF_PAYMENT = "COMMON.TERM_OF_PAYMENT";
  private AIRPORT = "COMMON.AIRPORT";
  private PACKAGE_TYPE = "COMMON.PACKAGE_TYPE";

  constructor(private http: HttpClient) {
    super()
  }

  getProductCategory(pageSize: number = 200000, pageNumber: number = 1) {
    return this.http.get<PagingResult<AttributeModel>>(this.url(`${this.basePublicUrl}?type=${this.PRODUCT_CATEGORY}&pageSize=${pageSize}&pageNumber=${pageNumber}`))
  }

  getShippingTerms(pageSize: number = 200000, pageNumber: number = 1) {
    return this.http.get<PagingResult<AttributeModel>>(this.url(`${this.basePublicUrl}?type=${this.SHIPPING_TERM}&pageSize=${pageSize}&pageNumber=${pageNumber}`))
  }

  getTermOfPayments(pageSize: number = 200000, pageNumber: number = 1) {
    return this.http.get<PagingResult<AttributeModel>>(this.url(`${this.basePublicUrl}?type=${this.TERM_OF_PAYMENT}&pageSize=${pageSize}&pageNumber=${pageNumber}`))
  }

  getAirports(pageSize: number = 200000, pageNumber: number = 1) {
    return this.http.get<PagingResult<AttributeModel>>(this.url(`${this.basePublicUrl}?type=${this.AIRPORT}&pageSize=${pageSize}&pageNumber=${pageNumber}`))
  }
  
  getParcelTypes(pageSize: number = 200000, pageNumber: number = 1) {
    return this.http.get<PagingResult<AttributeModel>>(this.url(`${this.basePublicUrl}?type=${this.PACKAGE_TYPE}&pageSize=${pageSize}&pageNumber=${pageNumber}`))
  }
}
