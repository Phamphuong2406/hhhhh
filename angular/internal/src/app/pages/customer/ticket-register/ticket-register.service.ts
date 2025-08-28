/* eslint-disable @typescript-eslint/adjacent-overload-signatures */
import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, of, Subject } from "rxjs";

import { debounceTime, delay, switchMap, tap } from "rxjs/operators";
import { PagingResult } from "src/app/core/models/pagingResult.models";
import { CustomerModel } from "src/app/core/models/customer.models";
import { AccountService } from "src/app/core/services/account.service";

interface State {
  page: number;
  pageSize: number;
  searchTerm: string;
  startIndex: number;
  endIndex: number;
  totalRecords: number;
  date: string;
}

@Injectable({ providedIn: "root" })
export class TicketRegisterService {
  private _loading$ = new BehaviorSubject<boolean>(true);
  private _search$ = new Subject<void>();
  private _total$ = new BehaviorSubject<number>(0);
  public customerList$ = new BehaviorSubject<any>([]);

  content?: any;
  products?: any;

  private _state: State = {
    page: 1,
    pageSize: 10,
    searchTerm: "",
    startIndex: 0,
    endIndex: 9,
    totalRecords: 0,
    date: "",
  };

  constructor(private accountService: AccountService) {
    this._search$
      .pipe(
        tap(() => this._loading$.next(true)),
        debounceTime(200),
        switchMap(() => this._search()),
        delay(200),
        tap(() => this._loading$.next(false))
      )
      .subscribe((result) => {
        this.customerList$.next(result.items);
        this._total$.next(result.totalCount);
      });

    this._search$.next();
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

  set page(page: number) {
    this._set({ page });
  }
  set pageSize(pageSize: number) {
    this._set({ pageSize });
  }
  set searchTerm(searchTerm: string) {
    this._set({ searchTerm });
  }

  private _set(patch: Partial<State>) {
    Object.assign(this._state, patch);
    this._search$.next();
  }

  private _search(): Observable<any> {
    const { pageSize, page, searchTerm } = this._state;
    return this.accountService.getTickerRegisterList(
        page,
        pageSize,
        searchTerm,
    );
  }

  refresh() {
    this._search$.next();
  }
}
