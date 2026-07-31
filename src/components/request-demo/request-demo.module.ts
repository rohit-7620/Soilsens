import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

import { RequestDemoRoutingModule } from './request-demo-routing.module';
import { RequestDemoComponent } from './request-demo.component';


@NgModule({
  declarations: [
    RequestDemoComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RequestDemoRoutingModule
  ]
})
export class RequestDemoModule { }
