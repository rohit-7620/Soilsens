import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FarmersComponent } from './farmers/farmers.component';
import { SolutionsRoutingModule } from './solutions-routing.module';
import { CorporateComponent } from './corporate/corporate.component';

@NgModule({
  declarations: [
    FarmersComponent,
    CorporateComponent
  ],
  imports: [
    CommonModule,
    SolutionsRoutingModule
  ]
})
export class SolutionsModule { }
