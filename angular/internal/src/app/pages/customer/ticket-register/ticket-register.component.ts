import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AccountService } from 'src/app/core/services/account.service';
import { TicketRegisterService } from './ticket-register.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-ticket-register',
  templateUrl: './ticket-register.component.html',
  styleUrls: ['./ticket-register.component.scss'],
  providers: [TicketRegisterService],
})
export class TicketRegisterComponent {
 // bread crumb items
 breadCrumbItems: Array<{}>;
 lists?: any;
 selected: any;
 hidden: boolean;
 customerList!: Observable<any>;
 total: Observable<number>;
 constructor(
  private accountService: AccountService,
  public service: TicketRegisterService,
  private router: Router
) {
  
  this.customerList = service.customerList$;
  this.total = service.total$;
}


viewDetail(stateId){
this.router.navigate([`khach-hang/duyet-ho-so/chi-tiet/${stateId}`])
}

dateTimeOnChange(e){
  console.log("1",this.selected)
  console.log("2",e)
}
 ngOnInit():void{
  this.breadCrumbItems = [
    { label: "Khách hàng" },
    { label: "Duyệt hồ sơ", active: true },
  ];
  this.selected = '';
  this.hidden = true;
  /**
   * fetches data
   */
  this.customerList.subscribe((x) => {
    this.lists = Object.assign([], x);
  });
 }
}
