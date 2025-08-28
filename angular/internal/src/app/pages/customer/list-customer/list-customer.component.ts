import { Component } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { AccountService } from "src/app/core/services/account.service";
import { ListCustomerService } from "./list-customer.service";
import { Observable } from "rxjs";
import { PagingResult } from "src/app/core/models/pagingResult.models";
import { AccountModel } from "src/app/core/models/account.models";

@Component({
  selector: "app-list-customer",
  templateUrl: "./list-customer.component.html",
  styleUrls: ["./list-customer.component.scss"],
  providers: [ListCustomerService],
})
export class ListCustomerComponent {
  // bread crumb items
  breadCrumbItems: Array<{}>;
  lists?: any;
  selected: any;
  hidden: boolean;
  total: Observable<number>;
  title: string;

  constructor(
    private accountService: AccountService,
    public service: ListCustomerService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.route.data.subscribe((v) => {
      this.service.customerType = v.type;
      if (this.service.customerType == "INDIVIDUAL") {
        this.title = "Hồ sơ khách hàng cá nhân";
      } else {
        this.title = "Hồ sơ khách hàng doanh nghiệp";
      }
    });
    // this.total = service.total$;
    //this.service.refresh()
  }

  viewDetail(code) {
    this.router.navigate([`khach-hang/chi-tiet/${code}`]);
  }

  dateTimeOnChange(e) {
    console.log("1", this.selected);
    console.log("2", e);
  }
  ngOnInit(): void {
    this.breadCrumbItems = [
      { label: "Khách hàng" },
      { label: "Duyệt hồ sơ", active: true },
    ];
    this.selected = "";
    this.hidden = true;
    /**
     * fetches data
     */
    this.service.customerList$.subscribe((x) => {
      this.lists = Object.assign([], x);
    });
  }
}
