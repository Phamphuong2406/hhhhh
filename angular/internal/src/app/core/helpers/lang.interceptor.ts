import { Injectable } from "@angular/core";
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
} from "@angular/common/http";
import { Observable } from "rxjs";

import { AuthService } from "../services/auth.service";
import { LanguageService } from "../services/language.service";

@Injectable()
export class LanguageInterceptor implements HttpInterceptor {
  constructor(private languageService: LanguageService) {}

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    let langId = this.languageService.getLanguage();
    if (langId == null || langId == undefined || langId == "") {
      langId = "vi";
    }

    console.log("[LanguageInterceptor] Current LangId: ", langId);

    request = request.clone({
      setHeaders: {
        "Accept-Language": langId,
      },
    });

    return next.handle(request);
  }
}
