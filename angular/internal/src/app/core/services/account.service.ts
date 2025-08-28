import { Injectable } from "@angular/core";
import { BaseService } from "./base.service";
import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
import {
  AccountModel,
  ApproveTicketRegisterRequestModel,
  ApproveTicketUpdateRequestModel,
  CreateUpdateAccountRequestModel,
  CreateUpdateSubAccountRequestModel,
  RejectTicketRegisterRequestModel,
  RejectTicketUpdateRequestModel,
  SubAccountModel,
  TicketModel,
  TicketRegisterRequestModel,
  TicketUpdateModel,
} from "../models/account.models";
import { Observable } from "rxjs";
import { PagingResult } from "../models/pagingResult.models";
import { isDate } from "lodash";
import {
  ShippingAddressCreateModel,
  ShippingAddressModel,
  ShippingAddressUpdateModel,
} from "../models/shipping-address.models";

@Injectable({
  providedIn: "root",
})
export class AccountService extends BaseService {
  private basePublicUrl = "/api/public/account";
  private baseInternalUrl = "/api/internal/account";
  constructor(private http: HttpClient) {
    super();
  }

  customerList(
    pageNumber: number,
    pageSize: number,
    customerType: string,
    searchText: string,
    status: string,
    from?: Date,
    to?: Date
  ): Observable<PagingResult<AccountModel>> {
    let body = new HttpParams()
      .set("pageNumber", pageNumber)
      .set("pageSize", pageSize)
      .set("customerType", customerType)
      .set("searchText", searchText)
      .set("status", status);
    if (isDate(from)) {
      body = body.set("from", from.toDateString());
    }
    if (isDate(to)) {
      body = body.set("to", to.toDateString());
    }

    return this.http.get<PagingResult<AccountModel>>(
      this.url(`${this.baseInternalUrl}/account`),
      { params: body }
    );
  }

  getDetaiCustomerByCode(code: string): Observable<AccountModel> {
    return this.http.get<AccountModel>(
      this.url(`${this.baseInternalUrl}/account-by-code?customerCode=${code}`)
    );
  }

  getUpdateTicketByCode(code: string): Observable<TicketUpdateModel[]> {
    return this.http.get<TicketUpdateModel[]>(
      this.url(
        `${this.baseInternalUrl}/update-account-ticket?customerCode=${code}`
      )
    );
  }

  getTicketByStateId(stateId: string): Observable<TicketModel> {
    return this.http.get<TicketModel>(
      this.url(`${this.baseInternalUrl}/state/${stateId}`)
    );
  }

  deleteAccount(email: string): Observable<string> {
    return this.http.delete<string>(
      this.url(`${this.baseInternalUrl}/account?email=${email}`),
      { responseType: "text" as "json" }
    );
  }

  changeStatusAccount(customerCode: string, active: boolean) {
    const params = new HttpParams()
      .set("customerCode", customerCode)
      .set("active", String(active));
    return this.http.post(
      this.url(`${this.baseInternalUrl}/change-customer-status`),
      {},
      { params: params, responseType: "text" }
    );
  }

  updateAccount(model: CreateUpdateAccountRequestModel): Observable<string> {
    return this.http.put<string>(this.url(`${this.baseInternalUrl}`), model, {
      responseType: "text" as "json",
    });
  }

  ticketRegister(request: TicketRegisterRequestModel) {
    return this.http.post(
      this.url(`${this.basePublicUrl}/ticket-register`),
      request,
      { responseType: "text" }
    );
  }

  generatePasswordlessToken(email: string) {
    const body = new HttpParams().set("email", email);

    const header = new HttpHeaders().set(
      "Content-Type",
      "application/x-www-form-urlencoded"
    );
    return this.http.post(
      this.url(`${this.basePublicUrl}/generate-passwordless-token`),
      body.toString(),
      { responseType: "text", headers: header }
    );
  }

  getTickerRegisterList(
    pageNumber: number,
    pageSize: number,
    searchText: string
  ) {
    const body = new HttpParams()
      .set("pageNumber", pageNumber)
      .set("pageSize", pageSize)
      .set("searchText", searchText);
    return this.http.get(
      this.url(`${this.baseInternalUrl}/register-account-ticket-list`),
      { params: body }
    );
  }

  approveTicketRegister(request: ApproveTicketRegisterRequestModel) {
    return this.http.post(
      this.url(`${this.baseInternalUrl}/approve-ticket-register`),
      request,
      { responseType: "text" }
    );
  }

  rejectTicketRegister(request: RejectTicketRegisterRequestModel) {
    return this.http.post(
      this.url(`${this.baseInternalUrl}/reject-ticket-register`),
      request,
      { responseType: "text" }
    );
  }

  approveTicketUpdate(request: ApproveTicketUpdateRequestModel) {
    return this.http.post(
      this.url(`${this.baseInternalUrl}/approve-ticket-update`),
      request,
      { responseType: "text" }
    );
  }

  rejectTicketUpdate(request: RejectTicketUpdateRequestModel) {
    return this.http.post(
      this.url(`${this.baseInternalUrl}/reject-ticket-update`),
      request,
      { responseType: "text" }
    );
  }

  getSubAccountProfile(customerCode: string): Observable<SubAccountModel[]> {
    return this.http.get<SubAccountModel[]>(
      this.url(
        `${this.baseInternalUrl}/sub-account?customerCode=${customerCode}`
      )
    );
  }

  createOrUpdateSubAccount(model: CreateUpdateSubAccountRequestModel) {
    return this.http.put<SubAccountModel[]>(
      this.url(`${this.baseInternalUrl}/sub-account`),
      model,
      { responseType: "text" as "json" }
    );
  }

  deleteSubAccount(email: string, customerCode: string) {
    return this.http.delete<SubAccountModel[]>(
      this.url(
        `${this.baseInternalUrl}/sub-account?email=${email}&customerCode=${customerCode}`
      ),
      { responseType: "text" as "json" }
    );
  }

  //shiping address
  updateShippingAddress(
    request: ShippingAddressUpdateModel
  ): Observable<ShippingAddressModel> {
    return this.http.put<ShippingAddressModel>(
      this.url(`${this.basePublicUrl}/shipping-address`),
      request
    );
  }

  createShippingAddress(
    request: ShippingAddressCreateModel
  ): Observable<ShippingAddressModel> {
    return this.http.post<ShippingAddressModel>(
      this.url(`${this.basePublicUrl}/shipping-address`),
      request
    );
  }

  shippingAddressInfo(addressId: string): Observable<ShippingAddressModel> {
    return this.http.get<ShippingAddressModel>(
      this.url(`${this.basePublicUrl}/shipping-address-info/${addressId}`)
    );
  }

  deleteShippingAddress(addressId: string): Observable<string> {
    return this.http.delete<string>(
      this.url(`${this.basePublicUrl}/shipping-address/${addressId}`),
      { responseType: "text" as "json" }
    );
  }
  shippingAddressList(
    pageNumber: number = 1,
    pageSize: number = 200000,
    searchText: string = ""
  ) {
    let body = new HttpParams()
      .set("pageNumber", pageNumber)
      .set("pageSize", pageSize)
      .set("searchText", searchText);

    return this.http.get<PagingResult<ShippingAddressModel>>(
      this.url(`${this.basePublicUrl}/shipping-address-list`),
      { params: body }
    );
  }
}
