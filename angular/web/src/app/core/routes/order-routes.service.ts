import { Injectable } from '@angular/core';
import {Router} from "@angular/router";

@Injectable({
  providedIn: 'root'
})
export class OrderRoutesService {
  private baseUrl = "quan-ly-don-hang";
  constructor(private router: Router) { }

  public navigateToOrderList(type:string = undefined){
    let commands = [this.baseUrl]
    if(type == undefined){
      type = 'NORMAL'
    }
    commands.push(type)
    this.router.navigate(commands).then()
  }

  public navigateToOrderDetail(shipmetnType:string, shipmetCode: string = undefined){
    let commands = [this.baseUrl,shipmetnType, "chi-tiet"]
    if(shipmetCode != undefined){
      commands.push(shipmetCode)
    }

    this.router.navigate(commands).then()
  }

  public navigateToParcelDetail(shipmentCode: string, parcelCode: string, shipmentType: string = "NORMAL"){
    let commands = [this.baseUrl, shipmentType, "chi-tiet-kien-hang"]
    if(shipmentCode != null && shipmentCode != undefined && shipmentCode != ''){
      commands.push(shipmentCode)
    }
    if(parcelCode != null && parcelCode != undefined && parcelCode != ''){
      commands.push(parcelCode)
    }
    this.router.navigate(commands).then()
  }

  public navigateToParcelPackDetail(shipmentCode: string, parcelCode: string, packCode: string, shipmentType: string = "NORMAL"){
    let commands = [this.baseUrl, shipmentType, "chi-tiet-pack-hang"]
    if(shipmentCode != null && shipmentCode != undefined && shipmentCode != ''){
      commands.push(shipmentCode)
    }
    if(parcelCode != null && parcelCode != undefined && parcelCode != ''){
      commands.push(parcelCode)
    }
    if(packCode != null && packCode != undefined && packCode != ''){
      commands.push(packCode)
    }
    this.router.navigate(commands).then()
  }
  
}
