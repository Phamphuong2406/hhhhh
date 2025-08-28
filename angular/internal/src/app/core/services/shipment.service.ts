import { Injectable } from '@angular/core';
import { BaseService } from './base.service';
import { HttpClient, HttpParams } from '@angular/common/http';
import { PagingResult } from '../models/pagingResult.models';
import { Observable } from 'rxjs';
import { ShipmentCreateModel, ShipmentModel, ShipmentUpdateModel } from '../models/shipment.models'
import { isDate, isEmpty } from 'lodash';
import { ShipmentParcelCreateModel, ShipmentParcelModel, ShipmentParcelUpdateModel } from '../models/shipment-parcel.models';
import { ShipmentImportManyProductRequestModel, ShipmentProductCreateModel, ShipmentProductModel, ShipmentProductUpdateModel, ShipmentUploadExcelProductResponseModel, ShipmentUploadProductExcelRequestModel } from '../models/shipment-product.models';
import { InvoiceStatusTypes, ShippingStatusTypes } from '../common/ng-select-item.const';

@Injectable({
  providedIn: 'root'
})
export class ShipmentService extends BaseService {
  private baseInternalUrl = "/api/internal/shipment";
  private moving_parcel_key = "moving_parcel";
  private basePublicUrl = "/api/public/shipment";

  constructor(private http: HttpClient) {
    super()
  }

  //#region Shipment 

  getList(pageNumber: number, pageSize: number,searchText?:string, invoiceStatus?: InvoiceStatusTypes, shippingStatus?: ShippingStatusTypes, createdAtFrom?: Date, createdAtTo?: Date): Observable<PagingResult<ShipmentModel>> {
    let body = new HttpParams()
      .set("pageNumber", pageNumber)
      .set("pageSize", pageSize)

    if (invoiceStatus != null && invoiceStatus != undefined) {
      body = body.set("invoiceStatus", invoiceStatus)
    }
    if (shippingStatus != null && shippingStatus != undefined) {
      body = body.set("shippingStatus", shippingStatus)
    }
    if (isDate(createdAtFrom)) {
      body = body.set("createdAtFrom", createdAtFrom.toDateString())
    }
    if (isDate(createdAtTo)) {
      body = body.set("createdAtTo", createdAtTo.toDateString())
    }
    if (!isEmpty(searchText)) {
      body = body.set("searchText", searchText)
    }
    return this.http.get<PagingResult<ShipmentModel>>(this.url(`${this.baseInternalUrl}`), { params: body })
  }

  getInfo(shipmentCode: string): Observable<ShipmentModel> {
    let body = new HttpParams()
      .set("shipmentCode", shipmentCode)
    return this.http.get<ShipmentModel>(this.url(`${this.baseInternalUrl}/info`), { params: body });
  }

  create(model: ShipmentCreateModel): Observable<ShipmentModel> {
    return this.http.post<ShipmentModel>(this.url(`${this.baseInternalUrl}`), model);
  }

  update(model: ShipmentUpdateModel): Observable<ShipmentModel> {
    return this.http.put<ShipmentModel>(this.url(`${this.baseInternalUrl}`), model);
  }

  delete(shipmentCode: string): Observable<string> {
    let body = new HttpParams()
      .set("shipmentCode", shipmentCode);
    return this.http.delete<string>(this.url(`${this.baseInternalUrl}`), { params: body, responseType: 'text' as 'json' });
  }

  undoDelete(id: string): Observable<ShipmentModel> {
    return this.http.post<ShipmentModel>(this.url(`${this.baseInternalUrl}/${id}/undo-delete`), null)
  }

  transferToCustomer(shipmentCode: string): Observable<ShipmentModel> {
    let body = new HttpParams().set("shipmentCode", shipmentCode)
    return this.http.post<ShipmentModel>(this.url(`${this.baseInternalUrl}/transfer-to-customer`), body)
  }

  markAsConfirmed(shipmentCode: string): Observable<ShipmentModel> {
    let body = new HttpParams().set("shipmentCode", shipmentCode)
    return this.http.post<ShipmentModel>(this.url(`${this.baseInternalUrl}/mark-as-confirmed`), body)
  }

  markAsComplete(shipmentCode: string): Observable<ShipmentModel> {
    let body = new HttpParams().set("shipmentCode", shipmentCode)
    return this.http.post<ShipmentModel>(this.url(`${this.baseInternalUrl}/mark-as-complete`), body)
  }

  changeShippingAddress(shipmentCode: string, addressId: string) {
    let body = new HttpParams().set("shipmentCode", shipmentCode)
    return this.http.post<ShipmentModel>(this.url(`${this.baseInternalUrl}/change-shipping-address/${addressId}`), body)
  }

  getExportExcelLink(shipmentCode: string): Observable<string>{
    let body = new HttpParams().set("shipmentCode", shipmentCode)
    return this.http.post<string>(this.url(`${this.baseInternalUrl}/export-excel-link`), body, {responseType: 'text' as 'json'});
  }
  //#endregion

  //#region Parcel

