import { Injectable } from "@angular/core";
import { BehaviorSubject, debounceTime, distinctUntilChanged, Subject } from "rxjs";
import { KeywordService } from "src/app/core/services/keyword.service";

interface State {
    page: number,
    pageSize: number,
    searchTerm?: string,
    startIndex: number,
    endIndex: number,
    totalRecords: number
}

@Injectable({providedIn: "root"})
export class ListPinKeywordService {
    private searchTerm$ = new Subject<string>()
    public list$ = new BehaviorSubject<any>([]);
    private _total$ = new BehaviorSubject<number>(0);
    private _state: State = {
        page: 1,
        pageSize: 10,
        searchTerm: "",
        startIndex: 0,
        endIndex: 9,
        totalRecords: 0
    }
    constructor(private keywordService: KeywordService){
        this.searchTerm$.pipe(debounceTime(500), distinctUntilChanged()).subscribe((searchTerm) => {
            this._set({searchTerm})
        })
    }

    get total$() {
        return this._total$.asObservable();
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

    set searchTerm(searchTerm: string){
        this.searchTerm$.next(searchTerm)
    }

    private _set(patch: Partial<State>) {
        Object.assign(this._state, patch);
        this._search();
    }

    private _search(){
        const { pageSize, page, searchTerm } = this._state
        this.keywordService.getPinKeywordList(page, pageSize, searchTerm)
        .subscribe((result) =>{
            this.list$.next(result.items)
            this._total$.next(result.totalCount)
        })
    }
    refresh(){
        this._search()
    }
}