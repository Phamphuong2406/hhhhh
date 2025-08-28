/* eslint-disable @typescript-eslint/adjacent-overload-signatures */
import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, of, Subject } from "rxjs";

import { debounceTime, delay, distinctUntilChanged, switchMap, tap } from "rxjs/operators";
import { PagingResult } from "src/app/core/models/pagingResult.models";
import { CustomerModel } from "src/app/core/models/customer.models";
import { AccountService } from "src/app/core/services/account.service";
import { AccountModel } from "src/app/core/models/account.models";
import { ShipmentService } from "src/app/core/services/shipment.service";

interface State {
  page: number;
  pageSize: number;
  searchTerm: string;
  invoiceStatus: any;
  shippingStatus: any;
  startIndex: number;
  endIndex: number;
  totalRecords: number;
  from?: Date;
  to?: Date;
}

@Injectable({ providedIn: "root" })
export class ListOrderService {
  private _loading$ = new BehaviorSubject<boolean>(true);
  private _search$ = new Subject<void>();
  private _total$ = new BehaviorSubject<number>(0);
  public list$ = new BehaviorSubject<any>([]);
  private searchTerm$ = new Subject<string>();
  content?: any;
  products?: any;

  private _state: State = {
    page: 1,
    pageSize: 10,
    searchTerm: "",
    invoiceStatus: "",
    shippingStatus: "",
    startIndex: 0,
    endIndex: 9,
    totalRecords: 0,
  };

  constructor(private shipmentService: ShipmentService) {
    this.searchTerm$
      .pipe(
        debounceTime(500),
        distinctUntilChanged() // Chỉ gọi khi giá trị thay đổi
      )
      .subscribe((searchTerm) => {
        // Gọi hàm xử lý khi người dùng kết thúc việc gõ
        var searchTerm =  searchTerm.trim();
        this._set({ searchTerm });
      });

  }
  ngOnInit(): void {

  }

  get total$() {
    return this._total$.asObservable();
  }
  get loading$() {
    return this._loading$.asObservable();
  }
  get page() {
    return this._state.page;
  }
  get pageSize() {
    return this._state.pageSize;
  }
  get searchTerm() {
    return this._state.searchTerm;
  }

  get shippingStatus() {
    return this._state.shippingStatus;
  }
  get invoiceStatus() {
    return this._state.invoiceStatus;
  }

  get from() {
    return this._state.from;
  }
  get to() {
    return this._state.to;
  }

  set page(page: number) {
    this._set({ page });
  }

  set pageSize(pageSize: number) {
    this._set({ pageSize });
  }

  set searchTerm(searchTerm: string) {
    this.searchTerm$.next(searchTerm);

  }

  set shippingStatus(shippingStatus: string) {
    this._set({ shippingStatus });
  }

  set invoiceStatus(invoiceStatus: string) {
    this._set({ invoiceStatus });
  }


  set from(from: Date) {
    this._set({ from });
  }
  set to(to: Date) {
    this._set({ to });
  }

  private _set(patch: Partial<State>) {
    Object.assign(this._state, patch);
    this._search();
  }

  private _search() {
    const { pageSize, page, searchTerm, invoiceStatus, shippingStatus, from, to } = this._state;
    this.shipmentService.getList(
      page,
      pageSize,
      searchTerm,
      invoiceStatus,
      shippingStatus, from, to
    ).subscribe((result) => {
      this.list$.next(result.items);
      this._total$.next(result.totalCount);
    });;
  }

  refresh() {
    this._search();
  }
}
