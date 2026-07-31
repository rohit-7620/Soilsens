import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from 'src/components/home/home.component';

const routes: Routes = [
  { path: 'solutions', loadChildren: () => import('../components/solutions/solutions.module').then(m => m.SolutionsModule) },
  { path: 'products', loadChildren: () => import('../components/products/products.module').then(m => m.ProductsModule) },
  { path: 'success', loadChildren: () => import('../components/success/success.module').then(m => m.SuccessModule) },
  { path: 'partners', loadChildren: () => import('../components/partners/partners.module').then(m => m.PartnersModule) },
  { path: 'company', loadChildren: () => import('../components/company/company.module').then(m => m.CompanyModule) },
  { path: 'faq', loadChildren: () => import('../components/faq/faq.module').then(m => m.FaqModule) },
  { path: 'request-demo', loadChildren: () => import('../components/request-demo/request-demo.module').then(m => m.RequestDemoModule) },
  { path: '', component: HomeComponent },
  { path: '**', redirectTo: '', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: false })], // relativeLinkResolution hata diya
  exports: [RouterModule]
})
export class AppRoutingModule { }
