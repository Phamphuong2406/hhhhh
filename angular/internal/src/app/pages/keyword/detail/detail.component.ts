import { Component, ElementRef, ViewChild } from "@angular/core";
import { BsModalRef } from "ngx-bootstrap/modal";
import { ToastrService } from "ngx-toastr";
import { catchError, forkJoin, of } from "rxjs";
import { KeywordService } from "src/app/core/services/keyword.service";
import { ListKeywordService } from "../list-keyword/list-keyword.service";
import { KeywordModels } from "src/app/core/models/keyword.models";

@Component({
  selector: "app-detail",
  templateUrl: "./detail.component.html",
  styleUrls: ["./detail.component.scss"],
})
export class DetailComponent {
  inputKey: string;
  lineArrayKey: KeywordModels[] = [];
  onSelected: () => {};
  constructor(
    public service: ListKeywordService,
    private keywordService: KeywordService,
    public bsModalRef: BsModalRef,
    private toastr: ToastrService
  ) {}

  close() {
    this.bsModalRef.hide();
  }

  createKeyword() {
    const keywordsArray = this.inputKey
      .split("\n")
      .filter((line) => line.trim() !== "");
    this.lineArrayKey = keywordsArray.map((keyword) => ({
      keyword: keyword,
      creationTime: new Date(),
      canDelete: true,
    }));
    if (this.lineArrayKey.length <= 0) {
      this.toastr.warning("Bạn cần phải nhập keyword!");
      return;
    } else {
      this.callServiceAddKeyword();
    }
  }

  callServiceAddKeyword() {
    let observableBatch = [];
    this.lineArrayKey.forEach((x) => {
      observableBatch.push(
        this.keywordService.create(x).pipe(
          catchError((err) => {
            return of(null);
          })
        )
      );
    });
    forkJoin(observableBatch).subscribe({
      next: (res) => {
        this.bsModalRef.hide();
        this.lineArrayKey = [];
        this.onSelected();
      },
      error: (err) => {
        this.bsModalRef.hide();
        this.toastr.error(err.message);
      },
    });
  }
}