  getParcelInfo(shipmentCode: string, parcelCode: string): Observable<ShipmentParcelModel> {
    let body = new HttpParams()
      .set("shipmentCode", shipmentCode)
      .set("parcelCode", parcelCode)
    return this.http.get<ShipmentParcelModel>(this.url(`${this.baseInternalUrl}/parcel-info`), { params: body })
  }

  getParcelList(shipmentCode: string, pageNumber: number = 1, pageSize: number= 20000, searchText: string = ""): Observable<PagingResult<ShipmentParcelModel>> {
    let body = new HttpParams()
      .set("pageNumber", pageNumber)
      .set("pageSize", pageSize)
      .set("shipmentCode", shipmentCode)
      .set("searchText", searchText)

    return this.http.get<PagingResult<ShipmentParcelModel>>(this.url(`${this.baseInternalUrl}/parcel-list`), { params: body })
  }

  createParcel(model: ShipmentParcelCreateModel): Observable<ShipmentParcelModel> {
    return this.http.post<ShipmentParcelModel>(this.url(`${this.baseInternalUrl}/parcel`), model);
  }

  updateParcel(model: ShipmentParcelUpdateModel): Observable<ShipmentParcelModel> {
    return this.http.put<ShipmentParcelModel>(this.url(`${this.baseInternalUrl}/parcel`), model)
  }

  deleteParcel(shipmentCode: string, parcelCode: string) {
    let body = new HttpParams()
      .set("shipmentCode", shipmentCode)
      .set("parcelCode", parcelCode)
    return this.http.delete<string>(this.url(`${this.baseInternalUrl}/parcel`), { params: body })
  }

  undoDeleteParcel(id: string) {
    return this.http.post<string>(this.url(`${this.baseInternalUrl}/${id}/undo-delete-parcel`), null)
  }

  // đang thiếu api intenal clone parcel 
  cloneParcel(parcelCode: string, shipmentCode: string, customerEnterParcelCode: string): Observable<ShipmentParcelModel> {
    let body = new HttpParams()
      .set("parcelCode", parcelCode)
      .set("shipmentCode", shipmentCode)
      .set("customerEnterParcelCode", customerEnterParcelCode)
    return this.http.post<ShipmentParcelModel>(this.url(`${this.basePublicUrl}/clone-parcel`),body )
  }

  moveParcelBetweenShipments(parcelCode: string, sourceShipmentCode: string, destinationShipmentCode: string): Observable<ShipmentParcelModel> {
    let body = new HttpParams()
      .set("sourceShipmentCode", sourceShipmentCode)
      .set("destinationShipmentCode", destinationShipmentCode)
      .set("parcelCode", parcelCode)
    return this.http.post<ShipmentParcelModel>(this.url(`${this.basePublicUrl}/move-parcel-between-shipments`),body )
  }

  //#endregion

  //#region Product

  getProductInfo(shipmentCode: string, id: number): Observable<ShipmentProductModel> {
    return this.http.get<ShipmentProductModel>(this.url(`${this.baseInternalUrl}/${id}/product-info?shipmentCode=${shipmentCode}`))
  }

  getProductList(shipmentCode: string, parcelCode, pageNumber: number = 1, pageSize: number = 200000, searchText: string = ""): Observable<PagingResult<ShipmentProductModel>> {
    let body = new HttpParams()
      .set("pageNumber", pageNumber)
      .set("pageSize", pageSize)
      .set("shipmentCode", shipmentCode)
      .set("parcelCode", parcelCode)
      .set("searchText", searchText)

    return this.http.get<PagingResult<ShipmentProductModel>>(this.url(`${this.baseInternalUrl}/product-list`), { params: body })
  }

  createProduct(model: ShipmentProductCreateModel): Observable<ShipmentProductModel> {
    return this.http.post<ShipmentProductModel>(this.url(`${this.baseInternalUrl}/product`), model);
  }

  updateProduct(model: ShipmentProductUpdateModel): Observable<ShipmentProductModel> {
    return this.http.put<ShipmentProductModel>(this.url(`${this.baseInternalUrl}/product`), model)
  }

  deleteProduct(shipmentCode: string, id: number) {
    let body = new HttpParams()
      .set("shipmentCode", shipmentCode)
    return this.http.delete<string>(this.url(`${this.baseInternalUrl}/${id}/product`), { params: body })
  }

  undoDeleteProduct(id: string) {
    return this.http.post<string>(this.url(`${this.baseInternalUrl}/${id}/undo-delete-product`), null)
  }
  getLookup(purpose: string, pageNumber: number, pageSize: number, searchText?: string): Observable<PagingResult<ShipmentModel>> {
    let body = new HttpParams()
      .set("purpose", purpose)
      .set("pageNumber", pageNumber)
      .set("pageSize", pageSize)

    if (searchText != null && searchText != undefined) {
      body = body.set("searchText", searchText)
    }

    return this.http.get<PagingResult<ShipmentModel>>(this.url(`${this.basePublicUrl}/lookup`), { params: body })
  }

  getShipmentCanAddParcel(): Observable<PagingResult<ShipmentModel>> {
    return this.getLookup(this.moving_parcel_key, 1, 200000)
  }
}
