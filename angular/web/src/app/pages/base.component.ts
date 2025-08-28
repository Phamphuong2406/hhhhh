import { Component } from "@angular/core";
import { AbstractControl, UntypedFormGroup, Validators } from "@angular/forms";
import { isEmpty } from "lodash";
import { ErrorHandleService } from "../core/services/error-handle.service";

@Component({
  template: "",
})
export class CustomBaseComponent {
  constructor() {}

  checkFieldHasRequired(field: AbstractControl): boolean {
    return field.hasValidator(Validators.required);
  }

  checkRequiredForm(form: UntypedFormGroup): boolean {
    let result = true;
    Object.keys(form.controls).forEach((key: string) => {
      const abstractControl = form.controls[key];

      if (
        this.checkFieldHasRequired(abstractControl) &&
        isEmpty(abstractControl.value)
      ) {
        let controlErrors = abstractControl.errors;
        abstractControl.setErrors({
          ...controlErrors,
          ...{ incorrect: true, mes: "Đây là trường bắt buộc" },
        });
        result = false;
      }
      if (
        abstractControl.errors &&
        abstractControl.errors.min &&
        abstractControl.value < abstractControl.errors.min.min
      ) {
        let controlErrors = abstractControl.errors;
        abstractControl.setErrors({
          ...controlErrors,
          ...{
            incorrect: true,
            mes: `Giá trị cần tối thiểu bằng ${abstractControl.errors.min.min}`,
          },
        });
        result = false;
      }

      if (
        abstractControl.errors &&
        abstractControl.errors.max &&
        abstractControl.value > abstractControl.errors.max.max
      ) {
        let controlErrors = abstractControl.errors;
        abstractControl.setErrors({
          ...controlErrors,
          ...{
            incorrect: true,
            mes: `Giá trị tối đa ${abstractControl.errors.max.max}`,
          },
        });
        result = false;
      }
    });

    return result;
  }
}
