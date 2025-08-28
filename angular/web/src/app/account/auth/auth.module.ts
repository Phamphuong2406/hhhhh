import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReactiveFormsModule, FormsModule } from "@angular/forms";
import { NgSelectModule } from '@ng-select/ng-select';


import { AlertModule } from "ngx-bootstrap/alert";
import { CarouselModule } from "ngx-owl-carousel-o";

import { UIModule } from "../../shared/ui/ui.module";
import { LoginComponent } from "./login/login.component";
import { SignupComponent } from "./signup/signup.component";
import { Register2Component } from "./register2/register2.component";

import { AuthRoutingModule } from "./auth-routing";
import { PasswordresetComponent } from "./passwordreset/passwordreset.component";
import { ConfirmPasswordresetComponent } from "./confirm-passwordreset/confirm-passwordreset.component";
import { ChangePasswordComponent } from "./change-password/change-password.component";
import { AuthHeaderLogoComponent } from './auth-header-logo/auth-header-logo.component';

@NgModule({
  declarations: [
    LoginComponent,
    SignupComponent,
    PasswordresetComponent,
    Register2Component,
    ConfirmPasswordresetComponent,
    ChangePasswordComponent,
    AuthHeaderLogoComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    AlertModule.forRoot(),
    UIModule,
    AuthRoutingModule,
    CarouselModule,
    NgSelectModule,
    FormsModule
  ],
})
export class AuthModule {}
