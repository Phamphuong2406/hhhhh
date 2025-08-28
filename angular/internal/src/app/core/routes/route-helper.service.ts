import { Injectable } from '@angular/core';
import {AccountRoutesService} from "./account-routes.service";

@Injectable({
  providedIn: 'root'
})
export class RouteHelperService {

  constructor(public accountRoutes: AccountRoutesService,) { }
}
