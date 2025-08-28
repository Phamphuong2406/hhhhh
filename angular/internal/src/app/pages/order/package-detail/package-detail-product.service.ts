/* eslint-disable @typescript-eslint/adjacent-overload-signatures */
import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, of, Subject } from "rxjs";

import { debounceTime, delay, distinctUntilChanged, switchMap, tap } from "rxjs/operators";

import { ShipmentService } from "src/app/core/services/shipment.service";

interface State {
  page: number;
  pageSize: number;
  searchTerm: string;
  startIndex: number;
  endIndex: number;
  totalRecords: number;
  from?: Date;
  to?: Date;
}

@Injectable({ providedIn: "root" })
export class PackageDetailProductService {
  private _loading$ = new BehaviorSubject<boolean>(true);
  private _total$ = new BehaviorSubject<number>(0);
  public list$ = new BehaviorSubject<any>([]);
  private searchTerm$ = new Subject<string>();
  content?: any;
  products?: any;
  shipmentCode: string;
  parcelCode: string;
  private _state: State = {
    page: 1,
    pageSize: 10,
    searchTerm: "",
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

  set page(page: number) {
    if(page == this._state.page) return;
    this._set({ page });
  }

  set pageSize(pageSize: number) {
    this._set({ pageSize });
  }

  set searchTerm(searchTerm: string) {
    this.searchTerm$.next(searchTerm);
  }

  private _set(patch: Partial<State>) {
    Object.assign(this._state, patch);
    this._search();
  }

  private _search() {
    const { pageSize, page, searchTerm } = this._state;
    this.shipmentService.getProductList(
      this.shipmentCode,
      this.parcelCode,
      page,
      pageSize,
      searchTerm
    ).subscribe((result) => {
      this.list$.next(result.items);
      this._total$.next(result.totalCount);
    });;
  }

  refresh() {
    this._search();
  }
}
