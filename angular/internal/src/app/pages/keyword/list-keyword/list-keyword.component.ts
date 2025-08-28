import { Component } from "@angular/core";
import { ListKeywordService } from "./list-keyword.service";
import { KeywordModels } from "src/app/core/models/keyword.models";
import { ToastrService } from "ngx-toastr";
import { NotificationService } from "src/app/core/services/notification.service";
import { KeywordService } from "src/app/core/services/keyword.service";
import { forkJoin } from "rxjs";
import { BsModalRef, BsModalService, ModalOptions } from "ngx-bootstrap/modal";
import { DetailComponent } from "../detail/detail.component";

@Component({
  selector: "app-list-keyword",
  templateUrl: "./list-keyword.component.html",
  styleUrls: ["./list-keyword.component.scss"],
  providers: [ListKeywordService],
})
export class ListKeywordComponent {
  lists?: KeywordModels[];
  arrayKeyword: string[] = [];
  public bsModalRef: BsModalRef;
  constructor(
    public service: ListKeywordService,
    private toastr: ToastrService,
    private notification: NotificationService,
    private keywordService: KeywordService,
    private modalService: BsModalService
  ) {}

  ngOnInit(): void {
    this.service.list$.subscribe((x) => {
      this.lists = Object.assign([], x);
    });
    this.service.refresh();
  }

  selectKeywordChange(e, keyword) {
    let isSelected = e.currentTarget.checked;

    if (isSelected) {
      this.arrayKeyword.push(keyword);
    } else {
      const index = this.arrayKeyword.indexOf(keyword);
      if (index > -1) {
        this.arrayKeyword.slice(index, 1);
      }
    }
  }

  removeManyKeyword() {
    if (this.arrayKeyword.length <= 0) {
      this.toastr.warning("Bạn cần phải chọn keyword cần xóa!");
      return;
    }
    this.notification
      .showConfirm("Bạn có chắc muốn xóa những keyword này không?")
      .then((result) => {
        if (result.isConfirmed) {
          this.callServiceRemoveKeyword();
        }
      });
  }

  callServiceRemoveKeyword() {
    let observableBatch = [];
    this.arrayKeyword.forEach((x) => {
      observableBatch.push(this.keywordService.delete(x));
    });
    forkJoin(observableBatch).subscribe({
      next: (res) => {
        this.service.refresh();
        this.arrayKeyword = [];
      },
      error: (err) => {
        this.toastr.error(err.message);
      },
    });
  }

  openModalAddKey() {
    const initialState: ModalOptions = {
      keyboard: false,
      backdrop: "static",
      class: "modal-add-many-product modal-dialog-centered",
      initialState: {
        onSelected: () => {
          this.service.refresh();
        },
      },
    };
    this.bsModalRef = this.modalService.show(DetailComponent, initialState);
  }
}
