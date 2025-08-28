import { Injectable } from '@angular/core';
import { environment } from "src/environments/environment";

@Injectable({
  providedIn: 'root'
})
export class BaseService {

  constructor() { }

  url(s: string) {
    return environment.oAuthConfig.issuer + s;
  }
}
