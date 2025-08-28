import { Injectable } from '@angular/core';
import {AccountRoutesService} from "./account-routes.service";
import {OrderRoutesService} from "./order-routes.service";

@Injectable({
  providedIn: 'root'
})
export class RouteHelperService {

  constructor(public accountRoutes: AccountRoutesService,public orderRoutes: OrderRoutesService) { }
}
