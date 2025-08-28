import { Injectable } from "@angular/core";
import { BaseService } from "./base.service";
import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
import {
  AccountModel,
  ApproveTicketRegisterRequestModel,
  CreateUpdateSubAccountRequestModel,
  CreateUpdateTicketsRequestModel,
  RejectTicketRegisterRequestModel,
  SubAccountModel,
  TicketModel,
  TicketRegisterRequestModel,
  TicketUpdateModel,
} from "../models/account.models";
import { Observable } from "rxjs";
import { PagingResult } from "../models/pagingResult.models";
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
  constructor(private http: HttpClient) {
    super();
  }
  getAccountProfile(): Observable<AccountModel> {
    return this.http.get<AccountModel>(
      this.url(`${this.basePublicUrl}/profile`)
    );
  }

  getSubAccountProfile(): Observable<SubAccountModel[]> {
    return this.http.get<SubAccountModel[]>(
      this.url(`${this.basePublicUrl}/sub-account`)
    );
  }

  getUpdateTicket(): Observable<TicketUpdateModel[]> {
    return this.http.get<TicketUpdateModel[]>(
      this.url(`${this.basePublicUrl}/update-account-ticket`)
    );
  }

  createOrUpdateSubAccount(model: CreateUpdateSubAccountRequestModel) {
    return this.http.put<SubAccountModel[]>(
      this.url(`${this.basePublicUrl}/sub-account`),
      model,
      { responseType: "text" as "json" }
    );
  }

  deleteSubAccount(email: string) {
    return this.http.delete<SubAccountModel[]>(
      this.url(`${this.basePublicUrl}/sub-account?email=${email}`),
      { responseType: "text" as "json" }
    );
  }

  getTicketByStateId(stateId: string): Observable<TicketModel> {
    return this.http.get<TicketModel>(
      this.url(`${this.basePublicUrl}/state/${stateId}`)
    );
  }

  ticketRegister(request: TicketRegisterRequestModel) {
    return this.http.post(
      this.url(`${this.basePublicUrl}/ticket-register`),
      request,
      { responseType: "text" }
    );
  }

  createUpdateTickets(request: CreateUpdateTicketsRequestModel) {
    return this.http.post(
      this.url(`${this.basePublicUrl}/ticket-update`),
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

  approveTicketRegister(request: ApproveTicketRegisterRequestModel) {
    return this.http.post(
      this.url(`${this.basePublicUrl}/approve-ticket-register`),
      request,
      { responseType: "text" }
    );
  }

  rejectTicketRegister(request: RejectTicketRegisterRequestModel) {
    return this.http.post(
      this.url(`${this.basePublicUrl}/reject-ticket-register`),
      request,
      { responseType: "text" }
    );
  }

  //#region Shipping Address

  shippingAddressInfo(addressId: string): Observable<ShippingAddressModel> {
    return this.http.get<ShippingAddressModel>(
      this.url(`${this.basePublicUrl}/shipping-address-info/${addressId}`)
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

  createShippingAddress(
    request: ShippingAddressCreateModel
  ): Observable<ShippingAddressModel> {
    return this.http.post<ShippingAddressModel>(
      this.url(`${this.basePublicUrl}/shipping-address`),
      request
    );
  }

  updateShippingAddress(
    request: ShippingAddressUpdateModel
  ): Observable<ShippingAddressModel> {
    return this.http.put<ShippingAddressModel>(
      this.url(`${this.basePublicUrl}/shipping-address`),
      request
    );
  }

  deleteShippingAddress(addressId: string): Observable<string> {
    return this.http.delete<string>(
      this.url(`${this.basePublicUrl}/shipping-address/${addressId}`),
      { responseType: "text" as "json" }
    );
  }

  undoDeleteShippingAddress(id: string): Observable<ShippingAddressModel> {
    return this.http.delete<ShippingAddressModel>(
      this.url(`${this.basePublicUrl}/${id}/undo-delete-shipping-address`)
    );
  }

  //#endregion
}
