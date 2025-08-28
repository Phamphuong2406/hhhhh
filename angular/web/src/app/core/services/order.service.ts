import { Injectable } from '@angular/core';
import { BaseService } from './base.service';
import { HttpClient, HttpParams } from '@angular/common/http';
import { InvoiceStatusTypes, ShippingStatusTypes } from '../common/ng-select-item.const';

@Injectable({
  providedIn: 'root'
})
export class OrderService extends BaseService {
  private basePublicUrl = "/api/public/account"
  constructor(private http: HttpClient) { 
    super()
  }

  // getOrders(pageNumber: number, pageSize: number, searchText: string, invoiceStatus: InvoiceStatusTypes, shippingStatus: ShippingStatusTypes, from?: Date, to?: Date) {
  //   const body = new HttpParams()
  //     .set("pageNumber", pageNumber)
  //     .set("pageSize", pageSize)
  //     .set("searchText", searchText)
  //   return this.http.get(this.url(`${this.basePublicUrl}/register-account-ticket-list`), { params: body })
  // }
}
