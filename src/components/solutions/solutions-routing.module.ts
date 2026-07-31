import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FarmersComponent } from './farmers/farmers.component';
import { CorporateComponent } from './corporate/corporate.component';

const routes: Routes = [
  { path: 'farmers', component: FarmersComponent },
  { path: 'corporates', component: CorporateComponent },
  { path: '', redirectTo: 'farmers', pathMatch: 'full' },
  { path: '*', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SolutionsRoutingModule { }
