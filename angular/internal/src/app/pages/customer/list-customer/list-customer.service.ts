/* eslint-disable @typescript-eslint/adjacent-overload-signatures */
import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, of, Subject } from "rxjs";

import {
  debounceTime,
  delay,
  distinctUntilChanged,
  switchMap,
  tap,
} from "rxjs/operators";
import { PagingResult } from "src/app/core/models/pagingResult.models";
import { CustomerModel } from "src/app/core/models/customer.models";
import { AccountService } from "src/app/core/services/account.service";
import { AccountModel } from "src/app/core/models/account.models";

interface State {
  page: number;
  pageSize: number;
  searchTerm: string;
  status: string;
  customerType: string;
  startIndex: number;
  endIndex: number;
  totalRecords: number;
  from?: Date;
  to?: Date;
}

@Injectable({ providedIn: "root" })
export class ListCustomerService {
  private _loading$ = new BehaviorSubject<boolean>(true);
  private _search$ = new Subject<void>();
  private _total$ = new BehaviorSubject<number>(0);
  public customerList$ = new BehaviorSubject<any>([]);
  private searchTerm$ = new Subject<string>();
  content?: any;
  products?: any;

  private _state: State = {
    page: 1,
    pageSize: 10,
    searchTerm: "",
    customerType: "",
    startIndex: 0,
    status: "",
    endIndex: 9,
    totalRecords: 0,
  };

  constructor(private accountService: AccountService) {
    this.searchTerm$
      .pipe(
        debounceTime(500),
        distinctUntilChanged() // Chỉ gọi khi giá trị thay đổi
      )
      .subscribe((searchTerm) => {
        // Gọi hàm xử lý khi người dùng kết thúc việc gõ
        this._set({ searchTerm });
      });
  }
  ngOnInit(): void {}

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
  get status() {
    return this._state.status;
  }
  get customerType() {
    return this._state.customerType;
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

  set status(status: string) {
    this._set({ status });
  }
  set customerType(customerType: string) {
    this._set({ customerType });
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
    const { pageSize, page, searchTerm, status, customerType, from, to } =
      this._state;
    this.accountService
      .customerList(page, pageSize, customerType, searchTerm, status, from, to)
      .subscribe((result) => {
        this.customerList$.next(result.items);
        this._total$.next(result.totalCount);
      });
  }

  refresh() {
    this._search();
  }
}
