import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutUsComponent } from './about-us/about-us.component';
import { CareerComponent } from './career/career.component';
import { ContactComponent } from './contact/contact.component';
import { GalleryComponent } from './gallery/gallery.component';
import { MediaComponent } from './media/media.component';
import { OurTeamComponent } from './our-team/our-team.component';
import { PatentComponent } from './patent/patent.component';
import { ResearchDevelopmentComponent } from './research-development/research-development.component';

const routes: Routes = [
  { path: 'about-us', component: AboutUsComponent },
  { path: 'our-team', component: OurTeamComponent },
  { path: 'research-development', component: ResearchDevelopmentComponent },
  { path: 'gallery', component: GalleryComponent },
  { path: 'media', component: MediaComponent },
  { path: 'patent', component: PatentComponent },
  { path: 'career', component: CareerComponent },
  { path: 'contact', component: ContactComponent },
  { path: '', redirectTo: 'about-us', pathMatch: 'full' },
  { path: '*', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CompanyRoutingModule { }
