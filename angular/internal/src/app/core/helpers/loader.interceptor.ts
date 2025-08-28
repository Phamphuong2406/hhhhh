import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

import {HttpInterceptor, HttpRequest, HttpHandler, HttpEvent} from '@angular/common/http';

import { finalize } from "rxjs/operators";
import { LoaderService } from '../services/loader.service';
@Injectable({
  providedIn: 'root'
})
export class LoaderInterceptor implements HttpInterceptor  {

  constructor(private loader: LoaderService) {

  }

  intercept(req: HttpRequest<any>, next: HttpHandler) : Observable<HttpEvent<any>>{
    this.loader.onShow()
    return next.handle(req).pipe(
      finalize(() => this.loader.onHide())
    );
  }
}