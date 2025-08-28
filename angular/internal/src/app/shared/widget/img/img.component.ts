import { Component, OnInit, Input, ViewChild, ElementRef } from "@angular/core";
import { DomSanitizer } from "@angular/platform-browser";
import { BlobService } from "src/app/core/services/blob.service";

@Component({
  selector: "dlex-img",
  template: `<img #imgRef />`,
})
export class ImgComponent implements OnInit {
  @Input() title: string;

  @ViewChild("imgRef") img: ElementRef;

  constructor(
    private blobService: BlobService,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit() {
    this.blobService.getFile().subscribe({
      next: (response: string) => {
        // Set the Data URI as the source for the image
        const src = `data:image/jpeg;base64,${response}`;
        this.img.nativeElement.src = src;
      },
    });
  }
}
