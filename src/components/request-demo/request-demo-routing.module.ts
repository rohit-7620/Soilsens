import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RequestDemoComponent } from './request-demo.component';

const routes: Routes = [
  { path: '', component: RequestDemoComponent },
  { path: '*', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RequestDemoRoutingModule { }
