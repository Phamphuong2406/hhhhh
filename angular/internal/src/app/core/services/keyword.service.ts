import { Injectable } from "@angular/core";
import { BaseService } from "./base.service";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { PagingResult } from "../models/pagingResult.models";
import { KeywordModels } from "../models/keyword.models";
import { isEmpty } from "lodash";
import { KeywordResultDto } from "../models/keywordResultDto.models";

@Injectable({
  providedIn: "root",
})
export class KeywordService extends BaseService {
  private baseInternalUrl = "/api/internal/keyword";
  private baseInternalUrlForPin = "/api/internal/pin-keyword"
  constructor(private http: HttpClient) {
    super();
  }

  getList(
    pageNumber: number,
    pageSize: number,
    searchText?: string
  ): Observable<PagingResult<KeywordModels>> {
    let body = new HttpParams()
      .set("pageNumber", pageNumber)
      .set("pageSize", pageSize);
    if (!isEmpty(searchText)) {
      body = new HttpParams().set("searchText", searchText);
    }
    return this.http.get<PagingResult<KeywordModels>>(
      this.url(`${this.baseInternalUrl}`),
      { params: body }
    );
  }
  delete(keyword: string): Observable<string> {
    let body = new HttpParams().set("keyword", keyword);
    return this.http.delete<string>(this.url(`${this.baseInternalUrl}`), {
      params: body,
      responseType: "text" as "json",
    });
  }
  create(keyword: KeywordModels): Observable<string> {
    return this.http.post<string>(this.url(`${this.baseInternalUrl}`), keyword);
  }

  getPinKeywordList(pageNumber: number, pageSize: number, searchText?: string): Observable<PagingResult<KeywordModels>>{
        let body = new HttpParams().set("pageNumber", pageNumber).set("pageSize", pageSize)
        if(!isEmpty(searchText)){
            body = new HttpParams().set("searchText", searchText)
        }
        return this.http.get<PagingResult<KeywordModels>>(this.url(`${this.baseInternalUrlForPin}`), {params: body})
    }
    deletePinKeyword(keyword:string): Observable<string>{
        let body = new HttpParams().set("keyword", keyword)
        return this.http.delete<string>(this.url(`${this.baseInternalUrlForPin}`), {params: body, responseType: 'text' as 'json'})
    }
    createPinKeyword(keyword:KeywordModels): Observable<string>{
        return this.http.post<string>(this.url(`${this.baseInternalUrlForPin}`), keyword)
    }

      createManyPinKeyword(keyword: KeywordModels[]): Observable<KeywordResultDto> {
    return this.http.post<KeywordResultDto>(
      this.url(`${this.baseInternalUrlForPin}/many`),
      keyword
    );
  }
}
