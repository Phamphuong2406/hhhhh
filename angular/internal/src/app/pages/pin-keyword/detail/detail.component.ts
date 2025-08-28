import { Component } from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { KeywordModels } from 'src/app/core/models/keyword.models';
import { ErrorHandleService } from 'src/app/core/services/error-handle.service';
import { KeywordService } from 'src/app/core/services/keyword.service';
import { ListPinKeywordService } from '../list-keyword/list-keyword.service';
import { catchError, forkJoin, of } from 'rxjs';
import { NotificationService } from 'src/app/core/services/notification.service';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.scss']
})
export class DetailComponent {
  inputKey: string;
  lineArrayKey: KeywordModels[] = [];
  onSelected: () => {};

  constructor(
    public service: ListPinKeywordService,
    private keywordService: KeywordService,
    public bsModalRef: BsModalRef,
    private toastr: ToastrService,
    private errorHandelService: ErrorHandleService,
    private notificationService: NotificationService
  ) {}

  close() {
    this.bsModalRef.hide();
  }

createKeyword() {
    const keywordsArray = this.inputKey
      .split("\n")
      .filter((line) => line.trim() !== "");

    // this.lineArrayKey = keywordsArray.map((keyword) => {
    //   var temp = this.lineArrayKey.filter(x => x.keyword == keyword.trim());
    //   if(temp == null || temp == undefined){
    //     return ({
    //           keyword: keyword.trim(),
    //           creationTime: new Date(),
    //           canDelete: true,
    //         })
    //   }
    // });

    keywordsArray.map((keyword) => {
      var temp = this.lineArrayKey.find((x) => x.keyword == keyword.trim());
      if (temp == null || temp == undefined) {
        this.lineArrayKey.push({
          keyword: keyword.trim(),
          canDelete: true,
          creationTime: new Date(),
        });
      }
    });

    if (this.lineArrayKey.length <= 0) {
      this.toastr.warning("Bạn cần phải nhập keyword!");
      return;
    } else {
      this.callServiceAddKeyword();
    }
  }

  callServiceAddKeyword() {
    this.keywordService.createManyPinKeyword(this.lineArrayKey).subscribe({
      next: (res) => {
        this.bsModalRef.hide();
        this.lineArrayKey = [];
        this.onSelected();
        if (res.numberSuccess > 0) {
          this.toastr.success(res.message);
        }
        if (res.duplicateKeyWord.length > 0) {
          var messageError: string = `<div class="text-muted text-start">`;
          res.duplicateKeyWord.forEach((err) => {
            messageError += `<p><i class="mdi mdi-circle-medium align-middle text-warning me-1"></i>${err}</p>`;
          });
          messageError += `</div>`;
          this.notificationService.showErrorNotify(
            messageError,
            "Từ khóa bị trùng"
          );
        }
      },
    });
  }
}
