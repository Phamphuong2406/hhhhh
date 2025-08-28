import { HttpClient } from "@angular/common/http";
import { Component, OnInit } from "@angular/core";
import { environment } from "src/environments/environment";
import Swal from "sweetalert2";
import { ApplicationConfigService } from "./core/services/application-config.service";
import { of } from "rxjs";

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.scss"],
})
export class AppComponent implements OnInit {
  constructor(private appConfigService: ApplicationConfigService) {}

  ngOnInit() {
    of(this.appConfigService.getAppConfig()).subscribe();
  }
}
