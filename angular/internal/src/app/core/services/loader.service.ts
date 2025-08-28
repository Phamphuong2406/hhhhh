import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoaderService {
    
  constructor() { }

  onShow(){
    document.getElementById("custom-loader").classList.add("show")
  }

  onHide(){
    document.getElementById("custom-loader").classList.remove("show")
  }


}
