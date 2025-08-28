import {Injectable} from '@angular/core';
import {Router} from "@angular/router";

@Injectable({
  providedIn: 'root'
})
export class AccountRoutesService {

  constructor(private router: Router) {
  }

  public navigateToDetail() {
    this.router.navigate(["ho-so-ca-nhan"])
  }

  public navigateToLogin(returnUrl: string = undefined) {
    let commands = ["account", "login"]
    if(returnUrl != undefined){
      this.router.navigate(commands,{
        queryParams: { returnUrl: returnUrl },
      }).then();

    }else{
      this.router.navigate(commands).then();

    }
  }

  public navigateToDasboard(){
    this.router.navigate(["/"]).then();
  }

}
