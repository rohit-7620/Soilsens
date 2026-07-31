import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SuccessRoutingModule } from './success-routing.module';
import { SuccessComponent } from './success.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

@NgModule({
  declarations: [
    SuccessComponent
  ],
  imports: [
    CommonModule,
    SuccessRoutingModule,
    NgbModule
  ]
})
export class SuccessModule { }
